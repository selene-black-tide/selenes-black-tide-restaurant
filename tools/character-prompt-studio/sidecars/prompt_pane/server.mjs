#!/usr/bin/env node
// Character Prompt Studio Sidecar Server (Zero-dependency Node ESM)

import { randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = resolve(__dirname, '..', '..');
const PUBLIC_DIR = join(__dirname, 'public');
const ASSETS_DIR = join(PLUGIN_ROOT, 'assets');
const PLUGIN_JSON_PATH = join(PLUGIN_ROOT, 'plugin.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

const MAX_BODY_BYTES = 18 * 1024 * 1024; // 18 MB for image uploads

function resolveDataDir() {
  const envDir = String(process.env.ANTIGRAVITY_EXECUTABLE_DATA_DIR || '').trim();
  if (envDir) return resolve(envDir);
  return join(homedir(), '.gemini', 'antigravity', 'sidecar_data', 'character-prompt-studio-prompt_pane', 'data');
}

function resolvePort() {
  const cliIdx = process.argv.indexOf('--port');
  if (cliIdx >= 0 && process.argv[cliIdx + 1]) {
    const p = parseInt(process.argv[cliIdx + 1], 10);
    if (Number.isFinite(p) && p >= 0) return p;
  }
  const envPort = parseInt(
    process.env.ANTIGRAVITY_SIDECAR_WEB_PORT ||
      process.env.ANTIGRAVITY_SIDECAR_PORT ||
      process.env.PORT ||
      '',
    10,
  );
  return Number.isFinite(envPort) && envPort >= 0 ? envPort : 0;
}

function readPluginVersion() {
  try {
    const obj = JSON.parse(readFileSync(PLUGIN_JSON_PATH, 'utf8'));
    return typeof obj?.version === 'string' ? obj.version.trim() : '1.0.0';
  } catch {
    return '1.0.0';
  }
}

function safeCompare(a, b) {
  if (!a || !b) return false;
  const ba = Buffer.from(String(a), 'utf8');
  const bb = Buffer.from(String(b), 'utf8');
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

function isInsideDir(baseDir, targetPath) {
  const normBase = resolve(baseDir);
  const normTarget = resolve(targetPath);
  if (normTarget === normBase) return true;
  const prefix = normBase.endsWith('\\') || normBase.endsWith('/') ? normBase : normBase + (process.platform === 'win32' ? '\\' : '/');
  return normTarget.toLowerCase().startsWith(prefix.toLowerCase());
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        rejectPromise(new Error('Request payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')));
    req.on('error', rejectPromise);
  });
}

// Parse PNG tEXt / iTXt / zTXt chunks to extract NAI / SD / ComfyUI embedded metadata
function extractPngMetadata(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 16) return null;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!buf.subarray(0, 8).equals(sig)) return null;

  const kv = {};
  let offset = 8;
  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > buf.length) break;
    const chunk = buf.subarray(dataStart, dataEnd);

    if (type === 'tEXt') {
      const nul = chunk.indexOf(0);
      if (nul > 0) {
        const key = chunk.subarray(0, nul).toString('latin1');
        const val = chunk.subarray(nul + 1).toString('utf8');
        kv[key] = val;
      }
    } else if (type === 'zTXt') {
      const nul = chunk.indexOf(0);
      if (nul > 0 && nul + 2 <= chunk.length) {
        const key = chunk.subarray(0, nul).toString('latin1');
        try {
          kv[key] = inflateSync(chunk.subarray(nul + 2)).toString('utf8');
        } catch {}
      }
    } else if (type === 'iTXt') {
      const nul1 = chunk.indexOf(0);
      if (nul1 > 0 && nul1 + 3 <= chunk.length) {
        const key = chunk.subarray(0, nul1).toString('latin1');
        const compFlag = chunk[nul1 + 1];
        const nul2 = chunk.indexOf(0, nul1 + 3);
        const nul3 = nul2 >= 0 ? chunk.indexOf(0, nul2 + 1) : -1;
        if (nul3 >= 0) {
          const rest = chunk.subarray(nul3 + 1);
          try {
            kv[key] = compFlag === 1 ? inflateSync(rest).toString('utf8') : rest.toString('utf8');
          } catch {}
        }
      }
    } else if (type === 'IEND') {
      break;
    }
    offset = dataEnd + 4;
  }

  const keys = Object.keys(kv);
  if (keys.length === 0) return null;

  let source = 'PNG 元数据';
  let positive = '';
  let negative = '';
  let raw = '';

  if (kv.parameters) {
    source = 'Stable Diffusion / WebUI';
    raw = kv.parameters;
    const negIdx = kv.parameters.indexOf('Negative prompt:');
    const stepsIdx = kv.parameters.indexOf('Steps:');
    if (negIdx >= 0) {
      positive = kv.parameters.slice(0, negIdx).trim();
      const endNeg = stepsIdx > negIdx ? stepsIdx : kv.parameters.length;
      negative = kv.parameters.slice(negIdx + 'Negative prompt:'.length, endNeg).trim();
    } else if (stepsIdx >= 0) {
      positive = kv.parameters.slice(0, stepsIdx).trim();
    } else {
      positive = kv.parameters.trim();
    }
  } else if (kv.Description || kv.Comment) {
    source = 'NovelAI';
    positive = (kv.Description || '').trim();
    raw = kv.Comment || kv.Description || '';
    if (kv.Comment) {
      try {
        const parsed = JSON.parse(kv.Comment);
        if (!positive && parsed.prompt) positive = String(parsed.prompt);
        if (parsed.uc) negative = String(parsed.uc);
      } catch {}
    }
  } else if (kv.prompt) {
    source = 'ComfyUI';
    raw = kv.prompt;
    positive = kv.prompt.slice(0, 1200);
  } else {
    raw = JSON.stringify(kv, null, 2).slice(0, 1200);
  }

  return { source, positive, negative, raw, keys };
}

function buildAgentReversePrompt(jobId, imagePath, resultJsonPath) {
  return [
    `[CPS_REVERSE_JOB:${jobId}] 请使用 character-prompt-studio 技能分析这张参考图并反推详尽人物提示词：`,
    `- 图片路径：${imagePath}`,
    `- 结果回传 JSON 路径：${resultJsonPath}`,
    `请读取图片，用中文输出详尽的风格诊断（画风流派/线条上色/光影色调/构图视角/人物与服饰细节）、一段可直接喂给 Gemini 生图的详细中文提示词、英文 Tag 提示词与负向避坑词，并将标准 JSON 写入上述回传路径，让我右侧边栏自动刷新显示。`,
  ].join('\n');
}

function extractJsonObject(text) {
  const trimmed = String(text || '').trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(candidate.slice(start, end + 1));
      } catch {}
    }
  }
  return null;
}

const PRELOAD_BRIDGE_JS = `(function(){
  var params = new URLSearchParams(window.location.search);
  var boot = window.__SIDECAR_BOOT__ || {};
  window.__CPS_TOKEN__ = params.get('token') || boot.token || '';
  window.__CPS_CONV_ID__ = params.get('conversationId') || boot.conversationId || '';
  window.addEventListener('message', function(ev){
    if (!ev.data || typeof ev.data !== 'object') return;
    if (ev.data.type === 'theme-change') {
      var vars = (ev.data.payload && ev.data.payload.cssVariables) || {};
      Object.keys(vars).forEach(function(k){
        document.documentElement.style.setProperty(k, vars[k]);
      });
    }
  });
})();`;

const dataDir = resolveDataDir();
const uploadsDir = join(dataDir, 'uploads');
const resultsDir = join(dataDir, 'reverse_results');
const customImagesDir = join(dataDir, 'custom_images');
const prefsPath = join(dataDir, 'prefs.json');
mkdirSync(uploadsDir, { recursive: true });
mkdirSync(resultsDir, { recursive: true });
mkdirSync(customImagesDir, { recursive: true });

function loadPrefs() {
  const defaults = {
    favorites: [],
    customStyles: [],
    customImages: {},
    history: [],
    apiConfig: { geminiApiKey: '', model: 'gemini-2.5-flash' },
  };
  try {
    if (!existsSync(prefsPath)) return defaults;
    const parsed = JSON.parse(readFileSync(prefsPath, 'utf8'));
    return {
      ...defaults,
      ...parsed,
      apiConfig: { ...defaults.apiConfig, ...(parsed.apiConfig || {}) },
      customImages: { ...(parsed.customImages || {}) },
    };
  } catch {
    return defaults;
  }
}

function savePrefs(next) {
  writeFileSync(prefsPath, JSON.stringify(next, null, 2), 'utf8');
}

const generatedToken = randomBytes(24).toString('hex');
const hostToken = String(
  process.env.ANTIGRAVITY_SIDECAR_UI_TOKEN ||
    process.env.ANTIGRAVITY_SIDECAR_AUTH_TOKEN ||
    process.env.ANTIGRAVITY_SIDECAR_WEB_TOKEN ||
    '',
).trim();
const validTokens = [generatedToken, hostToken].filter(Boolean);
const bootVersion = readPluginVersion();
const listenPort = resolvePort();

function isAuthorized(req, urlObj) {
  const qTok = String(urlObj.searchParams.get('token') || '').trim();
  const hTok = typeof req.headers['x-sidecar-token'] === 'string' ? req.headers['x-sidecar-token'].trim() : '';
  return [qTok, hTok].some((tk) => tk && validTokens.some((exp) => safeCompare(tk, exp)));
}

function serveStaticFile(res, filePath) {
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }
  const ext = extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.webp' || ext === '.jpg' || ext === '.png' ? 'public, max-age=3600' : 'no-cache',
  });
  res.end(readFileSync(filePath));
}

const server = createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(urlObj.pathname);

    if (req.method === 'GET' && pathname === '/healthz') {
      sendJson(res, 200, { ok: true, plugin: 'character-prompt-studio', version: bootVersion });
      return;
    }

    if (req.method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
      const indexFile = join(PUBLIC_DIR, 'index.html');
      let html = readFileSync(indexFile, 'utf8');
      const convId = urlObj.searchParams.get('conversationId') || '';
      const bootPayload = JSON.stringify({
        token: hostToken || generatedToken,
        conversationId: convId,
        version: bootVersion,
      });
      const inject = `<script>window.__SIDECAR_BOOT__=${bootPayload};</script><script>${PRELOAD_BRIDGE_JS}</script>`;
      html = html.replace('</head>', `${inject}\n</head>`);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(html);
      return;
    }

    // Static assets (assets/ and public/)
    if (req.method === 'GET' && pathname.startsWith('/assets/')) {
      const rel = pathname.slice('/assets/'.length);
      const target = resolve(ASSETS_DIR, rel);
      if (!isInsideDir(ASSETS_DIR, target)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }
      serveStaticFile(res, target);
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/api/uploads/')) {
      const name = pathname.slice('/api/uploads/'.length);
      const target = resolve(uploadsDir, name);
      if (!isInsideDir(uploadsDir, target)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      serveStaticFile(res, target);
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/api/custom-images/')) {
      const name = pathname.slice('/api/custom-images/'.length);
      const target = resolve(customImagesDir, name);
      if (!isInsideDir(customImagesDir, target)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      serveStaticFile(res, target);
      return;
    }

    // API endpoints
    if (pathname === '/api/prefs' && req.method === 'GET') {
      const prefs = loadPrefs();
      sendJson(res, 200, {
        ok: true,
        prefs: {
          ...prefs,
          apiConfig: {
            hasKey: Boolean(prefs.apiConfig?.geminiApiKey),
            model: prefs.apiConfig?.model || 'gemini-2.5-flash',
          },
        },
      });
      return;
    }

    if (pathname.startsWith('/api/') && req.method === 'POST' && !isAuthorized(req, urlObj)) {
      sendJson(res, 403, { ok: false, error: 'Invalid sidecar token' });
      return;
    }

    if (pathname === '/api/prefs' && req.method === 'POST') {
      const body = JSON.parse((await readBody(req)) || '{}');
      const current = loadPrefs();
      const next = {
        favorites: Array.isArray(body.favorites) ? body.favorites : current.favorites,
        customStyles: Array.isArray(body.customStyles) ? body.customStyles : current.customStyles,
        customImages: body.customImages && typeof body.customImages === 'object' ? body.customImages : current.customImages,
        history: Array.isArray(body.history) ? body.history.slice(0, 40) : current.history,
        apiConfig: {
          geminiApiKey:
            typeof body.geminiApiKey === 'string'
              ? body.geminiApiKey.trim()
              : current.apiConfig?.geminiApiKey || '',
          model:
            typeof body.model === 'string' && body.model.trim()
              ? body.model.trim()
              : current.apiConfig?.model || 'gemini-2.5-flash',
        },
      };
      savePrefs(next);
      sendJson(res, 200, { ok: true, hasKey: Boolean(next.apiConfig.geminiApiKey), model: next.apiConfig.model });
      return;
    }

    if (pathname === '/api/custom-images' && req.method === 'POST') {
      const body = JSON.parse((await readBody(req)) || '{}');
      const itemId = String(body.itemId || '').replace(/[^a-zA-Z0-9_-]/g, '');
      const dataUrl = String(body.dataUrl || '');
      const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
      if (!itemId || !m) {
        sendJson(res, 400, { ok: false, error: '无效的词条 ID 或图片数据' });
        return;
      }
      const ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
      const fileName = `${itemId}_${Date.now()}.${ext}`;
      const outFile = join(customImagesDir, fileName);
      writeFileSync(outFile, Buffer.from(m[2], 'base64'));
      const prefs = loadPrefs();
      prefs.customImages[itemId] = `/api/custom-images/${fileName}`;
      savePrefs(prefs);
      sendJson(res, 200, { ok: true, itemId, url: prefs.customImages[itemId] });
      return;
    }

    if (pathname === '/api/reverse/upload' && req.method === 'POST') {
      const body = JSON.parse((await readBody(req)) || '{}');
      const dataUrl = String(body.dataUrl || '');
      const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
      if (!m) {
        sendJson(res, 400, { ok: false, error: '请上传 PNG / JPG / WebP 格式图片' });
        return;
      }
      const ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
      const buf = Buffer.from(m[2], 'base64');
      const jobId = `rev_${Date.now()}_${randomBytes(3).toString('hex')}`;
      const fileName = `${jobId}.${ext}`;
      const imagePath = join(uploadsDir, fileName);
      const resultJsonPath = join(resultsDir, `${jobId}.json`);
      writeFileSync(imagePath, buf);

      const metadata = ext === 'png' ? extractPngMetadata(buf) : null;
      const agentPrompt = buildAgentReversePrompt(jobId, imagePath, resultJsonPath);

      sendJson(res, 200, {
        ok: true,
        jobId,
        imagePath,
        resultJsonPath,
        previewUrl: `/api/uploads/${fileName}`,
        metadata,
        agentPrompt,
      });
      return;
    }

    if (pathname === '/api/reverse/result' && req.method === 'GET') {
      const jobId = String(urlObj.searchParams.get('jobId') || '').replace(/[^a-zA-Z0-9_-]/g, '');
      if (!jobId) {
        sendJson(res, 400, { ok: false, error: 'Missing jobId' });
        return;
      }
      const resultPath = join(resultsDir, `${jobId}.json`);
      if (!existsSync(resultPath)) {
        sendJson(res, 200, { ok: true, status: 'pending' });
        return;
      }
      const parsed = JSON.parse(readFileSync(resultPath, 'utf8'));
      sendJson(res, 200, { ok: true, status: 'done', result: parsed });
      return;
    }

    if (pathname === '/api/reverse/save-manual' && req.method === 'POST') {
      const body = JSON.parse((await readBody(req)) || '{}');
      const jobId = String(body.jobId || `manual_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '');
      const rawText = String(body.text || '').trim();
      if (!rawText) {
        sendJson(res, 400, { ok: false, error: '内容不能为空' });
        return;
      }
      const parsed = extractJsonObject(rawText) || {
        styleName: '已导入的反推结果',
        styleSummary: rawText.slice(0, 260),
        visualBreakdown: { artStyle: rawText },
        geminiPromptZh: rawText,
        englishTags: '',
        negativeTags: '',
      };
      const resultPath = join(resultsDir, `${jobId}.json`);
      writeFileSync(resultPath, JSON.stringify(parsed, null, 2), 'utf8');
      sendJson(res, 200, { ok: true, jobId, result: parsed });
      return;
    }

    if (pathname === '/api/reverse/analyze-api' && req.method === 'POST') {
      const body = JSON.parse((await readBody(req)) || '{}');
      const jobId = String(body.jobId || '').replace(/[^a-zA-Z0-9_-]/g, '');
      const prefs = loadPrefs();
      const apiKey = prefs.apiConfig?.geminiApiKey || '';
      const model = prefs.apiConfig?.model || 'gemini-2.5-flash';
      if (!apiKey) {
        sendJson(res, 400, { ok: false, error: '未配置本机 Gemini API Key，请先在下方设置保存或使用免费 Antigravity 视觉通道。' });
        return;
      }
      const candidateExts = ['png', 'jpg', 'webp', 'gif'];
      let imgPath = '';
      let mimeType = 'image/png';
      for (const ext of candidateExts) {
        const p = join(uploadsDir, `${jobId}.${ext}`);
        if (existsSync(p)) {
          imgPath = p;
          mimeType = MIME_TYPES[`.${ext}`] || 'image/png';
          break;
        }
      }
      if (!imgPath) {
        sendJson(res, 404, { ok: false, error: '找不到已上传图片，请重新拖入图片。' });
        return;
      }
      const b64 = readFileSync(imgPath).toString('base64');
      const sysPrompt =
        '你是专业AI绘画提示词分析师。请分析这张人物参考图，只返回严格合法的JSON对象（不要加多余解释），字段包含：' +
        '{"styleName":"风格名称","styleSummary":"100字内通俗中文风格总结",' +
        '"visualBreakdown":{"artStyle":"画风流派与媒介","lineAndColor":"线条与上色技法","lightingAndPalette":"光影与色彩搭配","composition":"构图景别与视角","characterAndOutfit":"人物特征与服饰结构拆解"},' +
        '"geminiPromptZh":"可直接复制给Gemini生图的详细中文自然语言提示词（120-260字）",' +
        '"englishTags":"逗号分隔的Danbooru/通用英文Tag提示词",' +
        '"negativeTags":"建议排除的负向词",' +
        '"matchedStyleHint":"最接近的常见画风关键词"}';

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: sysPrompt },
                { inline_data: { mime_type: mimeType, data: b64 } },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      });
      if (!apiRes.ok) {
        const errText = await apiRes.text().catch(() => '');
        sendJson(res, 502, { ok: false, error: `Gemini API 返回 ${apiRes.status}: ${errText.slice(0, 200)}` });
        return;
      }
      const apiData = await apiRes.json();
      const rawOut = apiData?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n') || '';
      const parsed = extractJsonObject(rawOut);
      if (!parsed) {
        sendJson(res, 502, { ok: false, error: '模型返回未能解析为 JSON', raw: rawOut.slice(0, 400) });
        return;
      }
      const resultPath = join(resultsDir, `${jobId}.json`);
      writeFileSync(resultPath, JSON.stringify(parsed, null, 2), 'utf8');
      sendJson(res, 200, { ok: true, jobId, result: parsed });
      return;
    }

    // Fallback to public static files
    if (req.method === 'GET') {
      const cleanRel = pathname.replace(/^\/+/, '');
      const target = resolve(PUBLIC_DIR, cleanRel);
      if (!isInsideDir(PUBLIC_DIR, target)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }
      serveStaticFile(res, target);
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Not Found' });
  } catch (err) {
    sendJson(res, 500, { ok: false, error: String(err?.message || err) });
  }
});

server.listen(listenPort, '127.0.0.1', () => {
  const addr = server.address();
  const actualPort = addr && typeof addr === 'object' ? addr.port : listenPort;
  console.log(`[character-prompt-studio/prompt_pane] listening on http://127.0.0.1:${actualPort} (pid=${process.pid})`);
});

// Auto-exit on plugin version upgrade so Antigravity restart_policy reloads cleanly
const watchTimer = setInterval(() => {
  const cur = readPluginVersion();
  if (cur && cur !== bootVersion) {
    server.close(() => process.exit(1));
  }
}, 4000);
watchTimer.unref?.();

process.once('SIGINT', () => server.close(() => process.exit(0)));
process.once('SIGTERM', () => server.close(() => process.exit(0)));
