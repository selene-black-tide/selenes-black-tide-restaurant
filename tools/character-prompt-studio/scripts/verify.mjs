#!/usr/bin/env node
// End-to-end verification suite for character-prompt-studio

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const PUBLIC = join(ROOT, 'sidecars', 'prompt_pane', 'public');
const DATA = join(PUBLIC, 'data');
const OUTFITS = join(ROOT, 'assets', 'outfits');
const REFS = join(ROOT, 'assets', 'refs');
const STYLES_ASSETS = join(ROOT, 'assets', 'styles');

function loadDataInSandbox() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const files = [
    'curated_core.js',
    'curated_fashion.js',
    'curated_action.js',
    'curated_ext1.js',
    'curated_ext2.js',
    'curated_ext3.js',
    'curated_ext4_hair.js',
    'curated_ext5_outfit.js',
    'curated_ext6_acc_mat.js',
    'curated_ext7_face_body.js',
    'curated_ext8_act_comp_light_neg.js',
    'curated_ext9_anime_girl_outfits.js',
    'style_presets_1.js',
    'style_presets_2.js',
    'char_templates_1.js',
    'char_templates_2.js',
    'char_templates_3.js',
    'char_templates_4.js',
    'dict_full.js',
    'visual_map.js',
  ];
  for (const f of files) {
    const code = readFileSync(join(DATA, f), 'utf8');
    vm.runInContext(code, sandbox, { filename: f });
  }
  vm.runInContext(readFileSync(join(PUBLIC, 'svg_guides.js'), 'utf8'), sandbox, { filename: 'svg_guides.js' });
  vm.runInContext(readFileSync(join(PUBLIC, 'taxonomy.js'), 'utf8'), sandbox, { filename: 'taxonomy.js' });
  return sandbox.window;
}

// Build a minimal valid PNG with a tEXt chunk (`parameters`) to verify metadata extraction
function buildTestPngWithText(key, value) {
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[n] = c >>> 0;
  }
  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function makeChunk(type, data) {
    const t = Buffer.from(type, 'ascii');
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crc]);
  }
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(1, 0); ihdr.writeUInt32BE(1, 4); ihdr[8] = 8; ihdr[9] = 2;
  const textData = Buffer.concat([Buffer.from(key, 'latin1'), Buffer.from([0]), Buffer.from(value, 'utf8')]);
  return Buffer.concat([sig, makeChunk('IHDR', ihdr), makeChunk('tEXt', textData), makeChunk('IEND', Buffer.alloc(0))]);
}

async function runStaticChecks() {
  console.log('[verify] 1/2 Running static data & asset checks...');
  const win = loadDataInSandbox();
  const curated = [].concat(...(win.PROMPT_CURATED_PARTS || []));
  const styles = [].concat(...(win.PROMPT_STYLE_PRESETS_PARTS || []));
  const chars = [].concat(...(win.PROMPT_CHAR_TEMPLATES_PARTS || []));
  const fullDict = win.PROMPT_FULL_DICT || [];
  const palette = win.BLACK_TIDE_PALETTE;
  const visualMap = win.PROMPT_VISUAL_MAP || {};
  const { renderVisualThumb, renderVisualLarge } = win.CPS_UTILS;

  assert.ok(curated.length >= 1000, `Expected >= 1000 curated items, got ${curated.length}`);
  const idSet = new Set();
  const zhSet = new Set();
  const outfitFiles = new Set();
  const refFiles = new Set();
  let proceduralCount = 0;
  let fallbackCount = 0;
  for (const item of curated) {
    assert.ok(item.id && !idSet.has(item.id), `Duplicate or missing curated id: ${item.id}`);
    idSet.add(item.id);
    assert.ok(item.zh && !zhSet.has(item.zh), `Duplicate or missing curated zh: ${item.zh} (${item.id})`);
    zhSet.add(item.zh);
    assert.ok(item.en && item.zh && item.summary && item.usage && item.geminiZh, `Incomplete curated item: ${item.id}`);
    if (item.swatch !== undefined) {
      assert.equal(typeof item.swatch, 'string', `Non-string swatch on ${item.id}: ${typeof item.swatch}`);
    }
    if (item.cat === 'negative') {
      assert.equal(item.negative, true, `Negative item missing negative:true flag: ${item.id}`);
    }
    const spec = visualMap[item.id];
    assert.ok(spec, `Missing PROMPT_VISUAL_MAP entry for ${item.id}`);
    if (spec.mode === 'fallback_silhouette') fallbackCount++;
    if (item.outfitImg) {
      outfitFiles.add(item.outfitImg);
    } else if (spec.img && spec.img.startsWith('refs/')) {
      refFiles.add(spec.img.slice('refs/'.length));
    } else {
      proceduralCount++;
      const thumbSvg = renderVisualThumb(item, spec);
      const largeSvg = renderVisualLarge(item, spec);
      assert.ok(thumbSvg && thumbSvg.includes('<svg'), `Invalid thumb SVG for ${item.id}`);
      assert.ok(largeSvg && largeSvg.includes('<svg'), `Invalid large SVG for ${item.id}`);
    }
  }
  assert.equal(fallbackCount, 0, `Expected 0 fallback_silhouette entries, got ${fallbackCount}`);
  assert.equal(outfitFiles.size, 16, `Expected 16 unique outfit images, got ${outfitFiles.size}`);
  assert.equal(refFiles.size, 561, `Expected 561 unique ref images, got ${refFiles.size}`);
  let totalOutfitBytes = 0;
  for (const f of outfitFiles) {
    const p = join(OUTFITS, f);
    assert.ok(existsSync(p), `Missing outfit image: ${p}`);
    const sz = statSync(p).size;
    assert.ok(sz > 2000 && sz < 80000, `Unexpected outfit image size for ${f}: ${sz}`);
    totalOutfitBytes += sz;
  }
  let totalRefBytes = 0;
  for (const f of refFiles) {
    const p = join(REFS, f);
    assert.ok(existsSync(p), `Missing ref image: ${p}`);
    const sz = statSync(p).size;
    assert.ok(sz > 800 && sz < 80000, `Unexpected ref image size for ${f}: ${sz}`);
    totalRefBytes += sz;
  }
  assert.ok(totalRefBytes < 6 * 1024 * 1024, `Total assets/refs size too large: ${(totalRefBytes / (1024 * 1024)).toFixed(2)} MB`);

  assert.ok(styles.length >= 50, `Expected >= 50 style presets, got ${styles.length}`);
  const styleIdSet = new Set();
  const styleFiles = [];
  let totalStyleBytes = 0;
  for (const st of styles) {
    assert.ok(st.id && !styleIdSet.has(st.id), `Duplicate style id: ${st.id}`);
    styleIdSet.add(st.id);
    assert.ok(st.geminiTemplate && st.englishPrompt, `Incomplete style preset: ${st.id}`);
    const sp = join(STYLES_ASSETS, `${st.id}.webp`);
    assert.ok(existsSync(sp), `Missing style preview image: ${sp}`);
    const sz = statSync(sp).size;
    assert.ok(sz > 2000 && sz < 150000, `Unexpected style preview size for ${st.id}.webp: ${sz}`);
    totalStyleBytes += sz;
    styleFiles.push(`${st.id}.webp`);
  }
  assert.ok(totalStyleBytes < 4.5 * 1024 * 1024, `Total assets/styles size too large: ${(totalStyleBytes / (1024 * 1024)).toFixed(2)} MB`);
  const totalStyleMb = (totalStyleBytes / (1024 * 1024)).toFixed(2);

  assert.ok(chars.length >= 120, `Expected >= 120 character templates, got ${chars.length}`);
  const charIdSet = new Set();
  const charKeySet = new Set();
  const charCatSet = new Set();
  const charSubCounts = new Map();
  for (const ch of chars) {
    assert.ok(ch.id && !charIdSet.has(ch.id), `Duplicate or missing char id: ${ch.id}`);
    charIdSet.add(ch.id);
    const key = `${ch.name}::${ch.work}`;
    assert.ok(!charKeySet.has(key), `Duplicate char name::work: ${key}`);
    charKeySet.add(key);
    assert.ok(ch.name && ch.enName && ch.work && ch.category && ch.subGroup, `Missing meta on char: ${ch.id}`);
    assert.ok(ch.geminiZh && ch.englishTags && ch.pureAppearanceTags && ch.negativeTags, `Missing prompts on char: ${ch.id}`);
    assert.ok(ch.breakdown && ch.breakdown.hair && ch.breakdown.eyes && ch.breakdown.outfit && ch.breakdown.accessories && ch.breakdown.vibe, `Incomplete breakdown on char: ${ch.id}`);
    assert.ok(ch.paletteHexes && ch.paletteHexes.length >= 3, `Missing paletteHexes on char: ${ch.id}`);
    charCatSet.add(ch.category);
    const sgKey = `${ch.category}::${ch.subGroup}`;
    charSubCounts.set(sgKey, (charSubCounts.get(sgKey) || 0) + 1);
  }
  assert.ok(charIdSet.has('elaina'), 'Missing required character: elaina');
  assert.ok(charIdSet.has('nishiki_asumi'), 'Missing required character: nishiki_asumi');
  for (const expectedCat of ['轻改奇幻', 'Galgame女主', '热门新番', '经典与战斗', '人气二游', 'V家与东方']) {
    assert.ok(charCatSet.has(expectedCat), `Missing character category: ${expectedCat}`);
  }
  for (const [sgKey, cnt] of charSubCounts.entries()) {
    assert.ok(cnt >= 3 && cnt <= 10, `Character subGroup ${sgKey} out of range [3..10]: ${cnt}`);
  }

  assert.ok(fullDict.length >= 30000, `Expected >= 30000 full dict entries, got ${fullDict.length}`);
  const dictSizeMb = statSync(join(DATA, 'dict_full.js')).size / (1024 * 1024);
  assert.ok(dictSizeMb < 5.0, `dict_full.js too large: ${dictSizeMb.toFixed(2)} MB`);
  assert.equal(palette.colors.length, 69, 'Expected 69 colors in Black Tide palette');

  // Verify taxonomy covers 100% of curated entries (strict 1-to-1 partition) & fine leaf density
  const tax = win.CPS_TAXONOMY.buildTaxonomyIndex(curated);
  const uncovered = curated.filter((it) => !tax.itemPathMap.has(it.id));
  assert.equal(uncovered.length, 0, `Taxonomy uncovered curated items: ${uncovered.map((x) => `${x.id}(${x.cat}/${x.subcat})`).join(', ')}`);
  const leaves = [];
  const leafSeen = new Map();
  function collectLeaves(nodes) {
    for (const n of nodes) {
      if (n.isFullDictEntry) continue;
      if (Array.isArray(n.children) && n.children.length > 0) collectLeaves(n.children);
      else {
        leaves.push(n);
        for (const it of n.items || []) {
          if (!leafSeen.has(it.id)) leafSeen.set(it.id, []);
          leafSeen.get(it.id).push(n.id);
        }
      }
    }
  }
  collectLeaves(tax.roots);
  const dupLeafItems = Array.from(leafSeen.entries()).filter(([, arr]) => arr.length > 1);
  assert.equal(dupLeafItems.length, 0, `Duplicate items across taxonomy leaves: ${dupLeafItems.map(([id, arr]) => `${id}->[${arr.join(',')}]`).join('; ')}`);
  const totalLeafItems = leaves.reduce((acc, lf) => acc + lf.count, 0);
  assert.equal(totalLeafItems, curated.length, `Sum of leaf counts (${totalLeafItems}) !== curated.length (${curated.length})`);
  assert.ok(leaves.length >= 140, `Expected >= 140 fine taxonomy leaves, got ${leaves.length}`);
  for (const lf of leaves) {
    assert.ok(lf.count >= 4, `Taxonomy leaf too thin (<4): ${lf.id} (${lf.title}) has ${lf.count}`);
    assert.ok(lf.count <= 10, `Taxonomy leaf too crowded (>10): ${lf.id} (${lf.title}) has ${lf.count}`);
  }
  assert.ok(tax.nodeById && typeof tax.nodeById.get === 'function', 'Expected tax.nodeById Map');
  const expectedVisualGroups = [
    'hair_f_short', 'hair_f_long', 'hair_f_ponytail', 'hair_f_braid_bun', 'hair_f_curls', 'hair_m_short', 'hair_m_long', 'hair_bangs',
    'out_g_campus', 'out_g_casual', 'out_g_subculture', 'out_g_idol_fantasy', 'out_g_season_home',
    'out_s_fantasy', 'out_s_adventure', 'out_s_tavern', 'out_s_east_modern',
    'out_c_ruff', 'out_c_neck', 'out_sleeve', 'out_skirt', 'out_deco',
    'acc_shoes', 'acc_hats', 'acc_hands', 'acc_neck_face', 'acc_props',
  ];
  for (const gid of expectedVisualGroups) {
    const gnode = tax.nodeById.get(gid);
    assert.ok(gnode && Array.isArray(gnode.children) && gnode.children.length >= 2, `Missing or unsplit visual group node: ${gid}`);
  }
  const minLeaf = Math.min(...leaves.map((l) => l.count));
  const maxLeaf = Math.max(...leaves.map((l) => l.count));

  const totalImgMb = ((totalOutfitBytes + totalRefBytes) / (1024 * 1024)).toFixed(2);
  console.log(`  PASS: curated=${curated.length} (100% visual: ${outfitFiles.size}+${refFiles.size} WebPs=${totalImgMb} MB, ${proceduralCount} SVG/swatches; 100% in ${leaves.length} taxonomy leaves, min=${minLeaf}, max=${maxLeaf}), styles=${styles.length} (${styleFiles.length} WebPs=${totalStyleMb} MB), chars=${chars.length}, fullDict=${fullDict.length} (${dictSizeMb.toFixed(2)} MB)`);
  return { outfitFiles: Array.from(outfitFiles), refFiles: Array.from(refFiles), styleFiles };
}

async function runDynamicChecks(outfitFiles, refFiles, styleFiles) {
  console.log('[verify] 2/2 Running Sidecar HTTP & API end-to-end checks...');
  const tempData = mkdtempSync(join(tmpdir(), 'cps-verify-'));
  const testToken = 'verify_secret_token_12345';
  const child = spawn(process.execPath, [join(ROOT, 'sidecars', 'prompt_pane', 'server.mjs')], {
    cwd: join(ROOT, 'sidecars', 'prompt_pane'),
    env: {
      ...process.env,
      PORT: '0',
      ANTIGRAVITY_SIDECAR_UI_TOKEN: testToken,
      ANTIGRAVITY_EXECUTABLE_DATA_DIR: tempData,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    const origin = await new Promise((resolvePromise, rejectPromise) => {
      let buf = '';
      const timer = setTimeout(() => rejectPromise(new Error('Server boot timeout')), 8000);
      child.stdout.on('data', (d) => {
        buf += d.toString('utf8');
        const m = buf.match(/http:\/\/127\.0\.0\.1:(\d+)/);
        if (m) { clearTimeout(timer); resolvePromise(m[0]); }
      });
      child.stderr.on('data', (d) => { buf += d.toString('utf8'); });
      child.once('exit', (code) => { clearTimeout(timer); rejectPromise(new Error(`Server exited early (${code}): ${buf}`)); });
    });

    const h = await fetch(`${origin}/healthz`);
    assert.equal(h.status, 200);
    const hj = await h.json();
    assert.equal(hj.ok, true);

    for (const p of [
      '/',
      '/styles.css',
      '/app.js',
      '/svg_guides.js',
      '/taxonomy.js',
      '/data/curated_ext4_hair.js',
      '/data/curated_ext5_outfit.js',
      '/data/curated_ext6_acc_mat.js',
      '/data/curated_ext7_face_body.js',
      '/data/curated_ext8_act_comp_light_neg.js',
      '/data/curated_ext9_anime_girl_outfits.js',
      '/data/char_templates_1.js',
      '/data/char_templates_2.js',
      '/data/char_templates_3.js',
      '/data/char_templates_4.js',
      '/data/visual_map.js',
      ...outfitFiles.map((f) => `/assets/outfits/${f}`),
    ]) {
      const r = await fetch(`${origin}${p}`);
      assert.equal(r.status, 200, `Expected 200 for ${p}, got ${r.status}`);
    }

    // Verify HTTP 200 for all 471 ref WebPs in fast concurrent chunks of 32
    for (let i = 0; i < refFiles.length; i += 32) {
      const chunk = refFiles.slice(i, i + 32);
      await Promise.all(
        chunk.map(async (f) => {
          const r = await fetch(`${origin}/assets/refs/${f}`);
          assert.equal(r.status, 200, `Expected 200 for /assets/refs/${f}, got ${r.status}`);
        }),
      );
    }

    // Verify HTTP 200 for all 52 style preview WebPs
    for (let i = 0; i < styleFiles.length; i += 26) {
      const chunk = styleFiles.slice(i, i + 26);
      await Promise.all(
        chunk.map(async (f) => {
          const r = await fetch(`${origin}/assets/styles/${f}`);
          assert.equal(r.status, 200, `Expected 200 for /assets/styles/${f}, got ${r.status}`);
        }),
      );
    }

    const trav = await fetch(`${origin}/../../plugin.json`);
    assert.ok(trav.status === 403 || trav.status === 404, `Path traversal should be blocked, got ${trav.status}`);

    const authHeaders = { 'Content-Type': 'application/json', 'X-Sidecar-Token': testToken };
    const saveRes = await fetch(`${origin}/api/prefs`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ favorites: [{ name: '测试角色', pos: [], neg: [] }] }),
    });
    assert.equal(saveRes.status, 200);
    const loadRes = await (await fetch(`${origin}/api/prefs`)).json();
    assert.equal(loadRes.prefs.favorites.length, 1);

    const pngBuf = buildTestPngWithText('parameters', '1girl, corset, cel shading\nNegative prompt: bad hands\nSteps: 20');
    const upRes = await (await fetch(`${origin}/api/reverse/upload`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ dataUrl: `data:image/png;base64,${pngBuf.toString('base64')}`, fileName: 'test.png' }),
    })).json();
    assert.equal(upRes.ok, true);
    assert.ok(upRes.metadata && upRes.metadata.positive.includes('corset'), 'PNG metadata extraction failed');
    assert.ok(upRes.agentPrompt.includes(upRes.jobId), 'agentPrompt missing jobId');

    const manualRes = await (await fetch(`${origin}/api/reverse/save-manual`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        jobId: upRes.jobId,
        text: JSON.stringify({ styleName: '测试暗黑赛璐璐', styleSummary: '测试总结', geminiPromptZh: '中文测试', englishTags: '1girl, corset', negativeTags: 'bad hands' }),
      }),
    })).json();
    assert.equal(manualRes.ok, true);

    const pollRes = await (await fetch(`${origin}/api/reverse/result?jobId=${encodeURIComponent(upRes.jobId)}`)).json();
    assert.equal(pollRes.status, 'done');
    assert.equal(pollRes.result.styleName, '测试暗黑赛璐璐');

    console.log(`  PASS: HTTP, ${outfitFiles.length} outfit + ${refFiles.length} ref + ${styleFiles.length} style WebP assets, traversal block, prefs persistence, PNG metadata & reverse loop all verified on ${origin}`);
  } finally {
    child.kill();
    rmSync(tempData, { recursive: true, force: true });
  }
}

const { outfitFiles, refFiles, styleFiles } = await runStaticChecks();
await runDynamicChecks(outfitFiles, refFiles, styleFiles);
console.log('[verify] ALL CHECKS PASSED!');
