#!/usr/bin/env node
// Deterministic visual manifest & visual_map.js generator for character-prompt-studio

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = resolve(__dirname, '..');
const PUBLIC_DIR = join(PLUGIN_ROOT, 'sidecars', 'prompt_pane', 'public');
const DATA_DIR = join(PUBLIC_DIR, 'data');
const REFS_DIR = join(PLUGIN_ROOT, 'assets', 'refs');
const VISUAL_MAP_OUT = join(DATA_DIR, 'visual_map.js');

const DEFAULT_SCRATCH = resolve(
  process.env.CPS_SCRATCH_DIR || join(tmpdir(), 'character-prompt-studio-scratch'),
);
const MANIFEST_OUT = join(DEFAULT_SCRATCH, 'grid_manifest.json');

function loadCuratedAndTaxonomy() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const files = [
    'data/curated_core.js',
    'data/curated_fashion.js',
    'data/curated_action.js',
    'data/curated_ext1.js',
    'data/curated_ext2.js',
    'data/curated_ext3.js',
    'data/curated_ext4_hair.js',
    'data/curated_ext5_outfit.js',
    'data/curated_ext6_acc_mat.js',
    'data/curated_ext7_face_body.js',
    'data/curated_ext8_act_comp_light_neg.js',
    'data/curated_ext9_anime_girl_outfits.js',
    'taxonomy.js',
  ];
  for (const f of files) {
    vm.runInContext(readFileSync(join(PUBLIC_DIR, f), 'utf8'), sandbox, { filename: f });
  }
  const curated = [].concat(...(sandbox.window.PROMPT_CURATED_PARTS || []));
  const tax = sandbox.window.CPS_TAXONOMY.buildTaxonomyIndex(curated);
  const leafItems = new Map();
  const itemLeaves = new Map();
  function walk(nodes, parentId) {
    for (const n of nodes) {
      if (n.isFullDictEntry) continue;
      leafItems.set(n.id, n.items || []);
      if (Array.isArray(n.children) && n.children.length > 0) {
        walk(n.children, n.id);
      } else {
        for (const it of n.items || []) {
          if (!itemLeaves.has(it.id)) itemLeaves.set(it.id, []);
          itemLeaves.get(it.id).push(parentId || n.id);
        }
      }
    }
  }
  walk(tax.roots, '');
  return { curated, leafItems, itemLeaves };
}

// Explicit 3-color harmony palettes for mat_combos (22 items)
const COMBO_PALETTES = {
  oc_obsidian: ['#1b1b1b', '#d4a34b', '#e8e0cf'],
  oc_burgundy_cream: ['#7e1d2b', '#f3ead8', '#c9a252'],
  oc_forest_tan: ['#1e5e44', '#9c6644', '#e6d8c3'],
  oc_indigo_silver: ['#242c4c', '#b9c4d6', '#6b7fa8'],
  oc_plum_lavender: ['#5a2359', '#b89ec9', '#e5d9ee'],
  oc_charcoal_rust: ['#3b404c', '#c64b28', '#d9c8b4'],
  oc_cream_chestnut: ['#f2e6d3', '#8c4b32', '#c79667'],
  oc_navy_brass: ['#113662', '#c89b46', '#e3d5ba'],
  oc_ivory_gold: ['#f6ebd8', '#d9b978', '#a68752'],
  oc_teal_copper: ['#164e52', '#b86c43', '#d6c6b2'],
  e6_mat_c_ivory_mistblue: ['#f2ede4', '#9ebcd1', '#c7cfd9'],
  e6_mat_c_forest_burgundy: ['#264736', '#721e2e', '#c99f51'],
  e6_mat_c_charcoal_plum: ['#22242b', '#5b2241', '#bfc6d4'],
  e6_mat_c_sunset_cream: ['#d66d34', '#f3e5cf', '#543426'],
  e6_mat_c_morandi_lavender: ['#8c7a94', '#f2ece1', '#5a5063'],
  e6_mat_c_dusty_rose_gray: ['#c9979e', '#6f7582', '#b5bcc7'],
  e6_mat_c_peacock_gold: ['#175b69', '#d6a947', '#1a1d24'],
  e6_mat_c_autumn_olive: ['#7d5836', '#5e6b3f', '#e0d3be'],
  e6_mat_c_crow_crimson: ['#1b2029', '#941e27', '#c7b07b'],
  e6_mat_c_moon_celadon: ['#e6eceb', '#9cbcb8', '#566166'],
  e6_mat_c_cocoa_caramel: ['#573726', '#c97b38', '#f3e7d5'],
  e6_mat_c_cerulean_rosegold: ['#4f769e', '#f4f6f9', '#d69f91'],
};

const HAIR_MULTI_SPECS = {
  hair_gradient: { style: 'grad', colors: ['#282c3f', '#8f6bff'] },
  hair_inner_color: { style: 'inner', colors: ['#22242e', '#e86884'] },
  hair_two_tone: { style: 'split', colors: ['#1f222c', '#e6ebf5'] },
  hair_streaks: { style: 'streak', colors: ['#2b2633', '#00cdf9', '#a682ff'] },
  e4_hair_m_aurora_grad: { style: 'grad', colors: ['#52d6e0', '#8f7cf5', '#f2a2d4'] },
  e4_hair_m_hem_dip: { style: 'dip', colors: ['#d8cfc4', '#9e2639'] },
  e4_hair_m_shadow_root: { style: 'root', colors: ['#2b2420', '#e3d5bc'] },
  e4_hair_m_money_piece: { style: 'money', colors: ['#2c2528', '#f0dc9e'] },
  e4_hair_m_flame_grad: { style: 'grad', colors: ['#4a151b', '#c93824', '#f5a536'] },
  e4_hair_m_starry_grad: { style: 'grad', colors: ['#131b38', '#3c2e78', '#60b8f0'] },
  e4_hair_m_white_single_red: { style: 'streak', colors: ['#eceff6', '#a81e2c'] },
  e4_hair_m_glow_tips: { style: 'dip', colors: ['#25293a', '#4df0ff'] },
  e4_hair_m_cruella_patch: { style: 'patch', colors: ['#181920', '#f0f2f7'] },
  e4_hair_m_sunset_grad: { style: 'grad', colors: ['#f29985', '#d6689c', '#5e4b96'] },
};

const FABRIC_SPECS = {
  mat_velvet: { kind: 'velvet', colors: ['#5b1a2e', '#992d4d', '#2b0914'] },
  mat_linen: { kind: 'linen', colors: ['#d8ccb8', '#bfa98e', '#8f7a61'] },
  mat_leather: { kind: 'leather', colors: ['#6e4128', '#4a2917', '#c7935b'] },
  mat_lace: { kind: 'lace', colors: ['#1e202b', '#f2eef5', '#8c91a6'] },
  mat_silk: { kind: 'silk', colors: ['#4e6394', '#a5bce8', '#253254'] },
  mat_embossed_leather: { kind: 'embossed', colors: ['#593420', '#8f5b38', '#331c10'] },
  mat_organza: { kind: 'organza', colors: ['#c8dcf0', '#eef6ff', '#8ea8c7'] },
  mat_wool_tweed: { kind: 'tweed', colors: ['#6c6258', '#4d453d', '#9e9182'] },
  e6_mat_cashmere_wool: { kind: 'cashmere', colors: ['#b8a998', '#dfd4c7', '#827465'] },
  e6_mat_corduroy: { kind: 'corduroy', colors: ['#7d4b31', '#59321e', '#a36849'] },
  e6_mat_silk_chiffon: { kind: 'chiffon', colors: ['#f0dce6', '#ffffff', '#c7a4b7'] },
  e6_mat_washed_denim: { kind: 'denim', colors: ['#4a678c', '#7794b8', '#2f4563'] },
  e6_mat_fine_tulle_mesh: { kind: 'tulle', colors: ['#2d2838', '#c8bed9', '#6e6482'] },
  e6_mat_patent_leather: { kind: 'patent', colors: ['#17181f', '#ffffff', '#434757'] },
  e6_mat_shearling_fur: { kind: 'fur', colors: ['#ede5d8', '#d1c4b0', '#9e907c'] },
  e6_mat_gossamer_voile: { kind: 'voile', colors: ['#d8e6f5', '#f7fbff', '#9ab4cf'] },
  e6_mat_gold_brocade: { kind: 'brocade', colors: ['#6e1d27', '#e0b85c', '#450e15'] },
  e6_mat_heavy_canvas: { kind: 'canvas', colors: ['#a6957c', '#82735c', '#c7b8a1'] },
  e6_mat_matte_suede: { kind: 'suede', colors: ['#8f694d', '#704f37', '#b08b6e'] },
  e6_mat_liquid_acetate: { kind: 'acetate', colors: ['#8aa69e', '#d6ebe5', '#4c665f'] },
  e6_mat_frosted_pvc: { kind: 'pvc', colors: ['#a8d8e8', '#ffffff', '#6ea3bd'] },
  e6_mat_starry_lurex: { kind: 'lurex', colors: ['#191d36', '#d8e4ff', '#6b77b8'] },
};

const PATTERN_SPECS = {
  mat_jacquard: { kind: 'jacquard', colors: ['#2a2f4e', '#464e7a', '#1b1e33'] },
  mat_gold_embroidery: { kind: 'gold_emb', colors: ['#251d33', '#e0b854', '#9e7624'] },
  mat_tartan: { kind: 'tartan', colors: ['#6e1e26', '#1e4234', '#d4a948'] },
  mat_brass: { kind: 'brass', colors: ['#b88d3b', '#e6c873', '#6b4e1b'] },
  mat_weathered: { kind: 'weathered', colors: ['#594b3f', '#8f7d6b', '#302720'] },
  mat_fur_trim: { kind: 'fur_trim', colors: ['#3a2b2e', '#f0e9df', '#c4b8a8'] },
  mat_tarnished_silver: { kind: 'silver', colors: ['#7d8594', '#c9d1de', '#3d424d'] },
  mat_striped_fabric: { kind: 'stripe', colors: ['#242b3d', '#cfd6e3', '#49536e'] },
  e6_mat_rococo_damask: { kind: 'damask', colors: ['#572738', '#965068', '#33121e'] },
  e6_mat_star_moon_emb: { kind: 'star_moon', colors: ['#1c2240', '#dce6ff', '#8f9fd4'] },
  e6_mat_houndstooth: { kind: 'houndstooth', colors: ['#262322', '#e8e2d8', '#7a7067'] },
  e6_mat_vintage_ditsy: { kind: 'ditsy', colors: ['#f0e6dc', '#b84b5c', '#5a7852'] },
  e6_mat_harlequin_diamond: { kind: 'harlequin', colors: ['#242030', '#a62c3b', '#d9b566'] },
  e6_mat_eastern_crane_cloud: { kind: 'crane', colors: ['#213f4d', '#d8c598', '#8fb5bd'] },
  e6_mat_gilded_lace: { kind: 'gilded_lace', colors: ['#291f24', '#e3bf66', '#947431'] },
  e6_mat_stained_glass_motif: { kind: 'stained_glass', colors: ['#1a1b24', '#e05263', '#38b6ff'] },
  e6_mat_chased_armor: { kind: 'armor', colors: ['#6d7685', '#dce3ed', '#39404d'] },
  e6_mat_crackle_leather: { kind: 'crackle', colors: ['#5c3b28', '#331d12', '#9c7154'] },
  e6_mat_pearl_beading: { kind: 'pearl', colors: ['#2c2538', '#f5f0e8', '#b5acc7'] },
  e6_mat_thorn_rose_emb: { kind: 'rose_thorn', colors: ['#1f1c24', '#b8253a', '#486e4c'] },
  e6_mat_black_tide_wave: { kind: 'wave', colors: ['#131b2e', '#3d7a99', '#8cd3eb'] },
  e6_mat_wax_seal_emblem: { kind: 'wax_seal', colors: ['#e8dec8', '#9e212b', '#c99b44'] },
};

const EYE_COLOR_SPECS = {
  face_heterochromia: { colors: ['#edab50', '#38b6ff'], hetero: true },
  face_hetero_gold_cyan: { colors: ['#edab50', '#00cdf9'], hetero: true },
  e7_face_c_gem_gradient: { colors: ['#3a6fd4', '#5ee6d0'], special: 'gradient' },
  e7_face_c_black_sclera: { colors: ['#c92434', '#16141f'], special: 'black_sclera' },
  e7_face_c_solar_gold: { colors: ['#ffca42', '#d95b16'], special: 'gradient' },
  e7_face_c_amethyst_ice: { colors: ['#c9b3ff', '#7ac7f0'], special: 'gradient' },
  e7_face_c_blood_moon: { colors: ['#d61e36', '#4a0814'], special: 'gradient' },
};

const SKIN_SPECS = {
  race_pale_skin: ['#f9efe9', '#e5cfc4', '#caa89a'],
  race_tanned_skin: ['#cf9265', '#ab6d43', '#7a4929'],
  race_unusual_skin: ['#9ab4d9', '#6e87b0', '#485d82'],
  race_freckled_tan: ['#d9a273', '#b87b4c', '#8c5530'],
  race_vitiligo: ['#8c573c', '#f5e6d8', '#633822'],
  e7_body_bronze_skin: ['#b87344', '#8c4f27', '#5e3216'],
  e7_body_ebony_skin: ['#5e3c2c', '#3d2419', '#24140e'],
  e7_body_ghostly_ash_skin: ['#d8dde6', '#b1bac7', '#808a99'],
};

function inferNonPhotoVisual(item, leafId) {
  const id = item.id;
  const sw = typeof item.swatch === 'string' ? item.swatch : '';

  if (leafId === 'hair_c_light' || leafId === 'hair_c_dark') {
    if (id === 'm_hair_gray_salt') return { mode: 'hair_multi', style: 'streak', colors: ['#22252e', '#d0d7e3'] };
    return { mode: 'hair_color', colors: [sw || '#4c4f61'] };
  }
  if (leafId === 'hair_c_multi') {
    const sp = HAIR_MULTI_SPECS[id] || { style: 'grad', colors: ['#2b2e42', '#8f6bff'] };
    return { mode: 'hair_multi', ...sp };
  }
  if (leafId === 'mat_fabric') {
    const sp = FABRIC_SPECS[id] || { kind: 'linen', colors: ['#8a7f72', '#b5aa9c', '#574e44'] };
    return { mode: 'fabric', ...sp };
  }
  if (leafId === 'mat_pattern') {
    const sp = PATTERN_SPECS[id] || { kind: 'jacquard', colors: ['#343b57', '#667199', '#1e2336'] };
    return { mode: 'pattern', ...sp };
  }
  if (leafId === 'mat_combos') {
    return { mode: 'combo', colors: COMBO_PALETTES[id] || [sw || '#2a2f4e', '#d4a34b', '#ece6da'] };
  }
  if (leafId === 'face_eyes_color') {
    const sp = EYE_COLOR_SPECS[id];
    if (sp) return { mode: 'eye_color', ...sp };
    return { mode: 'eye_color', colors: [sw || '#5e9fd4'] };
  }
  if (leafId === 'face_eyes_shape') {
    return { mode: 'eye_shape', kind: id };
  }
  if (leafId === 'face_mood_warm' || leafId === 'face_mood_cool') {
    return { mode: 'expr', kind: id, warm: leafId === 'face_mood_warm' };
  }
  if (leafId === 'face_marks') {
    return { mode: 'mark', kind: id };
  }
  if (leafId === 'comp_shot' || leafId === 'comp_angle' || leafId === 'comp_layout') {
    return { mode: 'comp', kind: item.svgKind || id, sub: leafId };
  }
  if (leafId === 'ls_dir' || leafId === 'ls_mood') {
    return { mode: 'light', kind: item.svgKind || id, sub: leafId };
  }
  if (leafId === 'ls_render' || leafId === 'ls_project') {
    return { mode: 'render', kind: id, sub: leafId };
  }
  if (leafId === 'body_build') {
    if (SKIN_SPECS[id]) return { mode: 'skin', colors: SKIN_SPECS[id] };
    return { mode: 'body', kind: id };
  }
  if (leafId === 'body_races_beast' || leafId === 'body_races_mystic') {
    return { mode: 'race', kind: id, sub: leafId };
  }
  if (leafId === 'body_roles_tavern' || leafId === 'body_roles_epic') {
    return { mode: 'role', kind: id, sub: leafId };
  }
  if (leafId.startsWith('act_')) {
    return { mode: 'pose', kind: id, sub: leafId };
  }
  if (leafId.startsWith('neg_')) {
    return { mode: 'neg', kind: id, sub: leafId };
  }
  return { mode: 'render', kind: id, sub: leafId || item.cat };
}

function makeSheet(sheetIdx, group, framingPrompt, rawSlots, fillerPool) {
  const sheetId = `sheet_${String(sheetIdx).padStart(2, '0')}`;
  const slots = [];
  for (let i = 0; i < 9; i++) {
    if (i < rawSlots.length) {
      const it = rawSlots[i];
      slots.push({ idx: i, id: it.id, zh: it.zh, en: it.en });
    } else {
      const f = fillerPool[(i - rawSlots.length) % fillerPool.length];
      slots.push({ idx: i, id: `_filler_${sheetId}_${i}`, zh: f.zh, en: f.en, skip: true });
    }
  }
  return { sheetId, group, framingPrompt, slots };
}

function buildManifest(leafItems) {
  const seen = new Set();
  const takeLeaf = (leafId) => {
    const out = [];
    for (const it of leafItems.get(leafId) || []) {
      if (it.outfitImg || seen.has(it.id)) continue;
      seen.add(it.id);
      out.push(it);
    }
    return out;
  };

  // Group 1: Hairstyles (15 sheets = 133 unique items)
  const hairFront = [
    ...takeLeaf('hair_f_short'),
    ...takeLeaf('hair_f_long'),
    ...takeLeaf('hair_f_curls'),
    ...takeLeaf('hair_bangs'),
  ]; // 67
  const hairBack = [
    ...takeLeaf('hair_f_ponytail'),
    ...takeLeaf('hair_f_braid_bun'),
  ]; // 38
  const hairMale = [
    ...takeLeaf('hair_m_short'),
    ...takeLeaf('hair_m_long'),
  ]; // 28

  const sheets = [];
  let idx = 1;

  const HAIR_FRONT_PROMPT = 'Identical neutral cream/light-gray featureless mannequin head-and-shoulders female bust (front / slight 3/4 view) centered in each cell, wearing ONLY the specified hairstyle in clean dark-chestnut/espresso brown hair so cut, bangs, volume and strands read clearly.';
  const HAIR_BACK_PROMPT = 'Identical neutral cream/light-gray featureless mannequin head-and-shoulders female bust viewed from rear-3/4 or side-back angle centered in each cell so ponytails, braids, ribbons and buns are completely visible, in clean dark-chestnut/espresso brown hair.';
  const HAIR_MALE_PROMPT = 'Identical neutral cream/light-gray featureless androgynous/male mannequin head-and-shoulders bust (front / slight 3/4 view) centered in each cell wearing the specified male/androgynous hairstyle in clean dark-espresso brown hair (except salt-and-pepper temples where specified).';

  const hairTail = [];
  const chunkInto = (arr, group, prompt, tailBucket) => {
    let i = 0;
    while (i + 9 <= arr.length) {
      sheets.push(makeSheet(idx++, group, prompt, arr.slice(i, i + 9), []));
      i += 9;
    }
    if (i < arr.length) tailBucket.push(...arr.slice(i));
  };

  chunkInto(hairFront, 'hair_front', HAIR_FRONT_PROMPT, hairTail);
  chunkInto(hairBack, 'hair_back', HAIR_BACK_PROMPT, hairTail);
  chunkInto(hairMale, 'hair_male', HAIR_MALE_PROMPT, hairTail);
  // hairTail has 4 + 2 + 1 = 7 items -> sheet_15
  sheets.push(
    makeSheet(
      idx++,
      'hair_mixed',
      'Identical neutral cream/light-gray featureless mannequin head-and-shoulders bust centered in each cell wearing the specified hairstyle in clean dark-chestnut/espresso brown hair (front/3-4 for bangs and male cuts, rear-3/4 for braids/buns).',
      hairTail,
      [
        { zh: '基础自然中长直发', en: 'classic neat shoulder-length straight hair on mannequin bust' },
        { zh: '基础微卷齐肩发', en: 'simple soft wavy chin-length bob hair on mannequin bust' },
      ],
    ),
  );

  // Group 2: Full Outfits (12 sheets = 104 full outfits + 4 cape/outerwear items from out_deco = 108 exact)
  const outFull = [
    ...takeLeaf('out_s_fantasy'),
    ...takeLeaf('out_s_adventure'),
    ...takeLeaf('out_s_tavern'),
    ...takeLeaf('out_s_east_modern'),
  ]; // 104
  const outDecoAll = takeLeaf('out_deco'); // 30
  // Pick 4 outer/cloak/shawl items from out_deco to pair cleanly with the 5 remaining full outfits on sheet_27
  const capeCandidates = outDecoAll.filter((x) => /cape|cloak|shawl|stole|vest|apron|mantle/i.test(x.id + ' ' + x.en)).slice(0, 4);
  const capeIds = new Set(capeCandidates.map((x) => x.id));
  const outDecoRest = outDecoAll.filter((x) => !capeIds.has(x.id)); // 26
  const outFullPacked = [...outFull, ...capeCandidates]; // 108 exact -> 12 full sheets!

  const OUTFIT_FULL_PROMPT = 'Headless dressmaker mannequin displaying the complete full-body outfit (front or slight 3/4 view) centered in each cell, showing full silhouette, waist, hem and layers clearly on pure white background.';
  const outFullTail = [];
  chunkInto(outFullPacked, 'outfit_full', OUTFIT_FULL_PROMPT, outFullTail);

  // Group 3: Outfit Parts (collars 39 + sleeves 21 + skirts 24 + decoRest 26 = 110 -> 12 full sheets = 108 + 2 tail)
  const outCollars = [...takeLeaf('out_c_ruff'), ...takeLeaf('out_c_neck')]; // 39
  const outSleeves = takeLeaf('out_sleeve'); // 21
  const outSkirts = takeLeaf('out_skirt'); // 24

  const COLLAR_PROMPT = 'Zoomed-in headless dressmaker upper-torso and neck mannequin centered in each cell, highlighting the specified collar/neckline structure in deep burgundy, navy, or ivory against a subtle neutral light-gray base bodice so the collar geometry pops clearly.';
  const SLEEVE_PROMPT = 'Zoomed-in headless dressmaker shoulder-and-arm bust centered in each cell, highlighting the specified sleeve cut and cuff silhouette in rich burgundy, navy, or cream against a neutral light-gray bodice.';
  const SKIRT_PROMPT = 'Zoomed-in headless dressmaker waist-to-ankle lower-body mannequin centered in each cell, highlighting the specified skirt/trouser silhouette, pleats and hem in rich muted fantasy colors.';
  const DECO_PROMPT = 'Zoomed-in headless dressmaker garment detail view centered in each cell, highlighting the specified decorative clothing feature (lace, ribbons, epaulettes, lacing, belts, trim) in crisp dark-brown ink lineart and rich accent hues.';

  const partTail = [];
  chunkInto(outCollars, 'outfit_collar', COLLAR_PROMPT, partTail); // 4 sheets (36), tail +3
  chunkInto(outSleeves, 'outfit_sleeve', SLEEVE_PROMPT, partTail); // 2 sheets (18), tail +3
  chunkInto(outSkirts, 'outfit_skirt', SKIRT_PROMPT, partTail); // 2 sheets (18), tail +6
  chunkInto(outDecoRest, 'outfit_deco', DECO_PROMPT, partTail); // 2 sheets (18), tail +8
  // partTail has 3 + 3 + 6 + 8 = 20 items -> 2 full sheets (18) + 2 tiny detail items
  const partOverflow = [];
  chunkInto(partTail, 'outfit_part_mixed', DECO_PROMPT, partOverflow); // 2 sheets (18), overflow = 2

  // Group 4: Accessories (120 items + 2 partOverflow = 122 -> 13 full sheets (117) + 1 tail sheet (5 items + 4 fillers) = 14 sheets!)
  const accShoes = takeLeaf('acc_shoes'); // 24
  const accHats = takeLeaf('acc_hats'); // 29
  const accHands = takeLeaf('acc_hands'); // 18
  const accNeck = takeLeaf('acc_neck_face'); // 26
  const accProps = takeLeaf('acc_props'); // 23

  const SHOES_PROMPT = 'Clean isolated studio concept-art illustration of the specified fantasy footwear, boots, or over-knee socks (pair or lower-leg display) centered in each cell on pure white background.';
  const HATS_PROMPT = 'Clean isolated studio concept-art illustration of the specified hat, headpiece, veil, or hair ornament on an invisible form centered in each cell on pure white background.';
  const HANDS_PROMPT = 'Clean isolated studio concept-art illustration of the specified gloves, bracers, cuffs, or rings on a neutral mannequin hand/forearm centered in each cell on pure white background.';
  const NECK_PROMPT = 'Clean isolated studio concept-art illustration of the specified choker, necklace, brooch, earrings, mask, or spectacles centered in each cell on pure white background.';
  const PROPS_PROMPT = 'Clean isolated studio concept-art illustration of the specified handheld or waist-mounted fantasy prop (lantern, watch, bag, grimoire, fan, vials) centered in each cell on pure white background.';

  const accTail = [];
  chunkInto(accShoes, 'acc_shoes', SHOES_PROMPT, accTail); // 2 sheets (18), +6
  chunkInto(accHats, 'acc_hats', HATS_PROMPT, accTail); // 3 sheets (27), +2
  chunkInto(accHands, 'acc_hands', HANDS_PROMPT, accTail); // 2 sheets (18), +0
  chunkInto(accNeck, 'acc_neck_face', NECK_PROMPT, accTail); // 2 sheets (18), +8
  chunkInto(accProps, 'acc_props', PROPS_PROMPT, accTail); // 2 sheets (18), +5
  // accTail = 6 + 2 + 0 + 8 + 5 = 21 items + 2 partOverflow = 23 items -> 2 full sheets (18) + 1 tail sheet (5 + 4 fillers)
  const finalTail = [...accTail, ...partOverflow];
  const finalRem = [];
  chunkInto(finalTail, 'acc_mixed', PROPS_PROMPT, finalRem);
  if (finalRem.length > 0) {
    sheets.push(
      makeSheet(
        idx++,
        'acc_mixed_final',
        'Clean isolated studio concept-art illustration of the specified fantasy accessory, garment detail, or handheld prop centered in each cell on pure white background.',
        finalRem,
        [
          { zh: '复古黄铜圆扣胸针', en: 'antique engraved brass round cloak clasp brooch isolated' },
          { zh: '古典皮革腰带扣', en: 'vintage dark brown leather belt buckle with brass pin isolated' },
          { zh: '简约丝绸发带结', en: 'simple deep navy satin ribbon bow hair tie isolated' },
          { zh: '古典银质细指环', en: 'delicate antique silver signet ring isolated' },
        ],
      ),
    );
  }

  // Group 5: Anime Girl Outfits (10 exact portrait 3x3 sheets = 90 items: sheet_54..sheet_63)
  const animeGirlGroups = [
    {
      leaf: 'out_g_campus',
      group: 'girl_campus',
      prompt: 'Headless dressmaker mannequin displaying the complete full-body Japanese anime schoolgirl / daily casual outfit (front or slight 3/4 view) centered in each cell, showing collar, sleeves, skirt/pants, ribbons and full silhouette clearly on pure white background.',
    },
    {
      leaf: 'out_g_casual',
      group: 'girl_casual',
      prompt: 'Headless dressmaker mannequin displaying the complete full-body anime girl dress / sweet date outfit (front or slight 3/4 view) centered in each cell, showing neckline, waistline, dress hem, ruffles and outerwear layers clearly on pure white background.',
    },
    {
      leaf: 'out_g_subculture',
      group: 'girl_subculture',
      prompt: 'Headless dressmaker mannequin displaying the complete full-body Japanese subculture / Lolita / Jirai-kei / Y2K anime girl outfit (front or slight 3/4 view) centered in each cell, showing full silhouette, bows, lace trim, straps and layered skirt clearly on pure white background.',
    },
    {
      leaf: 'out_g_idol_fantasy',
      group: 'girl_idol_fantasy',
      prompt: 'Headless dressmaker mannequin displaying the complete full-body anime magical girl / idol stage / fantasy girl outfit (front or slight 3/4 view) centered in each cell, showing full silhouette, ribbons, layered skirt, sash and distinctive costume details clearly on pure white background.',
    },
    {
      leaf: 'out_g_season_home',
      group: 'girl_season_home',
      prompt: 'Headless neutral studio dressmaker mannequin form displaying modest anime fashion catalog swimwear / sportswear / cozy loungewear / seasonal outfit (front or slight 3/4 view) centered in each cell, showing complete garment cut, fabric texture and full silhouette clearly on pure white background (NO realistic skin or human body).',
    },
  ];
  const girlOverflow = [];
  for (const g of animeGirlGroups) {
    chunkInto(takeLeaf(g.leaf), g.group, g.prompt, girlOverflow);
  }

  return { sheets, photoIds: seen };
}

function main() {
  const { curated, leafItems, itemLeaves } = loadCuratedAndTaxonomy();
  const { sheets, photoIds } = buildManifest(leafItems);

  mkdirSync(DEFAULT_SCRATCH, { recursive: true });
  mkdirSync(REFS_DIR, { recursive: true });

  const manifestObj = {
    generatedAt: new Date().toISOString(),
    totalSheets: sheets.length,
    totalPhotoItems: photoIds.size,
    sheets,
  };
  writeFileSync(MANIFEST_OUT, JSON.stringify(manifestObj, null, 2), 'utf8');

  const visualMap = {};
  let imgCount = 0;
  let fallbackCount = 0;
  let proceduralCount = 0;

  for (const item of curated) {
    const id = item.id;
    const leaves = itemLeaves.get(id) || [];
    const primaryLeaf = leaves[0] || '';
    const refPath = join(REFS_DIR, `${id}.webp`);

    if (item.outfitImg) {
      visualMap[id] = { mode: 'img', img: `outfits/${item.outfitImg}` };
      imgCount++;
    } else if (existsSync(refPath)) {
      const entry = { mode: 'img', img: `refs/${id}.webp` };
      if (id === 'm_hair_gray_salt') entry.colors = ['#22252e', '#d0d7e3'];
      visualMap[id] = entry;
      imgCount++;
    } else if (photoIds.has(id)) {
      const accent =
        item.cat === 'hair' ? '#9b7dff' : item.cat === 'outfit_set' ? '#d96c85' : item.cat === 'outfit_part' ? '#e0a246' : '#35bfd4';
      visualMap[id] = { mode: 'fallback_silhouette', group: item.cat, leaf: primaryLeaf, accent };
      fallbackCount++;
    } else {
      visualMap[id] = inferNonPhotoVisual(item, primaryLeaf);
      proceduralCount++;
    }
  }

  const outJs = [
    '// Auto-generated by scripts/build_visual_manifest.mjs — do not hand-edit',
    '(function () {',
    `  window.PROMPT_VISUAL_MAP = ${JSON.stringify(visualMap)};`,
    '})();',
    '',
  ].join('\n');
  writeFileSync(VISUAL_MAP_OUT, outJs, 'utf8');

  console.log(
    `[manifest] sheets=${sheets.length}, photoItems=${photoIds.size}, totalCurated=${curated.length} | img=${imgCount}, fallback=${fallbackCount}, procedural=${proceduralCount}`,
  );
  console.log(`[manifest] wrote ${MANIFEST_OUT}`);
  console.log(`[manifest] wrote ${VISUAL_MAP_OUT}`);
}

main();
