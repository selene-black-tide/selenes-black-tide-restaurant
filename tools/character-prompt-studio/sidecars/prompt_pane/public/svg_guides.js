(function () {
  let _uid = 1;
  function uid(prefix) {
    return `${prefix}_${_uid++}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function has(s, words) {
    const t = String(s || '').toLowerCase();
    return words.some((w) => t.includes(w));
  }

  // ===== Legacy exact frames (kept 100% backwards-compatible) =====
  function renderSvgGuide(kind) {
    if (!kind) return '';
    const head = '<circle cx="60" cy="24" r="10" fill="#8f6bff" opacity="0.88"/>';
    const body = '<path d="M44 40 Q60 35 76 40 L74 78 L46 78 Z" fill="#657392" opacity="0.8"/>';
    const legs = '<rect x="49" y="78" width="9" height="32" rx="3" fill="#424c6e"/><rect x="62" y="78" width="9" height="32" rx="3" fill="#424c6e"/>';
    const full = head + body + legs;

    const frames = {
      closeup: { box: '<rect x="42" y="10" width="36" height="28" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.5"/>', label: '面部特写裁切' },
      portrait: { box: '<rect x="36" y="8" width="48" height="44" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.5"/>', label: '胸像/锁骨以上' },
      upper_body: { box: '<rect x="30" y="8" width="60" height="62" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.5"/>', label: '半身像（至腰部）' },
      cowboy_shot: { box: '<rect x="26" y="8" width="68" height="82" rx="3" fill="none" stroke="#ffa214" stroke-width="2.5"/>', label: '牛仔镜头（大腿中部）' },
      full_body: { box: '<rect x="22" y="6" width="76" height="108" rx="3" fill="none" stroke="#5ac54f" stroke-width="2.5"/>', label: '完整全身入画' },
      wide_shot: { box: '<rect x="6" y="6" width="108" height="108" rx="3" fill="none" stroke="#00cdf9" stroke-width="2"/>', label: '大远景（人物占小比例）' },
      rule_of_thirds: { box: '<line x1="40" y1="6" x2="40" y2="114" stroke="#ffa214" stroke-dasharray="3 3"/><line x1="80" y1="6" x2="80" y2="114" stroke="#ffa214" stroke-dasharray="3 3"/><line x1="6" y1="42" x2="114" y2="42" stroke="#ffa214" stroke-dasharray="3 3"/><line x1="6" y1="78" x2="114" y2="78" stroke="#ffa214" stroke-dasharray="3 3"/>', label: '三分法黄金交点' },
      three_views: {
        custom: '<svg viewBox="0 0 180 90" width="180" height="90"><rect x="6" y="8" width="48" height="74" rx="5" fill="none" stroke="#00cdf9" stroke-width="1.6"/><text x="30" y="49" fill="#eef1f7" font-size="11" text-anchor="middle">正面</text><rect x="66" y="8" width="48" height="74" rx="5" fill="none" stroke="#8f6bff" stroke-width="1.6"/><text x="90" y="49" fill="#eef1f7" font-size="11" text-anchor="middle">侧面</text><rect x="126" y="8" width="48" height="74" rx="5" fill="none" stroke="#5ac54f" stroke-width="1.6"/><text x="150" y="49" fill="#eef1f7" font-size="11" text-anchor="middle">背面</text></svg>',
      },
      from_above: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="26" cy="20" r="9" fill="#ffa214"/><path d="M36 26 L86 58" stroke="#00cdf9" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="96" cy="64" r="13" fill="#8f6bff"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">镜头居高向下俯拍</text></svg>',
      },
      from_below: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="26" cy="68" r="9" fill="#ffa214"/><path d="M36 62 L86 30" stroke="#00cdf9" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="96" cy="26" r="13" fill="#8f6bff"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">低机位仰拍显修长威严</text></svg>',
      },
      dutch_angle: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><g transform="rotate(-12 70 45)"><rect x="28" y="14" width="84" height="58" rx="4" fill="none" stroke="#ffa214" stroke-width="2"/><circle cx="70" cy="34" r="9" fill="#8f6bff"/><rect x="58" y="45" width="24" height="22" rx="4" fill="#657392"/></g><text x="70" y="85" fill="#a8b1c4" font-size="10" text-anchor="middle">刻意倾斜制造动感张力</text></svg>',
      },
      from_behind: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="70" cy="28" r="12" fill="#424c6e"/><path d="M48 44 Q70 38 92 44 L88 74 L52 74 Z" fill="#2a2f4e"/><text x="70" y="86" fill="#a8b1c4" font-size="10" text-anchor="middle">展示背部披风与发饰轮廓</text></svg>',
      },
      looking_back: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="70" cy="28" r="12" fill="#8f6bff"/><path d="M84 26 Q98 28 96 42" fill="none" stroke="#00cdf9" stroke-width="2"/><polygon points="92,40 100,40 96,47" fill="#00cdf9"/><path d="M50 44 L90 44 L86 74 L54 74 Z" fill="#424c6e"/><text x="70" y="86" fill="#a8b1c4" font-size="10" text-anchor="middle">侧背回眸兼顾背饰与正脸</text></svg>',
      },
      light_ul: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="24" cy="18" r="10" fill="#ffeb57"/><path d="M35 26 L60 44" stroke="#ffeb57" stroke-width="2.5"/><circle cx="76" cy="52" r="18" fill="#424c6e"/><path d="M62 40 A18 18 0 0 1 88 39 L66 66 A18 18 0 0 1 62 40 Z" fill="#f6ca9f"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">左上主光（黑潮统一光向）</text></svg>',
      },
      light_rim: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="70" cy="46" r="22" fill="#1b1b1b" stroke="#0cf1ff" stroke-width="3.5"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">亮边轮廓光将人物从暗底抠出</text></svg>',
      },
      light_rembrandt: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="70" cy="44" r="20" fill="#2a2f4e"/><path d="M50 44 A20 20 0 0 1 70 24 L70 64 A20 20 0 0 1 50 44 Z" fill="#f6ca9f"/><polygon points="75,44 85,44 79,53" fill="#f6ca9f"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">暗侧脸颊保留经典三角光</text></svg>',
      },
      light_dual: {
        custom: '<svg viewBox="0 0 140 90" width="140" height="90"><circle cx="24" cy="44" r="9" fill="#ffa214"/><circle cx="116" cy="44" r="9" fill="#0cf1ff"/><circle cx="70" cy="44" r="20" fill="#2a2f4e"/><path d="M50 44 A20 20 0 0 1 70 24 L70 64 A20 20 0 0 1 50 44 Z" fill="#edab50" opacity="0.85"/><path d="M90 44 A20 20 0 0 0 70 24 L70 64 A20 20 0 0 0 90 44 Z" fill="#00cdf9" opacity="0.65"/><text x="70" y="84" fill="#a8b1c4" font-size="10" text-anchor="middle">左暖金 + 右冷青戏剧双色光</text></svg>',
      },
    };

    const spec = frames[kind];
    if (!spec) return '';
    if (spec.custom) return spec.custom;
    return `<svg viewBox="0 0 120 128" width="120" height="128">${full}${spec.box}<text x="60" y="124" fill="#a8b1c4" font-size="9.5" text-anchor="middle">${escapeHtml(spec.label)}</text></svg>`;
  }

  // ===== Universal Procedural Visual Renderers (64x64 core canvas) =====
  function wrapSvg(inner, large, caption) {
    if (!large) {
      return `<svg viewBox="0 0 64 64" width="44" height="44" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
    }
    const cap = caption ? `<text x="90" y="112" fill="#a8b1c4" font-size="10.5" text-anchor="middle">${escapeHtml(caption.slice(0, 18))}</text>` : '';
    return `<svg viewBox="0 0 180 122" width="180" height="122" xmlns="http://www.w3.org/2000/svg"><g transform="translate(46,4) scale(1.38)">${inner}</g>${cap}</svg>`;
  }

  function svgHairColor(spec) {
    const c = (spec.colors && spec.colors[0]) || '#5e6478';
    const g = uid('hc');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${escapeHtml(c)}"/><stop offset="48%" stop-color="#ffffff" stop-opacity="0.34"/><stop offset="100%" stop-color="${escapeHtml(c)}"/></linearGradient></defs>` +
      `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<path d="M22 6 C14 18, 12 36, 17 56 C24 58, 32 54, 38 46 C46 54, 52 50, 50 34 C49 20, 44 10, 34 6 Z" fill="${escapeHtml(c)}" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>` +
      `<path d="M22 6 C14 18, 12 36, 17 56 C24 58, 32 54, 38 46 C46 54, 52 50, 50 34 C49 20, 44 10, 34 6 Z" fill="url(#${g})"/>` +
      `<path d="M20 22 Q33 17 47 24" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2.4" stroke-linecap="round"/>` +
      `<path d="M22 30 Q34 26 46 32" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5" stroke-linecap="round"/>`;
  }

  function svgHairMulti(spec) {
    const cols = spec.colors && spec.colors.length >= 2 ? spec.colors : ['#262a3d', '#8f6bff'];
    const style = spec.style || 'grad';
    const g = uid('hm');
    const lock = 'M20 6 C13 18, 12 38, 17 57 C25 59, 34 54, 40 46 C47 54, 53 49, 51 33 C50 18, 43 9, 34 6 Z';
    if (style === 'split') {
      const cp = uid('cp');
      return `<defs><clipPath id="${cp}"><path d="${lock}"/></clipPath></defs><rect width="64" height="64" rx="10" fill="#181a24"/>` +
        `<g clip-path="url(#${cp})"><rect x="0" y="0" width="32" height="64" fill="${escapeHtml(cols[0])}"/><rect x="32" y="0" width="32" height="64" fill="${escapeHtml(cols[1])}"/></g>` +
        `<path d="${lock}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>`;
    }
    if (style === 'inner' || style === 'money' || style === 'streak' || style === 'patch') {
      const accentPath = style === 'inner'
        ? 'M36 28 C44 34, 48 44, 46 54 C39 54, 34 48, 33 38 Z'
        : style === 'money'
          ? 'M18 10 C15 24, 16 38, 19 52 L24 52 C22 38, 22 24, 24 10 Z M40 10 C42 24, 42 38, 40 52 L45 52 C48 38, 48 24, 45 10 Z'
          : style === 'patch'
            ? 'M14 14 L34 14 L30 34 L14 34 Z M32 34 L52 34 L50 56 L32 56 Z'
            : 'M27 8 C24 22, 24 38, 27 55 L33 54 C30 38, 31 22, 33 8 Z';
      const cp = uid('cp');
      return `<defs><clipPath id="${cp}"><path d="${lock}"/></clipPath></defs><rect width="64" height="64" rx="10" fill="#181a24"/>` +
        `<g clip-path="url(#${cp})"><rect width="64" height="64" fill="${escapeHtml(cols[0])}"/><path d="${accentPath}" fill="${escapeHtml(cols[1])}"/></g>` +
        `<path d="${lock}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>` +
        `<path d="M20 22 Q33 17 47 24" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>`;
    }
    const stops = cols.length === 3
      ? `<stop offset="0%" stop-color="${escapeHtml(cols[0])}"/><stop offset="52%" stop-color="${escapeHtml(cols[1])}"/><stop offset="100%" stop-color="${escapeHtml(cols[2])}"/>`
      : style === 'dip'
        ? `<stop offset="0%" stop-color="${escapeHtml(cols[0])}"/><stop offset="68%" stop-color="${escapeHtml(cols[0])}"/><stop offset="76%" stop-color="${escapeHtml(cols[1])}"/><stop offset="100%" stop-color="${escapeHtml(cols[1])}"/>`
        : style === 'root'
          ? `<stop offset="0%" stop-color="${escapeHtml(cols[0])}"/><stop offset="30%" stop-color="${escapeHtml(cols[0])}"/><stop offset="62%" stop-color="${escapeHtml(cols[1])}"/><stop offset="100%" stop-color="${escapeHtml(cols[1])}"/>`
          : `<stop offset="0%" stop-color="${escapeHtml(cols[0])}"/><stop offset="100%" stop-color="${escapeHtml(cols[1])}"/>`;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs><rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<path d="${lock}" fill="url(#${g})" stroke="rgba(255,255,255,0.24)" stroke-width="1.2"/>` +
      `<path d="M20 22 Q33 17 47 24" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>`;
  }

  function svgFabric(spec) {
    const [c1, c2, c3] = spec.colors || ['#5b1a2e', '#992d4d', '#2b0914'];
    const k = spec.kind || 'linen';
    const g = uid('fb');
    let overlay = '';
    if (k === 'velvet' || k === 'silk' || k === 'acetate') {
      overlay = `<path d="M0 16 Q22 4 40 20 T64 16 L64 46 Q42 58 24 42 T0 46 Z" fill="${escapeHtml(c2)}" opacity="0.55"/>` +
        `<path d="M4 24 Q24 12 44 28 T62 22" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="2"/>`;
    } else if (k === 'lace' || k === 'tulle') {
      overlay = `<path d="M0 16 H64 M0 32 H64 M0 48 H64 M16 0 V64 M32 0 V64 M48 0 V64" stroke="${escapeHtml(c2)}" stroke-width="1" stroke-opacity="0.55"/>` +
        `<circle cx="16" cy="16" r="5" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.3"/><circle cx="48" cy="16" r="5" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.3"/><circle cx="32" cy="32" r="6" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.4"/><circle cx="16" cy="48" r="5" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.3"/><circle cx="48" cy="48" r="5" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.3"/>`;
    } else if (k === 'leather' || k === 'embossed' || k === 'suede') {
      overlay = `<rect x="7" y="7" width="50" height="50" rx="6" fill="none" stroke="${escapeHtml(c3)}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
        `<path d="M16 20 Q32 12 48 20 M16 44 Q32 52 48 44" fill="none" stroke="${escapeHtml(c2)}" stroke-width="1.5" opacity="0.6"/>`;
    } else if (k === 'patent' || k === 'pvc') {
      overlay = `<polygon points="8,54 24,10 38,10 22,54" fill="#ffffff" opacity="0.32"/><polygon points="36,54 48,10 54,10 42,54" fill="#ffffff" opacity="0.18"/>`;
    } else if (k === 'corduroy' || k === 'denim') {
      const lines = [8, 16, 24, 32, 40, 48, 56].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="64" stroke="${escapeHtml(c2)}" stroke-width="2" opacity="0.45"/>`).join('');
      overlay = lines;
    } else if (k === 'fur') {
      overlay = `<path d="M10 18 Q18 10 26 18 Q34 10 42 18 Q50 10 56 18 M8 34 Q18 24 28 34 Q38 24 48 34 Q54 28 58 34 M10 48 Q20 40 30 48 Q40 40 50 48" fill="none" stroke="${escapeHtml(c3)}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (k === 'lurex' || k === 'brocade') {
      overlay = `<circle cx="16" cy="18" r="2" fill="${escapeHtml(c2)}"/><circle cx="44" cy="14" r="1.6" fill="${escapeHtml(c2)}"/><circle cx="28" cy="36" r="2.2" fill="${escapeHtml(c2)}"/><circle cx="50" cy="44" r="1.8" fill="${escapeHtml(c2)}"/><path d="M12 48 L22 38 M38 28 L52 16" stroke="${escapeHtml(c2)}" stroke-width="1.2" opacity="0.6"/>`;
    } else {
      overlay = `<path d="M0 12 H64 M0 24 H64 M0 36 H64 M0 48 H64 M12 0 V64 M24 0 V64 M36 0 V64 M48 0 V64" stroke="${escapeHtml(c3)}" stroke-width="1.2" opacity="0.35"/>`;
    }
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${escapeHtml(c1)}"/><stop offset="100%" stop-color="${escapeHtml(c3)}"/></linearGradient></defs>` +
      `<rect x="2" y="2" width="60" height="60" rx="10" fill="url(#${g})" stroke="rgba(255,255,255,0.2)"/>${overlay}`;
  }

  function svgPattern(spec) {
    const [c1, c2, c3] = spec.colors || ['#2a2f4e', '#e0b854', '#1b1e33'];
    const k = spec.kind || 'jacquard';
    let inner = '';
    if (k === 'tartan') {
      inner = `<rect x="0" y="18" width="64" height="10" fill="${escapeHtml(c2)}" opacity="0.75"/><rect x="18" y="0" width="10" height="64" fill="${escapeHtml(c2)}" opacity="0.75"/><line x1="0" y1="44" x2="64" y2="44" stroke="${escapeHtml(c3)}" stroke-width="2"/><line x1="44" y1="0" x2="44" y2="64" stroke="${escapeHtml(c3)}" stroke-width="2"/>`;
    } else if (k === 'stripe') {
      inner = [8, 18, 28, 38, 48, 58].map((x) => `<line x1="${x}" y1="2" x2="${x}" y2="62" stroke="${escapeHtml(c2)}" stroke-width="2"/>`).join('');
    } else if (k === 'houndstooth' || k === 'harlequin') {
      inner = `<polygon points="32,8 50,32 32,56 14,32" fill="${escapeHtml(c2)}"/><polygon points="10,8 22,22 10,36 -2,22" fill="${escapeHtml(c3)}" opacity="0.8"/><polygon points="54,28 66,42 54,56 42,42" fill="${escapeHtml(c3)}" opacity="0.8"/>`;
    } else if (k === 'star_moon') {
      inner = `<path d="M36 14 A14 14 0 1 0 36 46 A10 10 0 1 1 36 14 Z" fill="${escapeHtml(c2)}"/><polygon points="46,16 48,21 53,21 49,24 50,29 46,26 42,29 43,24 39,21 44,21" fill="${escapeHtml(c2)}"/>`;
    } else if (k === 'wave') {
      inner = `<path d="M4 26 Q18 14 32 26 T60 26 M4 40 Q18 28 32 40 T60 40 M4 52 Q18 42 32 52 T60 52" fill="none" stroke="${escapeHtml(c2)}" stroke-width="2.5"/><path d="M4 20 Q18 10 32 20 T60 20" fill="none" stroke="${escapeHtml(c3)}" stroke-width="1.4"/>`;
    } else if (k === 'stained_glass') {
      inner = `<circle cx="32" cy="32" r="22" fill="${escapeHtml(c2)}" stroke="#111" stroke-width="2"/><path d="M32 10 V54 M10 32 H54 M16 16 L48 48 M48 16 L16 48" stroke="#111" stroke-width="2"/><circle cx="32" cy="32" r="10" fill="${escapeHtml(c3)}" stroke="#111" stroke-width="2"/>`;
    } else if (k === 'wax_seal') {
      inner = `<circle cx="32" cy="32" r="18" fill="${escapeHtml(c2)}" stroke="${escapeHtml(c3)}" stroke-width="2.5"/><circle cx="32" cy="32" r="11" fill="none" stroke="#f5e3c8" stroke-width="1.3"/><polygon points="32,24 35,30 41,30 36,34 38,40 32,36 26,40 28,34 23,30 29,30" fill="#f5e3c8"/>`;
    } else if (k === 'brass' || k === 'silver' || k === 'armor') {
      inner = `<circle cx="32" cy="32" r="20" fill="none" stroke="${escapeHtml(c2)}" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="${escapeHtml(c2)}" opacity="0.4"/><circle cx="16" cy="16" r="2.5" fill="${escapeHtml(c2)}"/><circle cx="48" cy="16" r="2.5" fill="${escapeHtml(c2)}"/><circle cx="16" cy="48" r="2.5" fill="${escapeHtml(c2)}"/><circle cx="48" cy="48" r="2.5" fill="${escapeHtml(c2)}"/>`;
    } else {
      inner = `<rect x="8" y="8" width="48" height="48" rx="6" fill="none" stroke="${escapeHtml(c2)}" stroke-width="2" stroke-dasharray="5 3"/><path d="M20 32 Q32 14 44 32 Q32 50 20 32 Z" fill="none" stroke="${escapeHtml(c2)}" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="${escapeHtml(c2)}"/>`;
    }
    return `<rect x="2" y="2" width="60" height="60" rx="10" fill="${escapeHtml(c1)}" stroke="rgba(255,255,255,0.2)"/>${inner}`;
  }

  function svgCombo(spec) {
    const [c1, c2, c3] = spec.colors || ['#1b1b1b', '#d4a34b', '#ece6da'];
    const cp = uid('cb');
    return `<defs><clipPath id="${cp}"><rect x="3" y="3" width="58" height="58" rx="9"/></clipPath></defs>` +
      `<g clip-path="url(#${cp})"><rect x="3" y="3" width="35" height="58" fill="${escapeHtml(c1)}"/><rect x="38" y="3" width="16" height="58" fill="${escapeHtml(c2)}"/><rect x="54" y="3" width="7" height="58" fill="${escapeHtml(c3)}"/></g>` +
      `<rect x="3" y="3" width="58" height="58" rx="9" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>`;
  }

  function svgEyeColor(spec) {
    const cols = spec.colors || ['#5e9fd4'];
    const bgSclera = spec.special === 'black_sclera' ? '#161420' : '#f4f6fa';
    if (spec.hetero && cols.length >= 2) {
      return `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
        `<ellipse cx="19" cy="32" rx="13" ry="11" fill="${bgSclera}" stroke="#2b3042" stroke-width="1.8"/><circle cx="19" cy="32" r="7.5" fill="${escapeHtml(cols[0])}"/><circle cx="19" cy="32" r="3.2" fill="#151620"/><circle cx="16.5" cy="29.5" r="2" fill="#fff"/>` +
        `<ellipse cx="45" cy="32" rx="13" ry="11" fill="${bgSclera}" stroke="#2b3042" stroke-width="1.8"/><circle cx="45" cy="32" r="7.5" fill="${escapeHtml(cols[1])}"/><circle cx="45" cy="32" r="3.2" fill="#151620"/><circle cx="42.5" cy="29.5" r="2" fill="#fff"/>`;
    }
    const g = uid('ec');
    const cTop = cols[0];
    const cBot = cols[1] || cols[0];
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${escapeHtml(cTop)}"/><stop offset="100%" stop-color="${escapeHtml(cBot)}"/></linearGradient></defs>` +
      `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<path d="M6 32 Q32 10 58 32 Q32 54 6 32 Z" fill="${bgSclera}" stroke="#2c334a" stroke-width="2"/>` +
      `<circle cx="32" cy="32" r="13" fill="url(#${g})"/>` +
      `<circle cx="32" cy="32" r="5.5" fill="#141620"/>` +
      `<circle cx="27" cy="27" r="3.2" fill="#ffffff"/><circle cx="36" cy="36" r="1.6" fill="#ffffff" opacity="0.8"/>` +
      `<path d="M6 31 Q32 9 58 31" fill="none" stroke="#eef1f7" stroke-width="2.4" stroke-linecap="round"/>`;
  }

  function svgEyeShape(spec) {
    const k = spec.kind || '';
    let lid = 'M7 32 Q32 12 57 32 Q32 52 7 32 Z';
    let topStroke = 'M7 31 Q32 11 57 31';
    let pupil = '<circle cx="32" cy="32" r="5.5" fill="#151620"/>';
    let extra = '<circle cx="27" cy="27" r="2.8" fill="#fff"/>';
    if (has(k, ['slit'])) pupil = '<ellipse cx="32" cy="32" rx="2.4" ry="10.5" fill="#151620"/>';
    else if (has(k, ['star'])) pupil = '<polygon points="32,23 34,29 40,32 34,35 32,41 30,35 24,32 30,29" fill="#fff59d"/>';
    else if (has(k, ['heart'])) pupil = '<path d="M32 38 C26 34 24 29 28 27 C30 26 32 28 32 29 C32 28 34 26 36 27 C40 29 38 34 32 38 Z" fill="#ff6b9a"/>';
    else if (has(k, ['cross'])) pupil = '<path d="M32 22 V42 M22 32 H42" stroke="#00cdf9" stroke-width="2.6"/>';
    else if (has(k, ['ring'])) pupil = '<circle cx="32" cy="32" r="9.5" fill="none" stroke="#151620" stroke-width="1.6"/><circle cx="32" cy="32" r="5" fill="none" stroke="#151620" stroke-width="1.6"/><circle cx="32" cy="32" r="2" fill="#151620"/>';
    else if (has(k, ['double'])) pupil = '<circle cx="29" cy="32" r="3.4" fill="#151620"/><circle cx="36" cy="32" r="3.4" fill="#151620"/>';
    else if (has(k, ['clockwork'])) pupil = '<circle cx="32" cy="32" r="8" fill="none" stroke="#ffa214" stroke-width="2" stroke-dasharray="3 2"/><path d="M32 32 L32 26 M32 32 L37 34" stroke="#ffa214" stroke-width="1.8"/>';
    else if (has(k, ['empty'])) extra = '';
    else if (has(k, ['tareme'])) { lid = 'M7 28 Q32 16 57 38 Q32 52 7 28 Z'; topStroke = 'M7 28 Q32 15 57 38'; }
    else if (has(k, ['tsurime', 'phoenix'])) { lid = 'M7 38 Q32 16 57 24 Q32 48 7 38 Z'; topStroke = 'M7 38 Q32 15 57 23'; }
    else if (has(k, ['half_closed'])) { lid = 'M7 30 L57 30 Q32 50 7 30 Z'; topStroke = 'M6 30 L58 30'; }
    else if (has(k, ['crescent'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M10 38 Q32 16 54 38" fill="none" stroke="#f6ca9f" stroke-width="4" stroke-linecap="round"/>`;
    else if (has(k, ['teary'])) extra += '<ellipse cx="24" cy="41" rx="5" ry="2.5" fill="#7be3ff" opacity="0.85"/>';
    else if (has(k, ['glowing'])) extra += '<circle cx="32" cy="32" r="15" fill="none" stroke="#00f0ff" stroke-width="2" opacity="0.7"/>';
    return `<rect width="64" height="64" rx="10" fill="#181a24"/><path d="${lid}" fill="#eef1f7" stroke="#2d3448" stroke-width="1.8"/><circle cx="32" cy="32" r="11.5" fill="#7a63e6"/>${pupil}${extra}<path d="${topStroke}" fill="none" stroke="#d8deee" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  function svgExpr(spec) {
    const k = spec.kind || '';
    const warm = Boolean(spec.warm);
    let browL = 'M17 22 Q23 19 28 21';
    let browR = 'M36 21 Q41 19 47 22';
    let eyeL = '<circle cx="23" cy="29" r="3" fill="#eef1f7"/>';
    let eyeR = '<circle cx="41" cy="29" r="3" fill="#eef1f7"/>';
    let mouth = '<path d="M25 43 Q32 48 39 43" fill="none" stroke="#f6ca9f" stroke-width="2.4" stroke-linecap="round"/>';
    let extra = '';

    if (has(k, ['wink'])) eyeR = '<path d="M37 29 Q41 25 45 29" fill="none" stroke="#eef1f7" stroke-width="2.4" stroke-linecap="round"/>';
    if (has(k, ['serene', 'blissful', 'sleepy'])) {
      eyeL = '<path d="M18 30 Q23 26 28 30" fill="none" stroke="#eef1f7" stroke-width="2.2" stroke-linecap="round"/>';
      eyeR = '<path d="M36 30 Q41 26 46 30" fill="none" stroke="#eef1f7" stroke-width="2.2" stroke-linecap="round"/>';
    }
    if (has(k, ['laugh', 'grin', 'unhinged'])) mouth = '<path d="M23 41 Q32 52 41 41 Z" fill="#f28b9c" stroke="#f6ca9f" stroke-width="1.6"/>';
    else if (has(k, ['pout', 'sulking', 'tsundere'])) mouth = '<path d="M27 44 Q32 41 37 44" fill="none" stroke="#f6ca9f" stroke-width="2.4" stroke-linecap="round"/>';
    else if (has(k, ['tongue'])) mouth = '<path d="M25 42 Q32 46 39 42" fill="none" stroke="#f6ca9f" stroke-width="2"/><path d="M30 44 Q33 52 36 44 Z" fill="#ff738c"/>';
    else if (has(k, ['smirk', 'mocking'])) mouth = '<path d="M25 44 Q34 45 41 39" fill="none" stroke="#f6ca9f" stroke-width="2.4" stroke-linecap="round"/>';
    else if (has(k, ['stoic', 'jaded', 'deep_thought', 'focused'])) mouth = '<line x1="26" y1="44" x2="38" y2="44" stroke="#f6ca9f" stroke-width="2.2" stroke-linecap="round"/>';
    else if (has(k, ['surprised', 'gasp', 'dazed'])) mouth = '<circle cx="32" cy="44" r="4" fill="none" stroke="#f6ca9f" stroke-width="2.2"/>';
    else if (has(k, ['fierce', 'determined', 'glare', 'vigilant'])) {
      browL = 'M17 19 L28 24'; browR = 'M47 19 L36 24';
      mouth = has(k, ['fierce']) ? '<path d="M24 45 Q32 39 40 45 Z" fill="#e45764"/>' : '<line x1="26" y1="44" x2="38" y2="44" stroke="#f6ca9f" stroke-width="2.2"/>';
    } else if (has(k, ['melancholy', 'worried', 'cry', 'teary', 'nervous'])) {
      browL = 'M17 24 L28 19'; browR = 'M47 24 L36 19';
      mouth = '<path d="M26 46 Q32 41 38 46" fill="none" stroke="#f6ca9f" stroke-width="2.2" stroke-linecap="round"/>';
    }
    if (has(k, ['blush', 'shy', 'tipsy', 'pout', 'wink'])) {
      extra += '<ellipse cx="18" cy="36" rx="4.5" ry="2.2" fill="#ff738c" opacity="0.55"/><ellipse cx="46" cy="36" rx="4.5" ry="2.2" fill="#ff738c" opacity="0.55"/>';
    }
    if (has(k, ['teary', 'cry', 'defiant_tears'])) {
      extra += '<path d="M19 34 Q17 39 20 40 Q23 39 19 34 Z" fill="#5ce1ff"/>';
    }
    if (has(k, ['tired'])) {
      extra += '<path d="M19 34 Q23 36 27 34 M37 34 Q41 36 45 34" fill="none" stroke="#7a82a6" stroke-width="1.6"/>';
    }
    const ring = warm ? '#ffa214' : '#6c8cff';
    return `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<circle cx="32" cy="33" r="22" fill="#262a3a" stroke="${ring}" stroke-width="1.8"/>` +
      `<path d="${browL}" fill="none" stroke="#c8d0e2" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="${browR}" fill="none" stroke="#c8d0e2" stroke-width="2" stroke-linecap="round"/>` +
      `${eyeL}${eyeR}${extra}${mouth}`;
  }

  function svgMark(spec) {
    const k = spec.kind || '';
    let hl = '<circle cx="43" cy="35" r="2.6" fill="#ff5e7d"/>';
    if (has(k, ['freckles', 'rosy_nose'])) hl = '<circle cx="28" cy="35" r="1.5" fill="#f09a6c"/><circle cx="32" cy="36" r="1.5" fill="#f09a6c"/><circle cx="36" cy="35" r="1.5" fill="#f09a6c"/>';
    else if (has(k, ['scar'])) hl = '<path d="M38 22 L46 42 M40 30 L45 29" stroke="#e45764" stroke-width="2.2" stroke-linecap="round"/>';
    else if (has(k, ['glasses'])) hl = '<circle cx="23" cy="30" r="7" fill="none" stroke="#ffa214" stroke-width="2"/><circle cx="41" cy="30" r="7" fill="none" stroke="#ffa214" stroke-width="2"/><line x1="30" y1="30" x2="34" y2="30" stroke="#ffa214" stroke-width="2"/>';
    else if (has(k, ['eyepatch'])) hl = '<path d="M14 21 L50 38" stroke="#111" stroke-width="2"/><ellipse cx="41" cy="30" rx="8" ry="6" fill="#111" stroke="#8f6bff" stroke-width="1.5"/>';
    else if (has(k, ['bandaid'])) hl = '<rect x="24" y="32" width="16" height="6" rx="2" fill="#f2cba5" stroke="#a67c52" stroke-width="1"/>';
    else if (has(k, ['lip', 'beauty_mark_lip'])) hl = '<path d="M25 44 Q32 48 39 44 Q32 42 25 44 Z" fill="#c42440"/>' + (has(k, ['beauty']) ? '<circle cx="41" cy="46" r="2" fill="#ffeb57"/>' : '');
    else if (has(k, ['huadian'])) hl = '<polygon points="32,16 35,21 32,26 29,21" fill="#e43b44"/>';
    else if (has(k, ['rune', 'sigil', 'neck'])) hl = '<path d="M44 35 L48 39 L44 43 L40 39 Z" fill="none" stroke="#00f0ff" stroke-width="1.8"/>';
    else if (has(k, ['brow'])) hl = '<path d="M16 22 L28 21 M36 21 L48 22" stroke="#ffa214" stroke-width="3" stroke-linecap="round"/>';
    else if (has(k, ['ear'])) hl = '<ellipse cx="10" cy="32" rx="3.5" ry="6" fill="#ff6b81" opacity="0.8"/>';
    else if (has(k, ['lash', 'liner', 'makeup', 'aegyo', 'glitter', 'igari'])) hl = '<path d="M16 28 Q23 24 29 29 M35 29 Q41 24 48 28" fill="none" stroke="#ff6b9a" stroke-width="2.4"/><circle cx="46" cy="33" r="1.8" fill="#ffe66d"/>';
    return `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<ellipse cx="32" cy="33" rx="20" ry="23" fill="#252938" stroke="#5c6685" stroke-width="1.5"/>` +
      `<circle cx="23" cy="30" r="2.2" fill="#8e98b5"/><circle cx="41" cy="30" r="2.2" fill="#8e98b5"/>` +
      `<path d="M27 44 Q32 46 37 44" fill="none" stroke="#6c7591" stroke-width="1.5"/>${hl}`;
  }

  function svgComp(spec) {
    const k = spec.kind || '';
    const fig = '<circle cx="32" cy="14" r="6" fill="#8f6bff"/><path d="M23 23 Q32 20 41 23 L39 42 L25 42 Z" fill="#657392"/><rect x="26" y="42" width="5" height="16" rx="2" fill="#424c6e"/><rect x="33" y="42" width="5" height="16" rx="2" fill="#424c6e"/>';
    if (has(k, ['closeup', 'close_eyes', 'extreme_lip'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="20" y="6" width="24" height="16" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.4"/>`;
    if (has(k, ['portrait', 'bust', 'frame_bust'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="17" y="5" width="30" height="26" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.4"/>`;
    if (has(k, ['upper_body', 'env_upper', 'counter'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="14" y="5" width="36" height="36" rx="3" fill="none" stroke="#00cdf9" stroke-width="2.4"/>`;
    if (has(k, ['cowboy', 'knee_up'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="13" y="5" width="38" height="46" rx="3" fill="none" stroke="#ffa214" stroke-width="2.4"/>`;
    if (has(k, ['full_body', 'chibi', 'seated_full', 'popout'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="12" y="4" width="40" height="56" rx="3" fill="none" stroke="#5ac54f" stroke-width="2.4"/>`;
    if (has(k, ['wide', 'lonely_back'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><g transform="translate(18,16) scale(0.45)">${fig}</g><rect x="5" y="5" width="54" height="54" rx="4" fill="none" stroke="#00cdf9" stroke-width="2"/>`;
    if (has(k, ['2chars', 'familiar'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="22" cy="22" r="7" fill="#8f6bff"/><rect x="15" y="31" width="14" height="22" rx="4" fill="#657392"/><circle cx="43" cy="25" r="6" fill="#00cdf9"/><rect x="37" y="33" width="12" height="20" rx="4" fill="#4f6c8a"/>`;
    if (has(k, ['three_views', 'expr_sheet', 'breakdown', 'front_back'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><rect x="5" y="10" width="16" height="44" rx="3" fill="none" stroke="#00cdf9" stroke-width="1.8"/><rect x="24" y="10" width="16" height="44" rx="3" fill="none" stroke="#8f6bff" stroke-width="1.8"/><rect x="43" y="10" width="16" height="44" rx="3" fill="none" stroke="#5ac54f" stroke-width="1.8"/>`;
    if (has(k, ['rule_of_thirds'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M22 6 V58 M42 6 V58 M6 22 H58 M6 42 H58" stroke="#ffa214" stroke-width="1.4" stroke-dasharray="3 2"/><circle cx="42" cy="22" r="4" fill="#00cdf9"/>`;
    if (has(k, ['golden_spiral', 's_curve'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M10 52 C10 14, 54 10, 54 32 C54 46, 36 48, 34 36 C33 28, 42 26, 42 32" fill="none" stroke="#ffa214" stroke-width="2.4" stroke-linecap="round"/>`;
    if (has(k, ['triangle'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><polygon points="32,10 54,54 10,54" fill="rgba(143,107,255,0.22)" stroke="#ffa214" stroke-width="2.2"/>`;
    if (has(k, ['diagonal', 'dutch', 'dynamic', 'running'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><g transform="rotate(-14 32 32)"><rect x="12" y="14" width="40" height="36" rx="4" fill="none" stroke="#ffa214" stroke-width="2.2"/><line x1="12" y1="50" x2="52" y2="14" stroke="#00cdf9" stroke-width="2"/></g>`;
    if (has(k, ['from_above', 'birds_eye', 'topdown'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="14" cy="14" r="6" fill="#ffa214"/><path d="M21 20 L42 39" stroke="#00cdf9" stroke-width="2.4" stroke-dasharray="4 2"/><circle cx="48" cy="46" r="9" fill="#8f6bff"/>`;
    if (has(k, ['from_below', 'worms_eye', 'shoes_up', 'low_horizon'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="14" cy="50" r="6" fill="#ffa214"/><path d="M21 44 L42 25" stroke="#00cdf9" stroke-width="2.4" stroke-dasharray="4 2"/><circle cx="48" cy="18" r="9" fill="#8f6bff"/>`;
    if (has(k, ['tarot', 'medallion'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="32" r="22" fill="none" stroke="#ffa214" stroke-width="2.2"/><circle cx="32" cy="26" r="7" fill="#8f6bff"/><path d="M21 46 Q32 34 43 46" fill="#657392"/>`;
    if (has(k, ['mirror', 'reflection'])) return `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="20" cy="24" r="7" fill="#8f6bff"/><line x1="32" y1="8" x2="32" y2="56" stroke="#00cdf9" stroke-width="2" stroke-dasharray="3 2"/><circle cx="44" cy="24" r="7" fill="#8f6bff" opacity="0.45"/>`;
    return `<rect width="64" height="64" rx="10" fill="#181a24"/>${fig}<rect x="8" y="8" width="48" height="48" rx="4" fill="none" stroke="#8f6bff" stroke-width="1.8" stroke-dasharray="4 3"/>`;
  }

  function svgLight(spec) {
    const k = spec.kind || '';
    let sun = '<circle cx="14" cy="14" r="6" fill="#ffeb57"/><path d="M20 20 L28 28" stroke="#ffeb57" stroke-width="2"/>';
    let sphere = '<circle cx="36" cy="36" r="15" fill="#2c334a"/><path d="M25 26 A15 15 0 0 1 46 25 L26 47 A15 15 0 0 1 25 26 Z" fill="#f6ca9f"/>';
    if (has(k, ['rim', 'silhouette', 'moon_rim', 'dual_rim'])) {
      sun = '';
      sphere = `<circle cx="32" cy="32" r="18" fill="#151722" stroke="${has(k, ['silhouette']) ? '#ffa214' : '#0cf1ff'}" stroke-width="3.4"/>`;
    } else if (has(k, ['dual', 'warm_cool', 'neon', 'dawn', 'aurora'])) {
      sun = '<circle cx="11" cy="32" r="5" fill="#ffa214"/><circle cx="53" cy="32" r="5" fill="#0cf1ff"/>';
      sphere = '<circle cx="32" cy="32" r="15" fill="#2a2f4e"/><path d="M17 32 A15 15 0 0 1 32 17 L32 47 A15 15 0 0 1 17 32 Z" fill="#ffa214" opacity="0.85"/><path d="M47 32 A15 15 0 0 0 32 17 L32 47 A15 15 0 0 0 47 32 Z" fill="#0cf1ff" opacity="0.72"/>';
    } else if (has(k, ['rembrandt', 'split', 'chiaroscuro'])) {
      sun = '';
      sphere = '<circle cx="32" cy="32" r="18" fill="#1e2233"/><path d="M14 32 A18 18 0 0 1 32 14 L32 50 A18 18 0 0 1 14 32 Z" fill="#f6ca9f"/><polygon points="37,31 44,31 40,39" fill="#f6ca9f"/>';
    } else if (has(k, ['underlight', 'candle', 'firelight', 'campfire'])) {
      sun = '<circle cx="32" cy="54" r="6" fill="#ff9436"/>';
      sphere = '<circle cx="32" cy="28" r="15" fill="#242736"/><path d="M19 34 A15 15 0 0 0 45 34 Q32 28 19 34 Z" fill="#ffae42"/>';
    } else if (has(k, ['moonlight', 'abyssal', 'snowy'])) {
      sun = '<circle cx="48" cy="14" r="6" fill="#b8dcff"/>';
      sphere = '<circle cx="30" cy="36" r="15" fill="#1c2742"/><path d="M30 21 A15 15 0 0 1 45 36 L30 51 A15 15 0 0 1 30 21 Z" fill="#9cd3ff" opacity="0.75"/>';
    } else if (has(k, ['magic', 'wisp', 'starry'])) {
      sun = '<circle cx="16" cy="18" r="3" fill="#63f5b8"/><circle cx="50" cy="16" r="2.5" fill="#b388ff"/><circle cx="48" cy="48" r="3" fill="#00cdf9"/>';
      sphere = '<circle cx="32" cy="32" r="14" fill="#261f42" stroke="#9e7bff" stroke-width="2.2"/>';
    } else if (has(k, ['venetian', 'dappled', 'caustics', 'stained'])) {
      sun = '';
      sphere = '<rect x="10" y="10" width="44" height="44" rx="8" fill="#242a3d"/><path d="M10 20 L54 14 M10 32 L54 26 M10 44 L54 38" stroke="#ffd166" stroke-width="4" opacity="0.8"/>';
    }
    return `<rect width="64" height="64" rx="10" fill="#141722"/>${sun}${sphere}`;
  }

  function svgRender(spec) {
    const k = spec.kind || '';
    if (has(k, ['chroma'])) return '<rect x="4" y="4" width="56" height="56" rx="9" fill="#00b140"/><circle cx="32" cy="26" r="9" fill="#181a24"/><path d="M20 52 Q32 36 44 52 Z" fill="#181a24"/>';
    if (has(k, ['clean_bg'])) return '<rect x="4" y="4" width="56" height="56" rx="9" fill="#d9dde6"/><circle cx="32" cy="26" r="9" fill="#5e6880"/><path d="M20 52 Q32 36 44 52 Z" fill="#5e6880"/>';
    if (has(k, ['three_value'])) return '<rect x="4" y="4" width="19" height="56" rx="4" fill="#181a24"/><rect x="23" y="4" width="18" height="56" fill="#7c8599"/><rect x="41" y="4" width="19" height="56" rx="4" fill="#edf0f5"/>';
    if (has(k, ['endesga', 'palette_harmony'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><rect x="8" y="12" width="12" height="40" rx="3" fill="#2a2f4e"/><rect x="22" y="12" width="12" height="40" rx="3" fill="#8f6bff"/><rect x="36" y="12" width="10" height="40" rx="3" fill="#ffa214"/><rect x="48" y="12" width="8" height="40" rx="3" fill="#00cdf9"/>';
    if (has(k, ['hibit', 'lowres', 'pixel'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><rect x="12" y="12" width="12" height="12" fill="#8f6bff"/><rect x="26" y="12" width="12" height="12" fill="#00cdf9"/><rect x="40" y="12" width="12" height="12" fill="#ffa214"/><rect x="12" y="26" width="12" height="12" fill="#5ac54f"/><rect x="26" y="26" width="12" height="12" fill="#f68187"/><rect x="40" y="26" width="12" height="12" fill="#8f6bff"/><rect x="26" y="40" width="12" height="12" fill="#eef1f7"/>';
    if (has(k, ['cel'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="32" r="20" fill="#7c63e6"/><path d="M32 12 A20 20 0 0 1 32 52 Q24 32 32 12 Z" fill="#3b2f78"/><circle cx="24" cy="24" r="4" fill="#fff" opacity="0.8"/>';
    if (has(k, ['watercolor', 'ink_wash'])) return '<rect width="64" height="64" rx="10" fill="#f3eee6"/><circle cx="26" cy="30" r="15" fill="#7baad9" opacity="0.55"/><circle cx="38" cy="34" r="14" fill="#d989a6" opacity="0.5"/>';
    if (has(k, ['lineart', 'ink', 'sketch', 'pencil'])) return '<rect width="64" height="64" rx="10" fill="#f4f1ea"/><path d="M14 48 C18 22, 42 14, 50 22 C44 36, 30 48, 14 48 Z" fill="none" stroke="#222" stroke-width="2.4"/><path d="M22 40 L38 24 M28 42 L42 28" stroke="#444" stroke-width="1.3"/>';
    const g = uid('rd');
    return `<defs><radialGradient id="${g}" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#f6ca9f"/><stop offset="60%" stop-color="#8f6bff"/><stop offset="100%" stop-color="#232842"/></radialGradient></defs><rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="32" r="20" fill="url(#${g})"/>`;
  }

  function svgSkin(spec) {
    const [c1, c2, c3] = spec.colors || ['#f5dfd2', '#d9b5a0', '#a67e68'];
    const g = uid('sk');
    return `<defs><radialGradient id="${g}" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="${escapeHtml(c1)}"/><stop offset="65%" stop-color="${escapeHtml(c2)}"/><stop offset="100%" stop-color="${escapeHtml(c3)}"/></radialGradient></defs>` +
      `<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="32" r="22" fill="url(#${g})" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>`;
  }

  function svgBody(spec) {
    const k = spec.kind || '';
    if (has(k, ['petite', 'chubby', 'soft_chubby'])) {
      return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="19" r="9" fill="#8f6bff"/><path d="M21 30 Q32 27 43 30 L45 48 L19 48 Z" fill="#657392"/><rect x="23" y="48" width="7" height="10" rx="3" fill="#424c6e"/><rect x="34" y="48" width="7" height="10" rx="3" fill="#424c6e"/>';
    }
    if (has(k, ['muscular', 'broad', 'rugged', 'toned'])) {
      return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="13" r="6" fill="#ffa214"/><path d="M15 21 L49 21 L42 40 L22 40 Z" fill="#657392"/><rect x="23" y="40" width="7" height="19" rx="3" fill="#424c6e"/><rect x="34" y="40" width="7" height="19" rx="3" fill="#424c6e"/>';
    }
    if (has(k, ['hands'])) {
      return '<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M24 54 L24 30 M29 54 L29 18 M34 54 L34 15 M39 54 L39 20 M44 48 L47 32" stroke="#f6ca9f" stroke-width="3.2" stroke-linecap="round"/><rect x="22" y="34" width="22" height="18" rx="6" fill="#f6ca9f"/>';
    }
    return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="12" r="5.5" fill="#00cdf9"/><path d="M24 20 Q32 18 40 20 L38 38 L26 38 Z" fill="#657392"/><rect x="26" y="38" width="5" height="21" rx="2.5" fill="#424c6e"/><rect x="33" y="38" width="5" height="21" rx="2.5" fill="#424c6e"/>';
  }

  function svgRace(spec) {
    const k = spec.kind || '';
    if (has(k, ['wing', 'seraph'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M32 36 C24 14, 8 12, 8 28 C8 38, 18 44, 30 44 Z M32 36 C40 14, 56 12, 56 28 C56 38, 46 44, 34 44 Z" fill="#a88cff" stroke="#eef1f7" stroke-width="1.4"/>';
    if (has(k, ['horn', 'antler'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="40" r="12" fill="#3a4159"/><path d="M22 33 C14 26, 12 14, 22 10 C18 18, 22 24, 27 29 Z M42 33 C50 26, 52 14, 42 10 C46 18, 42 24, 37 29 Z" fill="#e0a246"/>';
    if (has(k, ['elf'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="34" r="14" fill="#3a4159"/><polygon points="18,30 4,22 18,39" fill="#f6ca9f"/><polygon points="46,30 60,22 46,39" fill="#f6ca9f"/>';
    if (has(k, ['halo'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><ellipse cx="32" cy="18" rx="18" ry="6" fill="none" stroke="#ffeb57" stroke-width="3"/><circle cx="32" cy="40" r="12" fill="#4e5878"/>';
    if (has(k, ['tail', 'mermaid'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M16 48 C16 26, 36 22, 46 14 C50 26, 42 46, 22 52 Z" fill="#00cdf9" stroke="#eef1f7" stroke-width="1.4"/>';
    if (has(k, ['fang', 'vampire'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><path d="M14 28 Q32 42 50 28" fill="none" stroke="#e45764" stroke-width="3"/><polygon points="22,31 25,43 28,33" fill="#ffffff"/><polygon points="42,31 39,43 36,33" fill="#ffffff"/>';
    if (has(k, ['prosthetic', 'doll', 'windup'])) return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="32" r="14" fill="none" stroke="#ffa214" stroke-width="3.5" stroke-dasharray="6 4"/><circle cx="32" cy="32" r="6" fill="#ffa214"/>';
    return '<rect width="64" height="64" rx="10" fill="#181a24"/><circle cx="32" cy="38" r="13" fill="#3a4159"/><polygon points="19,30 16,12 29,26" fill="#f68187"/><polygon points="45,30 48,12 35,26" fill="#f68187"/>';
  }

  function svgRole(spec) {
    const k = spec.kind || '';
    const bg = spec.sub === 'body_roles_tavern' ? '#242038' : '#1b2238';
    const acc = spec.sub === 'body_roles_tavern' ? '#ffa214' : '#8f6bff';
    let glyph = '<polygon points="32,12 37,26 52,26 40,35 44,50 32,41 20,50 24,35 12,26 27,26" fill="' + acc + '"/>';
    if (has(k, ['chef', 'apprentice', 'jolly'])) glyph = '<path d="M18 32 C14 22, 22 14, 32 16 C42 14, 50 22, 46 32 Z" fill="#eef1f7"/><rect x="20" y="32" width="24" height="14" rx="2" fill="' + acc + '"/>';
    else if (has(k, ['alchemist', 'healer', 'mixologist'])) glyph = '<path d="M27 14 H37 V24 L47 46 A4 4 0 0 1 43 52 H21 A4 4 0 0 1 17 46 L27 24 Z" fill="' + acc + '" stroke="#eef1f7" stroke-width="1.6"/>';
    else if (has(k, ['witch', 'archmage', 'fortune'])) glyph = '<polygon points="32,10 48,42 16,42" fill="#4f3d8a" stroke="' + acc + '" stroke-width="2"/><ellipse cx="32" cy="43" rx="22" ry="5" fill="#4f3d8a" stroke="' + acc + '" stroke-width="2"/>';
    else if (has(k, ['knight', 'hunter', 'assassin', 'blade'])) glyph = '<path d="M32 10 L36 38 L28 38 Z" fill="#dce4f2"/><rect x="22" y="38" width="20" height="4" rx="2" fill="' + acc + '"/><rect x="30" y="42" width="4" height="10" fill="' + acc + '"/>';
    else if (has(k, ['noble', 'prince', 'vampire', 'countess'])) glyph = '<path d="M14 44 L18 20 L27 32 L32 16 L37 32 L46 20 L50 44 Z" fill="' + acc + '" stroke="#ffeb57" stroke-width="1.5"/>';
    else if (has(k, ['scholar', 'bard', 'butler', 'gourmet', 'appraiser'])) glyph = '<rect x="16" y="14" width="32" height="36" rx="4" fill="' + acc + '" stroke="#eef1f7" stroke-width="1.6"/><line x1="24" y1="24" x2="40" y2="24" stroke="#eef1f7" stroke-width="2"/><line x1="24" y1="32" x2="40" y2="32" stroke="#eef1f7" stroke-width="2"/>';
    return `<rect width="64" height="64" rx="10" fill="${bg}" stroke="rgba(255,255,255,0.16)"/>${glyph}`;
  }

  function svgPose(spec) {
    const k = spec.kind || '';
    const acc = spec.sub === 'act_combat' ? '#e45764' : spec.sub === 'act_tavern' ? '#ffa214' : spec.sub === 'act_grace' ? '#b88cff' : '#00cdf9';
    let arms = 'M16 32 L32 24 L48 32';
    let legs = 'M27 42 L23 58 M37 42 L41 58';
    let prop = '';
    if (has(k, ['tray', 'plate', 'cup', 'tea', 'coffee', 'cocktail', 'potion', 'lantern'])) {
      arms = 'M18 34 L32 25 L48 22';
      prop = '<rect x="42" y="16" width="14" height="4" rx="2" fill="' + acc + '"/><circle cx="49" cy="13" r="3" fill="#ffeb57"/>';
    } else if (has(k, ['sword', 'blade', 'staff', 'dagger', 'bow', 'flintlock', 'broom', 'umbrella'])) {
      arms = 'M18 30 L32 24 L46 20';
      prop = '<line x1="40" y1="48" x2="54" y2="10" stroke="' + acc + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (has(k, ['magic', 'spell', 'blast', 'prayer', 'shield'])) {
      arms = 'M16 26 L32 24 L48 26';
      prop = '<circle cx="49" cy="24" r="6" fill="none" stroke="' + acc + '" stroke-width="2"/>';
    } else if (has(k, ['sit', 'seated', 'chair', 'kneel', 'stool', 'throne', 'window'])) {
      legs = 'M28 42 L42 42 L42 56 M34 42 L46 46 L44 58';
    } else if (has(k, ['wave', 'stretch', 'embrace'])) {
      arms = 'M14 18 L32 25 L50 18';
    }
    return `<rect width="64" height="64" rx="10" fill="#181a24"/>` +
      `<circle cx="32" cy="14" r="5.5" fill="${acc}"/>` +
      `<line x1="32" y1="20" x2="32" y2="42" stroke="#dce4f2" stroke-width="3.5" stroke-linecap="round"/>` +
      `<path d="${arms}" fill="none" stroke="#dce4f2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${legs}" fill="none" stroke="#9aa6c4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${prop}`;
  }

  function svgNeg(spec) {
    const k = spec.kind || '';
    let sym = '<circle cx="32" cy="32" r="10" fill="#7c8599"/>';
    if (has(k, ['hand', 'palm'])) sym = '<rect x="24" y="26" width="16" height="14" rx="4" fill="#9aa6c4"/><path d="M26 26 V18 M30 26 V16 M34 26 V16 M38 26 V18" stroke="#9aa6c4" stroke-width="2.2" stroke-linecap="round"/>';
    else if (has(k, ['text', 'watermark', 'sign', 'letterbox'])) sym = '<rect x="16" y="24" width="32" height="16" rx="3" fill="#464d63"/><line x1="20" y1="30" x2="44" y2="30" stroke="#c8d0e2" stroke-width="2"/><line x1="20" y1="35" x2="36" y2="35" stroke="#c8d0e2" stroke-width="2"/>';
    else if (has(k, ['ear', 'eye', 'face', 'nose', 'teeth', 'smile', 'stare'])) sym = '<circle cx="32" cy="32" r="13" fill="#464d63"/><circle cx="27" cy="30" r="2.2" fill="#c8d0e2"/><circle cx="37" cy="30" r="2.2" fill="#c8d0e2"/>';
    return `<rect width="64" height="64" rx="10" fill="#24151a"/>${sym}` +
      `<circle cx="32" cy="32" r="22" fill="none" stroke="#e45764" stroke-width="3.5"/>` +
      `<line x1="17" y1="17" x2="47" y2="47" stroke="#e45764" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  function svgFallback(spec) {
    const acc = (spec && spec.accent) || '#8f6bff';
    const g = (spec && spec.group) || 'outfit_set';
    const path = g === 'hair'
      ? '<circle cx="32" cy="32" r="16" fill="' + acc + '" opacity="0.85"/><path d="M16 32 C16 14, 48 14, 48 32 C48 48, 42 54, 38 54 L26 54 C22 54, 16 48, 16 32 Z" fill="' + acc + '"/>'
      : g === 'accessory'
        ? '<polygon points="32,12 46,32 32,52 18,32" fill="' + acc + '" opacity="0.85"/>'
        : '<path d="M22 14 L32 20 L42 14 L50 26 L42 30 L46 52 L18 52 L22 30 L14 26 Z" fill="' + acc + '" opacity="0.85"/>';
    return `<rect width="64" height="64" rx="10" fill="#181a24"/>${path}`;
  }

  function buildCoreSvg(item, spec) {
    const s = spec || (item && item.visual) || {};
    const mode = s.mode || (item && item.swatch ? 'hair_color' : item && item.svgKind ? 'comp' : 'render');
    switch (mode) {
      case 'hair_color': return svgHairColor(s);
      case 'hair_multi': return svgHairMulti(s);
      case 'fabric': return svgFabric(s);
      case 'pattern': return svgPattern(s);
      case 'combo': return svgCombo(s);
      case 'eye_color': return svgEyeColor(s);
      case 'eye_shape': return svgEyeShape(s);
      case 'expr': return svgExpr(s);
      case 'mark': return svgMark(s);
      case 'comp': return svgComp(s);
      case 'light': return svgLight(s);
      case 'render': return svgRender(s);
      case 'skin': return svgSkin(s);
      case 'body': return svgBody(s);
      case 'race': return svgRace(s);
      case 'role': return svgRole(s);
      case 'pose': return svgPose(s);
      case 'neg': return svgNeg(s);
      case 'fallback_silhouette': return svgFallback(s);
      default: return svgRender(s);
    }
  }

  function renderVisualThumb(item, spec) {
    return wrapSvg(buildCoreSvg(item, spec), false);
  }

  function renderVisualLarge(item, spec) {
    if (item && item.svgKind) {
      const legacy = renderSvgGuide(item.svgKind);
      if (legacy) return legacy;
    }
    const caption = (item && (item.zh || item.en)) || '';
    return wrapSvg(buildCoreSvg(item, spec), true, caption);
  }

  function normalizeTag(raw) {
    return String(raw || '')
      .trim()
      .replace(/^[\{\[\(]+/, '')
      .replace(/[\}\]\)]+$/, '')
      .replace(/:\s*[0-9.]+$/, '')
      .replace(/\\([()])/g, '$1')
      .replace(/_/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function parsePromptTokens(text) {
    return String(text || '')
      .split(/[,，、\n;；]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  window.CPS_UTILS = {
    escapeHtml,
    renderSvgGuide,
    renderVisualThumb,
    renderVisualLarge,
    normalizeTag,
    parsePromptTokens,
  };
})();
