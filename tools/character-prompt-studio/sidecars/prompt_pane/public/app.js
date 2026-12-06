(function () {
  const { escapeHtml, renderSvgGuide, renderVisualThumb, renderVisualLarge, normalizeTag, parsePromptTokens } = window.CPS_UTILS;
  const { buildTaxonomyIndex } = window.CPS_TAXONOMY;

  const CURATED = [].concat(...(window.PROMPT_CURATED_PARTS || []));
  const VISUAL_MAP = window.PROMPT_VISUAL_MAP || {};
  for (const item of CURATED) {
    item.visual = VISUAL_MAP[item.id] || null;
  }
  const BASE_STYLES = [].concat(...(window.PROMPT_STYLE_PRESETS_PARTS || []));
  const CHAR_TEMPLATES = [].concat(...(window.PROMPT_CHAR_TEMPLATES_PARTS || []));
  const FULL_DICT = Array.isArray(window.PROMPT_FULL_DICT) ? window.PROMPT_FULL_DICT : [];
  const PALETTE = window.BLACK_TIDE_PALETTE || { colors: [], semantic: [], shifts: [] };
  const TAXONOMY = buildTaxonomyIndex(CURATED);

  const curatedById = new Map();
  const curatedByEn = new Map();
  const curatedSearch = [];
  const charById = new Map();
  const charSearchIndex = [];
  for (const ch of CHAR_TEMPLATES) {
    charById.set(ch.id, ch);
    const bd = ch.breakdown || {};
    const hay = `${ch.name} ${ch.enName} ${ch.work} ${ch.category} ${ch.subGroup} ${(ch.aliases || []).join(' ')} ${(ch.tags || []).join(' ')} ${bd.hair || ''} ${bd.eyes || ''} ${bd.outfit || ''} ${bd.accessories || ''} ${bd.vibe || ''} ${ch.englishTags || ''}`.toLowerCase();
    charSearchIndex.push({ ch, hay });
  }
  for (const item of CURATED) {
    curatedById.set(item.id, item);
    for (const part of item.en.split(',')) {
      const k = normalizeTag(part);
      if (k && !curatedByEn.has(k)) curatedByEn.set(k, item);
    }
    const hay = `${item.zh} ${item.en} ${(item.aliases || []).join(' ')} ${item.subcat || ''} ${item.summary || ''}`.toLowerCase();
    curatedSearch.push({ item, hay });
  }

  const fullByEn = new Map();
  for (let i = 0; i < FULL_DICT.length; i++) {
    const row = FULL_DICT[i];
    const k = normalizeTag(row[0]);
    if (k && !fullByEn.has(k)) fullByEn.set(k, row);
  }

  const state = {
    tab: 'dict',
    navPath: [], // array of taxonomy node ids drilled into
    query: '',
    includeFull: true,
    pageLimit: 60,
    outfitFilter: 'all',
    outfitSub: 'all',
    outfitLeaf: 'all',
    outfitLimit: 60,
    styleFamily: '全部',
    styleQuery: '',
    expandedStyleId: null,
    charCat: '全部',
    charSub: 'all',
    charQuery: '',
    charLimit: 40,
    expandedCharId: null,
    activeCharId: null,
    outputMode: 'gemini',
    composerOpen: false,
    pos: [],
    neg: [],
    activeStyleId: null,
    detailItem: null,
    prefs: {
      favorites: [],
      customStyles: [],
      customImages: {},
      history: [],
      apiConfig: { hasKey: false, model: 'gemini-2.5-flash' },
    },
    reverseJob: null,
    reversePollTimer: null,
    parsedTokens: [],
  };

  const $ = (id) => document.getElementById(id);
  const token = () => window.__CPS_TOKEN__ || '';

  async function apiFetch(url, options = {}) {
    const headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {});
    if (token()) headers['X-Sidecar-Token'] = token();
    const res = await fetch(url, Object.assign({}, options, { headers }));
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  async function copyText(text, okMsg) {
    if (!text) { showToast('当前内容为空'); return false; }
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg || '已复制到剪贴板');
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(okMsg || '已复制到剪贴板');
      return true;
    }
  }

  async function sendToAntigravityChat(message) {
    if (!message) { showToast('请先拼装或选择提示词'); return; }
    try {
      if (window.sidecar && window.sidecar.agent && typeof window.sidecar.agent.sendMessage === 'function') {
        await window.sidecar.agent.sendMessage(message, window.__CPS_CONV_ID__ || undefined);
        showToast('已直接发送到左侧 Antigravity 对话框');
        return;
      }
    } catch {}
    await copyText(message, '已复制指令，请粘贴到左侧聊天框回车即可');
  }

  function getAllStyles() {
    return [...(state.prefs.customStyles || []), ...BASE_STYLES];
  }

  function getItemImageUrl(item) {
    if (item && state.prefs.customImages && state.prefs.customImages[item.id]) {
      return state.prefs.customImages[item.id];
    }
    if (item && item.outfitImg) return `/assets/outfits/${item.outfitImg}`;
    if (item && item.visual && item.visual.img) return `/assets/${item.visual.img}`;
    return '';
  }

  function isSelected(en, isNeg) {
    const arr = isNeg ? state.neg : state.pos;
    const norm = normalizeTag(en);
    return arr.some((x) => normalizeTag(x.en) === norm);
  }

  function addTermToComposer(item, forceNeg) {
    const asNeg = typeof forceNeg === 'boolean' ? forceNeg : Boolean(item.negative);
    const list = asNeg ? state.neg : state.pos;
    const norm = normalizeTag(item.en);
    const idx = list.findIndex((x) => normalizeTag(x.en) === norm);
    if (idx >= 0) {
      list.splice(idx, 1);
      showToast(`已移出：${item.zh || item.en}`);
    } else {
      list.push({
        id: item.id || `dyn_${norm}`,
        en: item.en,
        zh: item.zh || item.en,
        geminiZh: item.geminiZh || item.zh || item.en,
        cat: item.cat || 'other',
        weight: 0,
      });
      showToast(`已加入${asNeg ? '负向避坑' : '拼装台'}：${item.zh || item.en}`);
    }
    renderComposer();
    if (state.tab === 'dict') renderDict();
    if (state.tab === 'outfits') renderOutfits();
  }

  function formatWeightedTag(en, weight, mode) {
    if (!weight) return en;
    if (mode === 'nai') {
      const n = Math.min(4, Math.abs(weight));
      return weight > 0 ? '{'.repeat(n) + en + '}'.repeat(n) : '['.repeat(n) + en + ']'.repeat(n);
    }
    const factor = (1 + weight * 0.1).toFixed(1);
    return `(${en}:${factor})`;
  }

  function buildFinalOutput() {
    const style = getAllStyles().find((s) => s.id === state.activeStyleId) || null;
    if (state.outputMode === 'gemini') {
      const slotOrder = ['composition', 'body_race', 'hair', 'face_expr', 'outfit_set', 'outfit_part', 'accessory', 'material', 'action', 'lighting', 'style_tag', 'other'];
      const sorted = [...state.pos].sort((a, b) => {
        const ia = slotOrder.indexOf(a.cat); const ib = slotOrder.indexOf(b.cat);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      });
      const charDesc = sorted.map((x) => x.geminiZh || x.zh).join('，');
      let posText = '';
      if (style && style.geminiTemplate) {
        posText = style.geminiTemplate.replace('{{人物描述}}', charDesc || '一位奇幻风格的原创角色');
      } else if (charDesc) {
        posText = `请生成一幅高质量人物插画：${charDesc}。`;
      }
      const negParts = [...state.neg.map((x) => x.geminiZh || x.zh)];
      if (style && style.negativePrompt && negParts.length === 0) {
        negParts.push('避免出现文字水印、手部畸形或杂乱背景');
      }
      const negLine = negParts.length ? `\n【避坑要求】：${negParts.join('；')}。` : '';
      return (posText + negLine).trim();
    }

    const mode = state.outputMode;
    const posTags = [];
    if (style && style.englishPrompt) posTags.push(style.englishPrompt);
    for (const item of state.pos) posTags.push(formatWeightedTag(item.en, item.weight, mode));
    const negTags = [];
    if (style && style.negativePrompt) negTags.push(style.negativePrompt);
    for (const item of state.neg) negTags.push(formatWeightedTag(item.en, item.weight, mode));
    const posStr = posTags.join(', ');
    const negStr = negTags.join(', ');
    return negStr ? `${posStr}\n\nNegative / UC:\n${negStr}` : posStr;
  }

  function buildNegOnlyOutput() {
    const style = getAllStyles().find((s) => s.id === state.activeStyleId) || null;
    if (state.outputMode === 'gemini') return state.neg.map((x) => x.geminiZh || x.zh).join('；');
    const parts = [];
    if (style && style.negativePrompt) parts.push(style.negativePrompt);
    for (const x of state.neg) parts.push(formatWeightedTag(x.en, x.weight, state.outputMode));
    return parts.join(', ');
  }

  function getCurrentNavNodes() {
    let nodes = TAXONOMY.roots;
    const trail = [];
    for (const id of state.navPath) {
      const found = (nodes || []).find((n) => n.id === id);
      if (!found) break;
      trail.push(found);
      nodes = found.children || null;
    }
    return { trail, current: trail.length ? trail[trail.length - 1] : null, children: nodes };
  }

  function makeFullDictItem(row, idx) {
    return {
      id: `full_${idx}`,
      en: row[0],
      zh: row[1] || row[0],
      aliases: row[2] ? row[2].split('|') : [],
      cat: row[5] === 1 ? 'style_tag' : 'other',
      subcat: row[5] === 1 ? '元标签' : '通用词典',
      summary: row[3] || '来自开源 Danbooru 中文词典的画面元素标签。',
      usage: `Danbooru 社区使用频次约 ${Number(row[4] || 0).toLocaleString()} 次，适合精准补充画面细节。`,
      pitfall: '来自 3.1 万全量兜底词典；如为冷门低频词，建议在 Gemini 中文模式直接用人话描述。',
      geminiZh: row[1] || row[0],
      count: row[4] || 0,
      isFull: true,
    };
  }

  function querySearchItems(q) {
    const results = [];
    for (const entry of curatedSearch) {
      if (entry.hay.includes(q)) results.push(entry.item);
    }
    if (state.includeFull) {
      const seenEn = new Set(results.map((r) => normalizeTag(r.en)));
      for (let i = 0; i < FULL_DICT.length; i++) {
        const row = FULL_DICT[i];
        if (seenEn.has(normalizeTag(row[0]))) continue;
        const hit =
          row[0].toLowerCase().includes(q) ||
          (row[1] && row[1].toLowerCase().includes(q)) ||
          (row[2] && row[2].toLowerCase().includes(q)) ||
          (row[3] && row[3].toLowerCase().includes(q));
        if (!hit) continue;
        results.push(makeFullDictItem(row, i));
        if (results.length >= state.pageLimit + 180) break;
      }
    }
    return results;
  }

  function renderBreadcrumb(trail) {
    const bc = $('dictBreadcrumb');
    if (!trail.length) {
      bc.hidden = true;
      bc.innerHTML = '';
      return;
    }
    bc.hidden = false;
    const parts = [
      `<button class="cps-bc-back" data-bc-back="1">← 返回</button>`,
      `<button class="cps-bc-crumb" data-bc-depth="0">全部目录</button>`,
    ];
    trail.forEach((node, idx) => {
      const isLast = idx === trail.length - 1;
      parts.push('<span class="cps-bc-sep">/</span>');
      if (isLast) {
        parts.push(`<span class="cps-bc-crumb current">${escapeHtml(node.title)}</span>`);
      } else {
        parts.push(`<button class="cps-bc-crumb" data-bc-depth="${idx + 1}">${escapeHtml(node.title)}</button>`);
      }
    });
    bc.innerHTML = parts.join('');
  }

  function renderTermRows(items, showPath) {
    const listEl = $('dictList');
    if (!items.length) {
      listEl.innerHTML = '<div class="cps-muted" style="padding:18px;text-align:center;">没有匹配的词条</div>';
      listEl._visibleItems = [];
      return;
    }
    listEl.innerHTML = items.map((it, idx) => {
      const imgUrl = getItemImageUrl(it);
      const sel = isSelected(it.en, Boolean(it.negative));
      const swatchHtml = it.swatch && typeof it.swatch === 'string' ? `<span class="cps-swatch-mini" style="background:${escapeHtml(it.swatch)}"></span>` : '';
      const thumbHtml = imgUrl
        ? `<img class="cps-term-thumb" src="${escapeHtml(imgUrl)}" alt="" loading="lazy" />`
        : (!it.isFull ? `<div class="cps-term-svg-thumb">${renderVisualThumb(it, it.visual)}</div>` : '');
      const pathText = showPath ? (it.isFull ? '3.1万全量词典' : (TAXONOMY.itemPathMap.get(it.id) || it.subcat || '')) : '';
      const pathHtml = pathText ? `<div class="cps-term-path">${escapeHtml(pathText)}</div>` : '';
      return `
        <article class="cps-term-row ${sel ? 'selected' : ''}" data-idx="${idx}">
          ${thumbHtml}
          <div class="cps-term-row-body">
            <div class="cps-term-row-head">
              <span class="cps-term-zh">${swatchHtml}${escapeHtml(it.zh)}</span>
              <span class="cps-term-en">${escapeHtml(it.en)}</span>
            </div>
            <div class="cps-term-desc">${escapeHtml(it.summary)}</div>
            ${pathHtml}
          </div>
          <div class="cps-term-row-actions">
            <button class="cps-btn cps-btn-xs" data-copy-idx="${idx}" title="一键复制该词条">复制</button>
            <button class="cps-btn cps-btn-xs ${sel ? 'cps-btn-primary' : ''}" data-add-idx="${idx}">${sel ? '✓' : (it.negative ? '+避坑' : '+')}</button>
          </div>
        </article>`;
    }).join('');
    listEl._visibleItems = items;
  }

  function renderDict() {
    const q = state.query.trim().toLowerCase();
    const navEl = $('dictNavList');
    const listEl = $('dictList');

    // Mode 1: Active search query -> show clean search results directly
    if (q) {
      $('dictBreadcrumb').hidden = true;
      navEl.innerHTML = '';
      const all = querySearchItems(q);
      const visible = all.slice(0, state.pageLimit);
      $('dictMeta').textContent = `搜索「${state.query.trim()}」找到 ${visible.length} / ${all.length}${all.length >= state.pageLimit + 180 ? '+' : ''} 条（点行看详解，点 + 加入拼装）`;
      renderTermRows(visible, true);
      $('loadMoreWrap').hidden = all.length <= state.pageLimit;
      return;
    }

    // Mode 2: Multi-level directory drill-down
    const { trail, current, children } = getCurrentNavNodes();
    renderBreadcrumb(trail);

    if (current && current.isFullDictEntry) {
      navEl.innerHTML = '';
      const slice = FULL_DICT.slice(0, state.pageLimit).map((row, idx) => makeFullDictItem(row, idx));
      $('dictMeta').textContent = `3.1 万开源词典 · 按社区热度显示前 ${slice.length} 条（建议直接在顶部搜索框输入中文搜）`;
      renderTermRows(slice, false);
      $('loadMoreWrap').hidden = FULL_DICT.length <= state.pageLimit;
      return;
    }

    if (Array.isArray(children) && children.length > 0) {
      $('dictMeta').textContent = current
        ? `请选择「${current.title}」下的细分类别（共 ${current.count} 词）：`
        : `按部位与维度逐级查词（共 ${CURATED.length} 条精编详解 + ${FULL_DICT.length.toLocaleString()} 条全量兜底）：`;
      navEl.innerHTML = children.map((node) => {
        const countLabel = node.isFullDictEntry ? `${FULL_DICT.length.toLocaleString()}` : `${node.count} 词`;
        const iconHtml = node.icon ? `<span class="cps-nav-icon">${node.icon}</span>` : '';
        const descHtml = node.desc ? `<div class="cps-nav-desc">${escapeHtml(node.desc)}</div>` : '';
        return `
          <button class="cps-nav-row" data-nav-id="${escapeHtml(node.id)}">
            <div class="cps-nav-left">
              ${iconHtml}
              <div style="min-width:0;">
                <div class="cps-nav-title">${escapeHtml(node.title)}</div>
                ${descHtml}
              </div>
            </div>
            <div class="cps-nav-right">
              <span class="cps-nav-count">${countLabel}</span>
              <span class="cps-nav-arrow">›</span>
            </div>
          </button>`;
      }).join('');
      listEl.innerHTML = '';
      listEl._visibleItems = [];
      $('loadMoreWrap').hidden = true;
      return;
    }

    // Leaf category: show clean compact list of this small category's items
    navEl.innerHTML = '';
    const leafItems = (current && current.items) ? current.items : [];
    $('dictMeta').textContent = `${current ? current.title : ''} · 共 ${leafItems.length} 条（点任意词看人话详解，点 + 加入拼装）`;
    renderTermRows(leafItems, false);
    $('loadMoreWrap').hidden = true;
  }

  const OUTFIT_SUB_GROUPS = {
    hair: [
      { id: 'hair_f_short', label: '女·短发波波' },
      { id: 'hair_f_long', label: '女·长发直发' },
      { id: 'hair_f_ponytail', label: '女·马尾双马尾' },
      { id: 'hair_f_braid_bun', label: '女·编发盘发' },
      { id: 'hair_f_curls', label: '女·波浪卷发' },
      { id: 'hair_m_short', label: '男·短发狼尾' },
      { id: 'hair_m_long', label: '男·长发束发' },
      { id: 'hair_bangs', label: '刘海鬓发' },
    ],
    outfit_set: [
      { id: 'out_g_campus', label: '少女·校园' },
      { id: 'out_g_casual', label: '少女·连衣裙' },
      { id: 'out_g_subculture', label: '少女·洛丽塔亚文化' },
      { id: 'out_g_idol_fantasy', label: '少女·偶像幻想' },
      { id: 'out_g_season_home', label: '少女·泳装居家' },
      { id: 'out_s_fantasy', label: '欧式哥特' },
      { id: 'out_s_adventure', label: '冒险披风' },
      { id: 'out_s_tavern', label: '餐馆职业' },
      { id: 'out_s_east_modern', label: '东方与现代' },
    ],
    outfit_part: [
      { id: 'out_c_ruff', label: '复古翻领' },
      { id: 'out_c_neck', label: '立领露肩兜帽' },
      { id: 'out_sleeve', label: '袖型结构' },
      { id: 'out_skirt', label: '裙型与裤装' },
      { id: 'out_deco', label: '披肩与细节' },
    ],
    accessory: [
      { id: 'acc_shoes', label: '鞋履过膝袜' },
      { id: 'acc_hats', label: '帽子发饰' },
      { id: 'acc_hands', label: '手套护臂腕饰' },
      { id: 'acc_neck_face', label: '颈饰耳饰眼镜' },
      { id: 'acc_props', label: '随身道具' },
    ],
  };

  function countNodeImages(node) {
    if (!node || !Array.isArray(node.items)) return 0;
    let n = 0;
    for (const it of node.items) {
      if (getItemImageUrl(it)) n++;
    }
    return n;
  }

  function renderOutfitSubPills() {
    const subEl = $('outfitSubPills');
    const leafEl = $('outfitLeafPills');
    if (!subEl || !leafEl) return;
    const groups = OUTFIT_SUB_GROUPS[state.outfitFilter];
    if (!groups || !TAXONOMY.nodeById) {
      subEl.hidden = true;
      subEl.innerHTML = '';
      leafEl.hidden = true;
      leafEl.innerHTML = '';
      return;
    }
    subEl.hidden = false;
    const subBtns = [`<button class="cps-pill ${state.outfitSub === 'all' ? 'active' : ''}" data-os="all">全部细分</button>`];
    for (const g of groups) {
      const node = TAXONOMY.nodeById.get(g.id);
      const cnt = countNodeImages(node);
      if (!cnt) continue;
      const cls = state.outfitSub === g.id ? 'cps-pill active' : 'cps-pill';
      subBtns.push(`<button class="${cls}" data-os="${escapeHtml(g.id)}">${escapeHtml(g.label)} (${cnt})</button>`);
    }
    subEl.innerHTML = subBtns.join('');

    if (state.outfitSub === 'all') {
      leafEl.hidden = true;
      leafEl.innerHTML = '';
      return;
    }
    const subNode = TAXONOMY.nodeById.get(state.outfitSub);
    const leaves = (subNode && Array.isArray(subNode.children)) ? subNode.children : [];
    if (!leaves.length) {
      leafEl.hidden = true;
      leafEl.innerHTML = '';
      return;
    }
    leafEl.hidden = false;
    const leafBtns = [`<button class="cps-pill ${state.outfitLeaf === 'all' ? 'active' : ''}" data-ol="all">全部小类</button>`];
    for (const lf of leaves) {
      const cnt = countNodeImages(lf);
      if (!cnt) continue;
      const cls = state.outfitLeaf === lf.id ? 'cps-pill active' : 'cps-pill';
      leafBtns.push(`<button class="${cls}" data-ol="${escapeHtml(lf.id)}">${escapeHtml(lf.title)} (${cnt})</button>`);
    }
    leafEl.innerHTML = leafBtns.join('');
  }

  function renderOutfits() {
    renderOutfitSubPills();
    const customMap = state.prefs.customImages || {};
    let source = CURATED;
    if (state.outfitFilter !== 'all' && state.outfitFilter !== 'custom' && TAXONOMY.nodeById) {
      if (state.outfitLeaf !== 'all' && TAXONOMY.nodeById.has(state.outfitLeaf)) {
        source = TAXONOMY.nodeById.get(state.outfitLeaf).items || [];
      } else if (state.outfitSub !== 'all' && TAXONOMY.nodeById.has(state.outfitSub)) {
        source = TAXONOMY.nodeById.get(state.outfitSub).items || [];
      }
    }
    const list = source.filter((it) => {
      const hasImg = Boolean(getItemImageUrl(it));
      if (!hasImg) return false;
      if (state.outfitFilter === 'all') return true;
      if (state.outfitFilter === 'custom') return Boolean(customMap[it.id]);
      if (state.outfitSub !== 'all' || state.outfitLeaf !== 'all') return true;
      return it.cat === state.outfitFilter;
    });
    const grid = $('outfitGrid');
    const metaEl = $('outfitMeta');
    const visible = list.slice(0, state.outfitLimit);
    if (metaEl) metaEl.textContent = `当前显示 ${visible.length} / ${list.length} 张高清实图参考（点卡片看详解，点 + 直接加入拼装）`;
    if (list.length === 0) {
      grid.innerHTML = '<div class="cps-muted" style="padding:18px;text-align:center;">该分类下暂无参考图，点任意词条详情里的「本地贴参考图」即可添加！</div>';
      if ($('outfitLoadMoreWrap')) $('outfitLoadMoreWrap').hidden = true;
      return;
    }
    grid.innerHTML = visible.map((it) => {
      const url = getItemImageUrl(it);
      const sel = isSelected(it.en, false);
      const pathStr = TAXONOMY.itemPathMap.get(it.id) || '';
      const badgeText = pathStr ? pathStr.split(' › ').pop() : it.subcat;
      return `
        <article class="cps-outfit-card" data-oid="${escapeHtml(it.id)}">
          <div class="cps-outfit-img-wrap">
            <img src="${escapeHtml(url)}" alt="${escapeHtml(it.zh)}" loading="lazy" />
          </div>
          <div class="cps-outfit-info">
            <div class="cps-term-zh">${escapeHtml(it.zh)}</div>
            <div class="cps-term-en">${escapeHtml(it.en)}</div>
            <div class="cps-term-desc">${escapeHtml(it.summary)}</div>
            <div class="cps-term-foot">
              <span class="cps-tag-mini">${escapeHtml(badgeText)}</span>
              <div class="cps-btn-row">
                <button class="cps-btn cps-btn-xs" data-outfit-copy="${escapeHtml(it.id)}">复制</button>
                <button class="cps-btn cps-btn-xs ${sel ? 'cps-btn-primary' : ''}" data-outfit-add="${escapeHtml(it.id)}">${sel ? '✓ 已选' : '+ 加入'}</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
    if ($('outfitLoadMoreWrap')) $('outfitLoadMoreWrap').hidden = list.length <= state.outfitLimit;
  }

  function renderStyleFamilyPills() {
    const all = getAllStyles();
    const families = ['全部', '黑潮餐馆专属', ...Array.from(new Set(all.map((s) => s.family).filter((f) => f !== '黑潮餐馆专属')))];
    $('styleFamilyPills').innerHTML = families.map((f) => {
      const cls = f === state.styleFamily ? 'cps-pill active' : 'cps-pill';
      return `<button class="${cls}" data-sf="${escapeHtml(f)}">${escapeHtml(f)}</button>`;
    }).join('');
    $('styleCountBadge').textContent = String(all.length);
  }

  function getStylePreviewUrl(s) {
    if (!s) return '';
    if (s.previewImg) return s.previewImg;
    if (s.id && !String(s.id).startsWith('custom_')) return `/assets/styles/${s.id}.webp`;
    return '';
  }

  function renderStyles() {
    const all = getAllStyles();
    const q = state.styleQuery.trim().toLowerCase();
    const filtered = all.filter((s) => {
      if (state.styleFamily !== '全部' && s.family !== state.styleFamily) return false;
      if (!q) return true;
      const hay = `${s.name} ${s.enName} ${s.family} ${(s.tags || []).join(' ')} ${s.desc} ${s.bestFor}`.toLowerCase();
      return hay.includes(q);
    });
    $('styleMeta').textContent = `共 ${filtered.length} 套风格（全配示例图 · 点击卡片展开大图与中英完整模板，支持一键套用到拼装台）`;
    $('styleList').innerHTML = filtered.map((s) => {
      const expanded = state.expandedStyleId === s.id;
      const isActive = state.activeStyleId === s.id;
      const previewUrl = getStylePreviewUrl(s);
      const bar = (s.paletteHexes || []).map((h) => `<span style="background:${escapeHtml(h)}"></span>`).join('');
      const tags = (s.tags || []).map((t) => `<span class="cps-tag-mini">${escapeHtml(t)}</span>`).join('');
      const detailHtml = expanded ? `
        <div class="cps-style-detail">
          ${previewUrl ? `<div class="cps-style-preview-wrap"><img class="cps-style-preview-lg" src="${escapeHtml(previewUrl)}" alt="${escapeHtml(s.name)} 示例" loading="lazy" /></div>` : ''}
          <div class="cps-det-block"><h4>核心特征</h4>${(s.features || []).map((f) => `• ${escapeHtml(f)}`).join('<br/>')}</div>
          <div class="cps-det-block" style="margin-top:6px;"><h4>适合角色</h4>${escapeHtml(s.bestFor || '')}</div>
          <div class="cps-det-block warn" style="margin-top:6px;"><h4>避坑提示</h4>${escapeHtml(s.pitfall || '')}</div>
          <div class="cps-field-label">Gemini 中文模板</div>
          <textarea class="cps-textarea" rows="3" readonly>${escapeHtml(s.geminiTemplate || '')}</textarea>
          <div class="cps-field-label">英文 Tag 风格串</div>
          <textarea class="cps-textarea" rows="2" readonly>${escapeHtml(s.englishPrompt || '')}</textarea>
          <div class="cps-btn-row" style="margin-top:6px;">
            <button class="cps-btn cps-btn-sm cps-btn-primary" data-style-apply="${escapeHtml(s.id)}">${isActive ? '✓ 当前已套用' : '套用到当前人物'}</button>
            <button class="cps-btn cps-btn-sm" data-style-copy-zh="${escapeHtml(s.id)}">复制中文模板</button>
            <button class="cps-btn cps-btn-sm" data-style-copy-en="${escapeHtml(s.id)}">复制英文风格</button>
          </div>
        </div>` : '';
      return `
        <article class="cps-style-card ${isActive ? 'active-style' : ''}" data-sid="${escapeHtml(s.id)}">
          <div class="cps-style-top">
            ${previewUrl ? `<img class="cps-style-thumb" src="${escapeHtml(previewUrl)}" alt="${escapeHtml(s.name)}" loading="lazy" />` : ''}
            <div class="cps-style-main">
              <div class="cps-style-head">
                <div style="min-width:0;">
                  <div class="cps-style-title">${escapeHtml(s.name)} ${isActive ? '<span class="cps-tag-mini curated">已套用</span>' : ''}</div>
                  <div class="cps-style-en">${escapeHtml(s.enName)} · ${escapeHtml(s.family)} · ${escapeHtml(s.sourceHint || '')}</div>
                </div>
                <div class="cps-btn-row" style="flex:0 0 auto;">
                  <button class="cps-btn cps-btn-xs" data-style-quick-copy="${escapeHtml(s.id)}">一键复制</button>
                  <button class="cps-btn cps-btn-xs ${isActive ? 'cps-btn-primary' : ''}" data-style-apply="${escapeHtml(s.id)}">${isActive ? '已套用' : '套用'}</button>
                </div>
              </div>
              <div class="cps-style-bar">${bar}</div>
              <div class="cps-term-desc" style="-webkit-line-clamp:2;">${escapeHtml(s.desc)}</div>
            </div>
          </div>
          <div class="cps-style-tags">${tags}</div>
          ${detailHtml}
        </article>`;
    }).join('');
  }

  const CHAR_CAT_ORDER = ['轻改奇幻', 'Galgame女主', '热门新番', '经典与战斗', '人气二游', 'V家与东方'];

  function renderCharCatPills() {
    const counts = new Map();
    for (const ch of CHAR_TEMPLATES) counts.set(ch.category, (counts.get(ch.category) || 0) + 1);
    const cats = ['全部', ...CHAR_CAT_ORDER.filter((c) => counts.has(c)), ...Array.from(counts.keys()).filter((c) => !CHAR_CAT_ORDER.includes(c))];
    if ($('charCatPills')) {
      $('charCatPills').innerHTML = cats.map((c) => {
        const cnt = c === '全部' ? CHAR_TEMPLATES.length : (counts.get(c) || 0);
        const cls = c === state.charCat ? 'cps-pill active' : 'cps-pill';
        return `<button class="${cls}" data-cc="${escapeHtml(c)}">${escapeHtml(c)} (${cnt})</button>`;
      }).join('');
    }
    if ($('charCountBadge')) $('charCountBadge').textContent = String(CHAR_TEMPLATES.length);
  }

  function renderCharSubPills() {
    const wrap = $('charSubPills');
    if (!wrap) return;
    if (state.charCat === '全部' || state.charQuery.trim()) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    const subCounts = new Map();
    let catTotal = 0;
    for (const ch of CHAR_TEMPLATES) {
      if (ch.category !== state.charCat) continue;
      catTotal++;
      subCounts.set(ch.subGroup, (subCounts.get(ch.subGroup) || 0) + 1);
    }
    const subs = Array.from(subCounts.entries());
    if (subs.length <= 1) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    wrap.innerHTML = [
      `<button class="cps-pill ${state.charSub === 'all' ? 'active' : ''}" data-cs="all">全部 (${catTotal})</button>`,
      ...subs.map(([sg, cnt]) => `<button class="cps-pill ${state.charSub === sg ? 'active' : ''}" data-cs="${escapeHtml(sg)}">${escapeHtml(sg)} (${cnt})</button>`),
    ].join('');
  }

  function importCharToComposer(ch, pureAppearance) {
    if (!ch) return;
    state.pos = state.pos.filter((x) => !x.isCharTemplate);
    state.neg = state.neg.filter((x) => !x.isCharTemplateNeg);
    state.pos.unshift({
      id: `char_${ch.id}`,
      en: pureAppearance ? ch.pureAppearanceTags : ch.englishTags,
      zh: `${pureAppearance ? '纯外貌' : '角色'}：${ch.name}`,
      geminiZh: ch.geminiZh,
      cat: 'body_race',
      weight: 0,
      isCharTemplate: true,
    });
    if (ch.negativeTags) {
      state.neg.push({
        id: `char_neg_${ch.id}`,
        en: ch.negativeTags,
        zh: `防崩：${ch.name}`,
        geminiZh: `避免出现${ch.name}绘制偏差（${ch.negativeTags}）`,
        cat: 'negative',
        weight: 0,
        isCharTemplateNeg: true,
      });
    }
    state.activeCharId = ch.id;
    renderComposer();
    renderChars();
    showToast(`已导入「${ch.name}」${pureAppearance ? '纯外貌' : ''}到拼装台（可叠加任意画风与词条）`);
  }

  function renderChars() {
    renderCharSubPills();
    const q = state.charQuery.trim().toLowerCase();
    const filtered = [];
    for (const entry of charSearchIndex) {
      const ch = entry.ch;
      if (state.charCat !== '全部' && ch.category !== state.charCat) continue;
      if (!q && state.charCat !== '全部' && state.charSub !== 'all' && ch.subGroup !== state.charSub) continue;
      if (q && !entry.hay.includes(q)) continue;
      filtered.push(ch);
    }
    const visible = filtered.slice(0, state.charLimit);
    $('charMeta').textContent = `共 ${filtered.length} 位角色模板（点击卡片展开完整拆解与去角色名纯外貌 Tag）`;
    $('charList').innerHTML = visible.length === 0
      ? '<div class="cps-muted" style="padding:16px 4px;">没有搜到匹配的角色，换个作品名、别名或发色特征试试~</div>'
      : visible.map((ch) => {
          const expanded = state.expandedCharId === ch.id;
          const isActive = state.activeCharId === ch.id;
          const bar = (ch.paletteHexes || []).map((h) => `<span style="background:${escapeHtml(h)}"></span>`).join('');
          const tags = (ch.tags || []).map((t) => `<span class="cps-tag-mini">${escapeHtml(t)}</span>`).join('');
          const bd = ch.breakdown || {};
          const hexChips = (ch.paletteHexes || []).map((h) => `<span class="cps-sem-chip" data-char-hex="${escapeHtml(h)}"><span class="cps-swatch-mini" style="background:${escapeHtml(h)};margin:0;"></span><code>${escapeHtml(h)}</code></span>`).join('');
          const detailHtml = expanded ? `
            <div class="cps-style-detail">
              <div class="cps-breakdown">
                <div class="cps-bd-item"><b>发色发型：</b>${escapeHtml(bd.hair || '')}</div>
                <div class="cps-bd-item"><b>瞳色神态：</b>${escapeHtml(bd.eyes || '')}</div>
                <div class="cps-bd-item"><b>招牌服装：</b>${escapeHtml(bd.outfit || '')}</div>
                <div class="cps-bd-item"><b>配饰道具：</b>${escapeHtml(bd.accessories || '')}</div>
                <div class="cps-bd-item"><b>气质风格：</b>${escapeHtml(bd.vibe || '')}</div>
              </div>
              ${hexChips ? `<div class="cps-field-label">角色代表色（点击复制 HEX）</div><div class="cps-char-palette-chips">${hexChips}</div>` : ''}
              <div class="cps-field-label">Gemini 中文描述（不含画风，适合套用 52 套风格）</div>
              <textarea class="cps-textarea" rows="3" readonly>${escapeHtml(ch.geminiZh || '')}</textarea>
              <div class="cps-field-label">英文 Tag（含角色名）</div>
              <textarea class="cps-textarea" rows="2" readonly>${escapeHtml(ch.englishTags || '')}</textarea>
              <div class="cps-field-label">纯外貌 Tag（去角色名，适合二创/原创参考）</div>
              <textarea class="cps-textarea" rows="2" readonly>${escapeHtml(ch.pureAppearanceTags || '')}</textarea>
              <div class="cps-field-label">专属避坑负向词</div>
              <textarea class="cps-textarea" rows="2" readonly>${escapeHtml(ch.negativeTags || '')}</textarea>
              <div class="cps-btn-row" style="margin-top:8px;">
                <button class="cps-btn cps-btn-sm cps-btn-primary" data-char-import="${escapeHtml(ch.id)}">${isActive ? '✓ 重新导入拼装台' : '导入拼装台'}</button>
                <button class="cps-btn cps-btn-sm" data-char-import-pure="${escapeHtml(ch.id)}">导入纯外貌</button>
                <button class="cps-btn cps-btn-sm" data-char-copy-zh="${escapeHtml(ch.id)}">复制中文</button>
                <button class="cps-btn cps-btn-sm" data-char-copy-en="${escapeHtml(ch.id)}">复制英文Tag</button>
                <button class="cps-btn cps-btn-sm" data-char-copy-pure="${escapeHtml(ch.id)}">复制纯外貌</button>
                <button class="cps-btn cps-btn-sm" data-char-copy-neg="${escapeHtml(ch.id)}">复制负向</button>
              </div>
            </div>` : '';
          return `
            <article class="cps-style-card ${isActive ? 'active-char' : ''}" data-cid="${escapeHtml(ch.id)}">
              <div class="cps-style-head">
                <div style="min-width:0;">
                  <div class="cps-style-title">${escapeHtml(ch.name)}<span class="cps-char-work">${escapeHtml(ch.work)}</span>${isActive ? ' <span class="cps-tag-mini curated">已导入</span>' : ''}</div>
                  <div class="cps-style-en">${escapeHtml(ch.enName)} · ${escapeHtml(ch.category)} › ${escapeHtml(ch.subGroup)}</div>
                </div>
                <div class="cps-btn-row" style="flex:0 0 auto;">
                  <button class="cps-btn cps-btn-xs" data-char-quick-copy="${escapeHtml(ch.id)}">一键复制</button>
                  <button class="cps-btn cps-btn-xs ${isActive ? 'cps-btn-primary' : ''}" data-char-import="${escapeHtml(ch.id)}">${isActive ? '已导入' : '导入拼装台'}</button>
                </div>
              </div>
              <div class="cps-style-bar">${bar}</div>
              <div class="cps-term-desc" style="-webkit-line-clamp:2;">${escapeHtml(ch.geminiZh)}</div>
              <div class="cps-style-tags">${tags}</div>
              ${detailHtml}
            </article>`;
        }).join('');
    if ($('charLoadMoreWrap')) $('charLoadMoreWrap').hidden = filtered.length <= state.charLimit;
  }

  function openDetail(item) {
    state.detailItem = item;
    $('detZh').textContent = item.zh || item.en;
    $('detEn').textContent = item.en;
    const imgUrl = getItemImageUrl(item);
    const svgHtml = !imgUrl ? (!item.isFull ? renderVisualLarge(item, item.visual) : (item.svgKind ? renderSvgGuide(item.svgKind) : '')) : '';
    const aliasesText = (item.aliases || []).filter(Boolean).join('、');
    const blocks = [];
    if (imgUrl) blocks.push(`<div class="cps-det-visual"><img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.zh)}" /></div>`);
    else if (svgHtml) blocks.push(`<div class="cps-det-svg">${svgHtml}</div>`);
    const hexList = [];
    if (item.swatch && typeof item.swatch === 'string') hexList.push(item.swatch);
    if (item.visual && Array.isArray(item.visual.colors)) {
      for (const h of item.visual.colors) { if (typeof h === 'string' && !hexList.includes(h)) hexList.push(h); }
    }
    if (hexList.length) {
      const chips = hexList.map((h) => `<span class="cps-sem-chip" data-det-hex="${escapeHtml(h)}"><span class="cps-swatch-mini" style="background:${escapeHtml(h)};margin:0;"></span><code>${escapeHtml(h)}</code></span>`).join('');
      blocks.push(`<div class="cps-det-block"><h4>参考色值（点击复制）</h4><div class="cps-palette-chips">${chips}</div></div>`);
    }
    blocks.push(`<div class="cps-det-block"><h4>这是什么意思（人话讲解）</h4>${escapeHtml(item.summary)}</div>`);
    if (aliasesText) blocks.push(`<div class="cps-det-block"><h4>常见别名 / 同义词</h4>${escapeHtml(aliasesText)}</div>`);
    blocks.push(`<div class="cps-det-block"><h4>怎么用 / 适合什么角色</h4>${escapeHtml(item.usage)}</div>`);
    blocks.push(`<div class="cps-det-block warn"><h4>避坑提醒</h4>${escapeHtml(item.pitfall)}</div>`);
    blocks.push(`<div class="cps-det-block"><h4>Gemini 中文写法</h4>${escapeHtml(item.geminiZh || item.zh)}</div>`);
    $('detailBody').innerHTML = blocks.join('');
    $('detailModal').hidden = false;
  }

  function renderComposer() {
    const total = state.pos.length + state.neg.length;
    $('composerCount').textContent = `${total} 词`;
    const st = getAllStyles().find((s) => s.id === state.activeStyleId);
    $('composerStyleName').textContent = st ? `画风：${st.name}` : '未套画风';
    $('posChips').innerHTML = state.pos.length === 0
      ? '<span class="cps-muted">点击上方词条「+ 加入」开始积木拼装</span>'
      : state.pos.map((x, i) => `
          <span class="cps-chip">
            <span>${escapeHtml(x.zh)}${x.weight ? ` (${x.weight > 0 ? '+' : ''}${x.weight})` : ''}</span>
            <button data-w-pos="${i}" data-delta="1" title="加权">+</button>
            <button data-w-pos="${i}" data-delta="-1" title="降权">-</button>
            <button data-del-pos="${i}" title="移除">×</button>
          </span>`).join('');
    $('negChips').innerHTML = state.neg.length === 0
      ? '<span class="cps-muted">可从「避坑负向」分类添加（如防多指、防现代穿帮）</span>'
      : state.neg.map((x, i) => `
          <span class="cps-chip neg">
            <span>${escapeHtml(x.zh)}</span>
            <button data-del-neg="${i}" title="移除">×</button>
          </span>`).join('');
    $('outputPreview').value = buildFinalOutput();
  }

  function renderPaletteAndFavs() {
    $('semanticPaletteRow').innerHTML = (PALETTE.semantic || []).map((s) => `
      <span class="cps-sem-chip" data-copy-hex="#${escapeHtml(s.hex)}">
        <span class="cps-swatch-mini" style="background:#${escapeHtml(s.hex)};margin:0;"></span>
        <span>${escapeHtml(s.label)} #${escapeHtml(s.hex)}</span>
      </span>`).join('');
    $('paletteGrid').innerHTML = (PALETTE.colors || []).map((hex) => `
      <div class="cps-pal-cell" style="background:#${escapeHtml(hex)}" title="#${escapeHtml(hex)}（点击复制）" data-copy-hex="#${escapeHtml(hex)}"></div>`).join('');
    $('shiftTable').innerHTML = (PALETTE.shifts || []).map((r) => `
      <div class="cps-shift-row">
        <span>${escapeHtml(r.role)}</span>
        <span>
          白天 <span class="cps-swatch-mini" style="background:#${escapeHtml(r.day)}"></span><code>#${escapeHtml(r.day)}</code>
          &nbsp;|&nbsp;
          午夜 <span class="cps-swatch-mini" style="background:#${escapeHtml(r.night)}"></span><code>#${escapeHtml(r.night)}</code>
        </span>
      </div>`).join('');
    const favs = state.prefs.favorites || [];
    $('favList').innerHTML = favs.length === 0
      ? '<div class="cps-muted">还没有收藏组合，拼好一组人物词后点「收藏当前拼装」即可保存。</div>'
      : favs.map((f, idx) => `
          <div class="cps-fav-item">
            <div style="min-width:0;">
              <div style="font-weight:700;">${escapeHtml(f.name)}</div>
              <div class="cps-muted">${(f.pos || []).length} 正向 / ${(f.neg || []).length} 负向 · ${escapeHtml(f.createdAt || '')}</div>
            </div>
            <div class="cps-btn-row">
              <button class="cps-btn cps-btn-xs cps-btn-primary" data-load-fav="${idx}">载入</button>
              <button class="cps-btn cps-btn-xs cps-btn-danger" data-del-fav="${idx}">删</button>
            </div>
          </div>`).join('');
  }

  function renderReverseResult(res) {
    $('revResultCard').hidden = false;
    $('revStyleName').textContent = res.styleName || '反推风格报告';
    $('revStyleSummary').textContent = res.styleSummary || '';
    const bd = res.visualBreakdown || {};
    const rows = [
      ['画风与媒介', bd.artStyle],
      ['线条与上色', bd.lineAndColor],
      ['光影与配色', bd.lightingAndPalette],
      ['构图与视角', bd.composition],
      ['人物与服饰', bd.characterAndOutfit],
    ].filter((r) => r[1]);
    $('revBreakdown').innerHTML = rows.map((r) => `<div class="cps-bd-item"><b>${escapeHtml(r[0])}：</b>${escapeHtml(r[1])}</div>`).join('');
    $('revGeminiZh').value = res.geminiPromptZh || '';
    $('revEnTags').value = res.englishTags || '';
    $('revNegTags').value = res.negativeTags || '';
  }

  function startReversePolling(jobId) {
    clearInterval(state.reversePollTimer);
    let tries = 0;
    state.reversePollTimer = setInterval(async () => {
      tries += 1;
      if (tries > 90) { clearInterval(state.reversePollTimer); return; }
      try {
        const data = await apiFetch(`/api/reverse/result?jobId=${encodeURIComponent(jobId)}`);
        if (data.status === 'done' && data.result) {
          clearInterval(state.reversePollTimer);
          $('revStatusText').textContent = '反推完成，已自动回填！';
          renderReverseResult(data.result);
          showToast('拉图反推结果已回填！');
        }
      } catch {}
    }, 2000);
  }

  async function handleReverseFile(file) {
    if (!file || !file.type.startsWith('image/')) { showToast('请拖入或粘贴图片文件'); return; }
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        $('revStatusText').textContent = '正在读取图片并检测 PNG 元数据...';
        const data = await apiFetch('/api/reverse/upload', {
          method: 'POST',
          body: JSON.stringify({ dataUrl: reader.result, fileName: file.name || 'paste.png' }),
        });
        state.reverseJob = data;
        $('reverseWorkspace').hidden = false;
        $('revPreviewImg').src = data.previewUrl;
        $('revAgentPromptBox').value = data.agentPrompt;
        $('revResultCard').hidden = true;
        if (data.metadata && (data.metadata.positive || data.metadata.raw)) {
          $('revMetadataCard').hidden = false;
          $('revMetaSource').textContent = data.metadata.source || 'PNG';
          $('revMetaText').textContent = data.metadata.positive
            ? `正向：\n${data.metadata.positive}${data.metadata.negative ? `\n\n负向：\n${data.metadata.negative}` : ''}`
            : data.metadata.raw;
          $('revStatusText').textContent = '已秒读原图内嵌提示词！也可继续点下方深度风格反推。';
        } else {
          $('revMetadataCard').hidden = true;
          $('revStatusText').textContent = '图片已就绪，点击「交给 Antigravity 深度反推」分析画风与服饰。';
        }
        startReversePolling(data.jobId);
      } catch (err) {
        showToast(`上传失败：${err.message}`);
      }
    };
    reader.readAsDataURL(file);
  }

  function parseLongPrompt() {
    const raw = $('longPromptInput').value;
    const tokens = parsePromptTokens(raw);
    const parsed = tokens.map((tok) => {
      const norm = normalizeTag(tok);
      const cur = curatedByEn.get(norm);
      if (cur) return { raw: tok, en: cur.en, zh: cur.zh, desc: cur.summary, item: cur, hit: '精编' };
      const f = fullByEn.get(norm);
      if (f) {
        return {
          raw: tok, en: f[0], zh: f[1] || f[0], desc: f[3] || '开源词典词条',
          item: { id: `p_${norm}`, en: f[0], zh: f[1] || f[0], geminiZh: f[1] || f[0], cat: 'other' },
          hit: '全量词典',
        };
      }
      return { raw: tok, en: norm || tok, zh: '未收录词', desc: '词典未收录（可能是画师名、角色名或自然短语）', item: { id: `u_${norm}`, en: tok, zh: tok, geminiZh: tok, cat: 'other' }, hit: '未命中' };
    });
    state.parsedTokens = parsed;
    $('parsedList').innerHTML = parsed.length === 0
      ? '<div class="cps-muted">请先粘贴一段提示词。</div>'
      : parsed.map((p, idx) => `
          <div class="cps-parsed-item">
            <div style="min-width:0;">
              <div><strong>${escapeHtml(p.zh)}</strong> <span class="cps-muted">${escapeHtml(p.raw)}</span> <span class="cps-tag-mini">${escapeHtml(p.hit)}</span></div>
              <div class="cps-muted">${escapeHtml(p.desc)}</div>
            </div>
            <button class="cps-btn cps-btn-xs" data-add-parsed="${idx}">+ 加入</button>
          </div>`).join('');
  }

  async function savePrefsRemote(patch) {
    try {
      const res = await apiFetch('/api/prefs', {
        method: 'POST',
        body: JSON.stringify(Object.assign({
          favorites: state.prefs.favorites,
          customStyles: state.prefs.customStyles,
          customImages: state.prefs.customImages,
          history: state.prefs.history,
        }, patch || {})),
      });
      if (typeof res.hasKey === 'boolean') {
        state.prefs.apiConfig.hasKey = res.hasKey;
        state.prefs.apiConfig.model = res.model || state.prefs.apiConfig.model;
        updateApiKeyLabel();
      }
    } catch (e) {
      showToast(`保存失败：${e.message}`);
    }
  }

  function updateApiKeyLabel() {
    $('apiKeyState').textContent = state.prefs.apiConfig.hasKey ? '（本机已配置 Key）' : '（当前未配置）';
    $('inpGeminiModel').value = state.prefs.apiConfig.model || 'gemini-2.5-flash';
  }

  function wireEvents() {
    document.querySelectorAll('.cps-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab;
        document.querySelectorAll('.cps-tab').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.cps-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${state.tab}`));
        if (state.tab === 'outfits') renderOutfits();
        if (state.tab === 'styles') renderStyles();
        if (state.tab === 'chars') renderChars();
        if (state.tab === 'tools') renderPaletteAndFavs();
      });
    });
    $('btnThemeToggle').addEventListener('click', () => document.body.classList.toggle('theme-light'));
    let searchTimer = null;
    $('dictSearch').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.query = e.target.value; state.pageLimit = 60; renderDict(); }, 120);
    });
    $('chkIncludeFull').addEventListener('change', (e) => { state.includeFull = e.target.checked; state.pageLimit = 60; renderDict(); });
    $('dictNavList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav-id]');
      if (!btn) return;
      state.navPath.push(btn.dataset.navId);
      state.pageLimit = 60;
      renderDict();
      document.querySelector('.cps-main').scrollTop = 0;
    });
    $('dictBreadcrumb').addEventListener('click', (e) => {
      if (e.target.closest('[data-bc-back]')) {
        state.navPath.pop();
        state.pageLimit = 60;
        renderDict();
        return;
      }
      const crumb = e.target.closest('[data-bc-depth]');
      if (crumb) {
        const depth = Number(crumb.dataset.bcDepth);
        state.navPath = state.navPath.slice(0, depth);
        state.pageLimit = 60;
        renderDict();
      }
    });
    $('btnLoadMore').addEventListener('click', () => { state.pageLimit += 60; renderDict(); });
    $('dictList').addEventListener('click', (e) => {
      const items = $('dictList')._visibleItems || [];
      const copyBtn = e.target.closest('[data-copy-idx]');
      if (copyBtn) {
        e.stopPropagation();
        const it = items[Number(copyBtn.dataset.copyIdx)];
        if (it) {
          const text = state.outputMode === 'gemini' ? (it.geminiZh || it.zh || it.en) : it.en;
          copyText(text, `已复制：${text}`);
        }
        return;
      }
      const addBtn = e.target.closest('[data-add-idx]');
      if (addBtn) { e.stopPropagation(); const it = items[Number(addBtn.dataset.addIdx)]; if (it) addTermToComposer(it); return; }
      const card = e.target.closest('[data-idx]');
      if (card) { const it = items[Number(card.dataset.idx)]; if (it) openDetail(it); }
    });
    $('outfitFilterPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-of]');
      if (!btn) return;
      state.outfitFilter = btn.dataset.of;
      state.outfitSub = 'all';
      state.outfitLeaf = 'all';
      state.outfitLimit = 60;
      $('outfitFilterPills').querySelectorAll('.cps-pill').forEach((p) => p.classList.toggle('active', p === btn));
      renderOutfits();
    });
    if ($('outfitSubPills')) {
      $('outfitSubPills').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-os]');
        if (!btn) return;
        state.outfitSub = btn.dataset.os;
        state.outfitLeaf = 'all';
        state.outfitLimit = 60;
        renderOutfits();
      });
    }
    if ($('outfitLeafPills')) {
      $('outfitLeafPills').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-ol]');
        if (!btn) return;
        state.outfitLeaf = btn.dataset.ol;
        state.outfitLimit = 60;
        renderOutfits();
      });
    }
    if ($('btnOutfitLoadMore')) {
      $('btnOutfitLoadMore').addEventListener('click', () => { state.outfitLimit += 60; renderOutfits(); });
    }
    $('detailBody').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-det-hex]');
      if (chip) copyText(chip.dataset.detHex, `已复制色值 ${chip.dataset.detHex}`);
    });
    $('outfitGrid').addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-outfit-copy]');
      if (copyBtn) {
        e.stopPropagation();
        const it = curatedById.get(copyBtn.dataset.outfitCopy);
        if (it) {
          const text = state.outputMode === 'gemini' ? (it.geminiZh || it.zh || it.en) : it.en;
          copyText(text, `已复制：${text}`);
        }
        return;
      }
      const addBtn = e.target.closest('[data-outfit-add]');
      if (addBtn) { e.stopPropagation(); const it = curatedById.get(addBtn.dataset.outfitAdd); if (it) addTermToComposer(it, false); return; }
      const card = e.target.closest('[data-oid]');
      if (card) { const it = curatedById.get(card.dataset.oid); if (it) openDetail(it); }
    });
    $('styleSearch').addEventListener('input', (e) => { state.styleQuery = e.target.value; renderStyles(); });
    $('styleFamilyPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sf]');
      if (!btn) return;
      state.styleFamily = btn.dataset.sf; renderStyleFamilyPills(); renderStyles();
    });
    $('styleList').addEventListener('click', (e) => {
      const quickCopy = e.target.closest('[data-style-quick-copy]');
      if (quickCopy) {
        e.stopPropagation();
        const s = getAllStyles().find((x) => x.id === quickCopy.dataset.styleQuickCopy);
        if (s) {
          const text = state.outputMode === 'gemini' ? s.geminiTemplate : s.englishPrompt;
          copyText(text, `已复制「${s.name}」${state.outputMode === 'gemini' ? '中文模板' : '英文风格'}`);
        }
        return;
      }
      const applyBtn = e.target.closest('[data-style-apply]');
      if (applyBtn) {
        e.stopPropagation();
        const sid = applyBtn.dataset.styleApply;
        state.activeStyleId = state.activeStyleId === sid ? null : sid;
        renderStyles(); renderComposer();
        showToast(state.activeStyleId ? '已套用画风到拼装台' : '已取消画风套用');
        return;
      }
      const copyZh = e.target.closest('[data-style-copy-zh]');
      if (copyZh) { e.stopPropagation(); const s = getAllStyles().find((x) => x.id === copyZh.dataset.styleCopyZh); if (s) copyText(s.geminiTemplate, '已复制 Gemini 中文风格模板'); return; }
      const copyEn = e.target.closest('[data-style-copy-en]');
      if (copyEn) { e.stopPropagation(); const s = getAllStyles().find((x) => x.id === copyEn.dataset.styleCopyEn); if (s) copyText(s.englishPrompt, '已复制英文风格串'); return; }
      const card = e.target.closest('[data-sid]');
      if (card && !e.target.closest('textarea')) {
        const sid = card.dataset.sid;
        state.expandedStyleId = state.expandedStyleId === sid ? null : sid;
        renderStyles();
      }
    });
    let charSearchTimer = null;
    if ($('charSearch')) {
      $('charSearch').addEventListener('input', (e) => {
        clearTimeout(charSearchTimer);
        charSearchTimer = setTimeout(() => { state.charQuery = e.target.value; state.charLimit = 40; renderChars(); }, 100);
      });
    }
    if ($('charCatPills')) {
      $('charCatPills').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cc]');
        if (!btn) return;
        state.charCat = btn.dataset.cc;
        state.charSub = 'all';
        state.charLimit = 40;
        renderCharCatPills();
        renderChars();
      });
    }
    if ($('charSubPills')) {
      $('charSubPills').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cs]');
        if (!btn) return;
        state.charSub = btn.dataset.cs;
        state.charLimit = 40;
        renderChars();
      });
    }
    if ($('btnCharLoadMore')) {
      $('btnCharLoadMore').addEventListener('click', () => { state.charLimit += 40; renderChars(); });
    }
    if ($('charList')) {
      $('charList').addEventListener('click', (e) => {
        const hexChip = e.target.closest('[data-char-hex]');
        if (hexChip) { e.stopPropagation(); copyText(hexChip.dataset.charHex, `已复制色值 ${hexChip.dataset.charHex}`); return; }
        const quickCopy = e.target.closest('[data-char-quick-copy]');
        if (quickCopy) {
          e.stopPropagation();
          const ch = charById.get(quickCopy.dataset.charQuickCopy);
          if (ch) {
            const text = state.outputMode === 'gemini' ? ch.geminiZh : ch.englishTags;
            copyText(text, `已复制「${ch.name}」${state.outputMode === 'gemini' ? '中文描述' : '英文Tag'}`);
          }
          return;
        }
        const imp = e.target.closest('[data-char-import]');
        if (imp) { e.stopPropagation(); importCharToComposer(charById.get(imp.dataset.charImport), false); return; }
        const impPure = e.target.closest('[data-char-import-pure]');
        if (impPure) { e.stopPropagation(); importCharToComposer(charById.get(impPure.dataset.charImportPure), true); return; }
        const cZh = e.target.closest('[data-char-copy-zh]');
        if (cZh) { e.stopPropagation(); const ch = charById.get(cZh.dataset.charCopyZh); if (ch) copyText(ch.geminiZh, `已复制「${ch.name}」Gemini 中文描述`); return; }
        const cEn = e.target.closest('[data-char-copy-en]');
        if (cEn) { e.stopPropagation(); const ch = charById.get(cEn.dataset.charCopyEn); if (ch) copyText(ch.englishTags, `已复制「${ch.name}」英文 Tag`); return; }
        const cPure = e.target.closest('[data-char-copy-pure]');
        if (cPure) { e.stopPropagation(); const ch = charById.get(cPure.dataset.charCopyPure); if (ch) copyText(ch.pureAppearanceTags, `已复制「${ch.name}」纯外貌 Tag`); return; }
        const cNeg = e.target.closest('[data-char-copy-neg]');
        if (cNeg) { e.stopPropagation(); const ch = charById.get(cNeg.dataset.charCopyNeg); if (ch) copyText(ch.negativeTags, `已复制「${ch.name}」负向避坑词`); return; }
        const card = e.target.closest('[data-cid]');
        if (card && !e.target.closest('textarea')) {
          const cid = card.dataset.cid;
          state.expandedCharId = state.expandedCharId === cid ? null : cid;
          renderChars();
        }
      });
    }
    $('btnCloseDetail').addEventListener('click', () => { $('detailModal').hidden = true; });
    $('detailModal').addEventListener('click', (e) => { if (e.target === $('detailModal')) $('detailModal').hidden = true; });
    $('btnDetCopyZh').addEventListener('click', () => { if (state.detailItem) copyText(state.detailItem.geminiZh || state.detailItem.zh, '已复制中文提示词'); });
    $('btnDetCopyEn').addEventListener('click', () => { if (state.detailItem) copyText(state.detailItem.en, '已复制英文 Tag'); });
    $('btnDetAddPos').addEventListener('click', () => { if (state.detailItem) addTermToComposer(state.detailItem, false); });
    $('btnDetAddNeg').addEventListener('click', () => { if (state.detailItem) addTermToComposer(state.detailItem, true); });
    $('inpCustomImg').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !state.detailItem) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const data = await apiFetch('/api/custom-images', { method: 'POST', body: JSON.stringify({ itemId: state.detailItem.id, dataUrl: reader.result }) });
          state.prefs.customImages[state.detailItem.id] = data.url;
          openDetail(state.detailItem); renderDict(); showToast('已保存本机自定义参考图！');
        } catch (err) { showToast(`贴图失败：${err.message}`); }
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });
    function toggleComposer() {
      state.composerOpen = !state.composerOpen;
      $('composerBody').hidden = !state.composerOpen;
      $('btnToggleComposer').textContent = state.composerOpen ? '▼' : '▲';
    }
    $('composerToggleRow').addEventListener('click', (e) => {
      if (e.target.closest('button') && e.target.id !== 'btnToggleComposer') return;
      toggleComposer();
    });
    $('outputModeSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mode]');
      if (!btn) return;
      state.outputMode = btn.dataset.mode;
      $('outputModeSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
      renderComposer();
    });
    $('posChips').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-pos]');
      if (del) {
        const removed = state.pos.splice(Number(del.dataset.delPos), 1)[0];
        if (removed && removed.isCharTemplate) state.activeCharId = null;
        renderComposer(); renderDict(); if (state.tab === 'chars') renderChars(); return;
      }
      const w = e.target.closest('[data-w-pos]');
      if (w) {
        const idx = Number(w.dataset.wPos); const d = Number(w.dataset.delta);
        if (state.pos[idx]) { state.pos[idx].weight = Math.max(-4, Math.min(4, (state.pos[idx].weight || 0) + d)); renderComposer(); }
      }
    });
    $('negChips').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-neg]');
      if (del) { state.neg.splice(Number(del.dataset.delNeg), 1); renderComposer(); renderDict(); }
    });
    $('btnClearStyle').addEventListener('click', () => { state.activeStyleId = null; renderComposer(); renderStyles(); });
    $('btnClearAll').addEventListener('click', () => { state.pos = []; state.neg = []; state.activeStyleId = null; state.activeCharId = null; renderComposer(); renderDict(); renderStyles(); if (state.tab === 'chars') renderChars(); });
    $('btnQuickCopy').addEventListener('click', () => copyText(buildFinalOutput(), '已复制拼装提示词'));
    $('btnCopyOutput').addEventListener('click', () => copyText(buildFinalOutput(), '已复制拼装提示词'));
    $('btnCopyNegOnly').addEventListener('click', () => copyText(buildNegOnlyOutput(), '已复制负向避坑词'));
    $('btnQuickSend').addEventListener('click', () => sendToAntigravityChat(buildFinalOutput()));
    $('btnSendToChat').addEventListener('click', () => sendToAntigravityChat(buildFinalOutput()));

    const dz = $('reverseDropzone');
    dz.addEventListener('click', () => $('reverseFileInput').click());
    $('reverseFileInput').addEventListener('change', (e) => { if (e.target.files && e.target.files[0]) handleReverseFile(e.target.files[0]); e.target.value = ''; });
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('dragover'); if (e.dataTransfer.files && e.dataTransfer.files[0]) handleReverseFile(e.dataTransfer.files[0]); });
    window.addEventListener('paste', (e) => {
      if (state.tab !== 'reverse') return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const it of items) { if (it.type.startsWith('image/')) { handleReverseFile(it.getAsFile()); break; } }
    });
    $('btnResetReverse').addEventListener('click', () => { clearInterval(state.reversePollTimer); state.reverseJob = null; $('reverseWorkspace').hidden = true; });
    $('btnSendReverseAgent').addEventListener('click', () => {
      if (!state.reverseJob) return;
      $('revStatusText').textContent = '已发起 Antigravity 视觉反推，等待结果自动回填中...';
      sendToAntigravityChat(state.reverseJob.agentPrompt);
      startReversePolling(state.reverseJob.jobId);
    });
    $('btnCopyAgentPrompt').addEventListener('click', () => copyText($('revAgentPromptBox').value, '已复制反推指令'));
    $('btnRunReverseApi').addEventListener('click', async () => {
      if (!state.reverseJob) return;
      $('revStatusText').textContent = '正在调用本机 Gemini API 深度分析图片...';
      try {
        const data = await apiFetch('/api/reverse/analyze-api', { method: 'POST', body: JSON.stringify({ jobId: state.reverseJob.jobId }) });
        $('revStatusText').textContent = 'API 深度反推完成！';
        renderReverseResult(data.result);
      } catch (err) { $('revStatusText').textContent = err.message; showToast(err.message); }
    });
    $('btnSaveManualRev').addEventListener('click', async () => {
      const txt = $('revManualInput').value.trim();
      if (!txt) { showToast('请先粘贴结果内容'); return; }
      try {
        const data = await apiFetch('/api/reverse/save-manual', { method: 'POST', body: JSON.stringify({ jobId: state.reverseJob ? state.reverseJob.jobId : undefined, text: txt }) });
        renderReverseResult(data.result);
        showToast('已解析并保存反推结果！');
      } catch (err) { showToast(err.message); }
    });
    $('btnImportMeta').addEventListener('click', () => {
      const meta = state.reverseJob && state.reverseJob.metadata;
      if (!meta) return;
      for (const tok of parsePromptTokens(meta.positive)) {
        const cur = curatedByEn.get(normalizeTag(tok));
        addTermToComposer(cur || { id: `m_${normalizeTag(tok)}`, en: tok, zh: tok, geminiZh: tok, cat: 'other' }, false);
      }
    });
    $('btnCopyRevZh').addEventListener('click', () => copyText($('revGeminiZh').value, '已复制 Gemini 中文提示词'));
    $('btnCopyRevEn').addEventListener('click', () => copyText($('revEnTags').value, '已复制英文 Tag'));
    $('btnImportRevTags').addEventListener('click', () => {
      for (const tok of parsePromptTokens($('revEnTags').value)) {
        const norm = normalizeTag(tok);
        const cur = curatedByEn.get(norm);
        const f = fullByEn.get(norm);
        const item = cur || (f ? { id: `r_${norm}`, en: f[0], zh: f[1] || f[0], geminiZh: f[1] || f[0], cat: 'other' } : { id: `r_${norm}`, en: tok, zh: tok, geminiZh: tok, cat: 'other' });
        if (!isSelected(item.en, false)) state.pos.push({ id: item.id, en: item.en, zh: item.zh, geminiZh: item.geminiZh, cat: item.cat, weight: 0 });
      }
      renderComposer(); showToast('已将反推出的词条导入拼装台');
    });
    $('btnSaveRevAsStyle').addEventListener('click', async () => {
      const name = $('revStyleName').textContent.trim() || '自定义反推风格';
      state.prefs.customStyles.unshift({
        id: `custom_${Date.now()}`,
        name,
        enName: 'Custom Reversed Style',
        family: '我的反推风格',
        tags: ['拉图反推', '自定义'],
        sourceHint: '图片反推保存',
        desc: $('revStyleSummary').textContent.trim() || '来自参考图反推的自定义风格。',
        features: ['由参考图视觉反推生成'],
        bestFor: '同画风系列角色生成',
        pitfall: '可根据实际角色替换中间人物主体描述。',
        geminiTemplate: `${$('revGeminiZh').value.trim()}\n角色主体调整为：{{人物描述}}。`,
        englishPrompt: $('revEnTags').value.trim(),
        negativePrompt: $('revNegTags').value.trim(),
        paletteHexes: ['#8f6bff', '#00c2d4', '#ffa214', '#2a2f4e'],
      });
      await savePrefsRemote(); renderStyleFamilyPills(); showToast(`已存为风格「${name}」`);
    });
    $('btnSaveApiConfig').addEventListener('click', async () => {
      await savePrefsRemote({ geminiApiKey: $('inpGeminiKey').value.trim(), model: $('inpGeminiModel').value.trim() || 'gemini-2.5-flash' });
      $('inpGeminiKey').value = ''; showToast('已保存本机 API 设置');
    });
    $('btnClearApiKey').addEventListener('click', async () => { await savePrefsRemote({ geminiApiKey: '' }); showToast('已清除本机 API Key'); });

    $('btnParseLongPrompt').addEventListener('click', parseLongPrompt);
    $('btnImportParsed').addEventListener('click', () => {
      if (!state.parsedTokens.length) parseLongPrompt();
      for (const p of state.parsedTokens) {
        if (!isSelected(p.item.en, false)) state.pos.push({ id: p.item.id, en: p.item.en, zh: p.item.zh, geminiZh: p.item.geminiZh || p.item.zh, cat: p.item.cat || 'other', weight: 0 });
      }
      renderComposer(); showToast(`已导入 ${state.parsedTokens.length} 个词条`);
    });
    $('parsedList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-parsed]');
      if (!btn) return;
      const p = state.parsedTokens[Number(btn.dataset.addParsed)];
      if (p) addTermToComposer(p.item, false);
    });
    $('panel-tools').addEventListener('click', (e) => {
      const hexEl = e.target.closest('[data-copy-hex]');
      if (hexEl) { copyText(hexEl.dataset.copyHex, `已复制色值 ${hexEl.dataset.copyHex}`); return; }
      const loadBtn = e.target.closest('[data-load-fav]');
      if (loadBtn) {
        const f = state.prefs.favorites[Number(loadBtn.dataset.loadFav)];
        if (f) { state.pos = JSON.parse(JSON.stringify(f.pos || [])); state.neg = JSON.parse(JSON.stringify(f.neg || [])); state.activeStyleId = f.activeStyleId || null; renderComposer(); showToast(`已载入收藏「${f.name}」`); }
        return;
      }
      const delBtn = e.target.closest('[data-del-fav]');
      if (delBtn) { state.prefs.favorites.splice(Number(delBtn.dataset.delFav), 1); savePrefsRemote(); renderPaletteAndFavs(); }
    });
    $('btnSaveFav').addEventListener('click', async () => {
      if (!state.pos.length && !state.activeStyleId) { showToast('拼装台还是空的哦'); return; }
      const name = prompt('给这组人物提示词起个名字：', `角色组合 ${new Date().toLocaleDateString()}`);
      if (!name) return;
      state.prefs.favorites.unshift({ name: name.trim(), pos: JSON.parse(JSON.stringify(state.pos)), neg: JSON.parse(JSON.stringify(state.neg)), activeStyleId: state.activeStyleId, createdAt: new Date().toLocaleString() });
      await savePrefsRemote(); renderPaletteAndFavs(); showToast(`已收藏「${name.trim()}」`);
    });
    $('btnExportJson').addEventListener('click', () => {
      const payload = { favorites: state.prefs.favorites, customStyles: state.prefs.customStyles };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `character-prompt-studio-export-${Date.now()}.json`; a.click(); URL.revokeObjectURL(a.href);
      showToast('已导出 JSON，可直接发给 Alvin 导入');
    });
    $('inpImportJson').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const obj = JSON.parse(reader.result);
          if (Array.isArray(obj.favorites)) state.prefs.favorites = [...obj.favorites, ...state.prefs.favorites];
          if (Array.isArray(obj.customStyles)) state.prefs.customStyles = [...obj.customStyles, ...state.prefs.customStyles];
          await savePrefsRemote(); renderStyleFamilyPills(); renderPaletteAndFavs(); showToast('导入合并成功！');
        } catch { showToast('JSON 格式有误，导入失败'); }
      };
      reader.readAsText(f);
      e.target.value = '';
    });
  }

  async function init() {
    const realImgCount = CURATED.filter((it) => Boolean(it.outfitImg || (it.visual && it.visual.img))).length;
    $('statsLine').textContent = `精编 ${CURATED.length} 词 · 实图 ${realImgCount} 张 · ${BASE_STYLES.length} 套风格 · ${CHAR_TEMPLATES.length} 角色模板`;
    renderDict(); renderStyleFamilyPills(); renderCharCatPills(); renderComposer(); wireEvents();
    try {
      const data = await apiFetch('/api/prefs');
      if (data.prefs) {
        state.prefs = Object.assign(state.prefs, data.prefs);
        updateApiKeyLabel(); renderStyleFamilyPills(); renderPaletteAndFavs();
      }
    } catch {}
  }
  init();
})();
