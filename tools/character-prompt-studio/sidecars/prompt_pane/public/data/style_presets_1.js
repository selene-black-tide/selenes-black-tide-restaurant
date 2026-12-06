(function () {
  window.PROMPT_STYLE_PRESETS_PARTS = window.PROMPT_STYLE_PRESETS_PARTS || [];
  const list = [];
  function st(id, name, enName, family, tags, sourceHint, desc, features, bestFor, pitfall, geminiTemplate, englishPrompt, negativePrompt, paletteHexes) {
    list.push({
      id, name, enName, family,
      tags: tags.split('|'),
      sourceHint, desc,
      features: features.split('|'),
      bestFor, pitfall, geminiTemplate, englishPrompt, negativePrompt,
      paletteHexes: paletteHexes.split('|')
    });
  }

  // ===== 家族 1：二次元与动画流派 (10 套) =====
  st('anime_cel', '现代日系赛璐璐', 'Modern Cel Shading', '二次元与动画', '赛璐璐|硬边阴影|清爽线稿', 'B站/社区经典动画教程',
    '传统日系 TV 动画质感，线稿干净利落、明暗色块硬边二分，色彩清澈不脏。',
    '清晰硬边阴影|干净黑色/深棕线稿|高通透度色彩', '日常立绘、角色定稿、需要后续降像素压色的原画',
    '避免混入复杂写实油画肌理，会破坏赛璐璐干爽感。',
    '现代日系赛璐璐动画插画风格，线条干净利落，采用清晰的硬边二分阴影与纯净高通透配色。画面主体为{{人物描述}}。光影清爽明快，整体呈现高品质动画原画质感。',
    'anime art style, cel shading, crisp hard-edged shadows, clean lineart, vibrant clean colors, anime key visual',
    '3d render, painterly blur, muddy colors, noisy texture, watermark, text',
    '#1a1932|#f6ca9f|#0098dc|#ffeb57|#ffffff');

  st('anime_semi_impasto', '商业手游伪厚涂', 'Game CG Semi-Impasto', '二次元与动画', '伪厚涂|半厚涂|手游立绘', 'B站二次元立绘高赞配方',
    '兼具二次元精致线稿与立体体积光影，皮肤过渡温润、材质反光高级，主流二次元大作标配。',
    '保留精致轮廓线|细腻体积光影|高级材质高光', '核心角色卡面、看板娘立绘、高颜值宣传图',
    '过渡色阶多，转像素画前记得先压色板。',
    '精致商业二次元手游伪厚涂立绘风格，兼具细腻手绘线稿与通透立体的体积光影，肤质柔润、服饰材质质感丰富。主体为{{人物描述}}。整体达到顶级游戏角色 CG 水准。',
    'polished anime game CG, semi-impasto, semi-realism, refined lineart, luminous lighting, smooth skin shading, rich fabric rendering',
    'flat amateur drawing, plastic 3d, lowres, blurry, bad hands, watermark',
    '#2a2f4e|#e69c69|#c85086|#edab50|#f9e6cf');

  st('anime_flat', '日系轻盈平涂插画', 'Flat Color Illustration', '二次元与动画', '平涂|极简阴影|时尚插画', 'B站扁平插画教程',
    '几乎去掉复杂渐变阴影，靠流畅优美的线条和大面积高级色块撑起画面，极度清爽现代。',
    '极简平涂色块|流畅优雅外轮廓|低噪点高可读性', '清爽 UI 角色、轻小说封面、色板高度受控的角色',
    '色块配色必须克制，否则缺少阴影容易显单薄。',
    '日系现代平涂插画风格，极简阴影处理，依靠流畅优美的手绘线条与和谐干净的固有色块塑造画面。主体为{{人物描述}}。构图轻盈清爽，极具平面设计美感。',
    'flat color anime illustration, minimal shading, clean bold lineart, stylish color blocking, crisp graphic aesthetic',
    'heavy shading, realistic 3d, cluttered texture, photorealistic, text',
    '#131313|#f9e6cf|#ea323c|#00cdf9|#ffeb57');

  st('anime_vn_sprite', '视觉小说 / Galgame 全身立绘', 'Visual Novel Character Sprite', '二次元与动画', '立绘|对话窗口|纯色底', 'NAI/Gemini 游戏立绘标准',
    '专为游戏对话界面设计的标准角色立绘：正面/微侧、清晰五官、完整服装锚点与纯色简洁底。',
    '四分之三微侧站姿|纯净浅灰底便于抠图|服化道细节锁死', '模拟经营/AVG 对话角色、表情差分基底',
    '务必指定纯色背景，防止自带杂乱场景难抠图。',
    '高品质二次元视觉小说角色立绘风格，人物呈自然四分之三微侧站姿、神态生动，服装每处细节结构清晰。主体为{{人物描述}}。纯净浅灰色纯色背景，柔和均匀棚拍光，便于作为游戏角色立绘使用。',
    'visual novel sprite, anime character standing art, clean silhouette, simple light gray background, even studio lighting, detailed costume',
    'busy background, cropped head, extreme perspective, text, watermark',
    '#c7cfdd|#f6ca9f|#424c6e|#bf6f4a|#ffffff');

  st('anime_otome', '乙女向华丽唯美立绘', 'Otome Game Gorgeous Style', '二次元与动画', '乙女向|唯美|精致五官', '女性向手游立绘配方',
    '极致雕琢眉眼、睫毛与柔美光晕，色调偏浪漫粉紫、香槟金或夜蓝，心动氛围拉满。',
    '极致眼部细节|柔光发丝透光|浪漫贵族色调', '高颜值男/女贵宾、优雅执事、剧情心动 CG',
    '注意避免过度磨皮导致脸部塑料感。',
    '华丽唯美的乙女游戏角色插画风格，眉眼与睫毛极度精致，发丝透出柔和浪漫光晕，氛围高贵迷人。主体为{{人物描述}}。柔和电影级柔光与微尘光斑点缀。',
    'otome game illustration style, gorgeous bishounen or bishoujo, intricate sparkling eyes, soft romantic lighting, delicate hair strands, floral elegance',
    'rough sketch, harsh ugly shadows, plastic skin, distorted face, watermark',
    '#3b1443|#fdd2ed|#edab50|#f9e6cf|#657392');

  st('anime_shoujo', '经典少女漫唯美风', 'Classic Shoujo Manga', '二次元与动画', '少女漫|星光大眼|花瓣氛围', '经典日漫风格教程',
    '纤细柔和的线条、星辰闪烁的大眼睛，辅以柔和花瓣、蕾丝装饰与轻盈梦幻氛围。',
    '纤细轻盈线稿|闪烁星芒眼眸|花瓣与光晕装饰', '温柔少女、浪漫约会、童话/幻想系主角',
    '男性硬汉或暗黑老猎人不适合此风格。',
    '经典日系唯美少女漫画彩插风格，线条纤细轻盈，双眸闪烁清澈星光，画面弥漫柔和浪漫的花瓣与微光氛围。主体为{{人物描述}}。色彩清新通透，充满梦境般的少女感。',
    'shoujo manga color illustration, delicate fine lineart, sparkly expressive eyes, dreamy pastel glow, floating petals, romantic aesthetic',
    'thick harsh lines, dark gritty gore, 3d cgi, stiff pose, watermark',
    '#fdd2ed|#f68187|#ffeb57|#94fdff|#ffffff');

  st('anime_shonen', '热血少年漫张力风', 'Dynamic Shonen Manga', '二次元与动画', '少年漫|锐利线条|动态冲击', 'B站战斗漫画风格配方',
    '锐利有爆发力的粗细线稿、强动态姿势与速度线/气流特效，充满少年热血冲击力。',
    '锐利棱角线稿|强烈动态透视|气流与速度张力', '肉鸽战斗攻击卡面、猎人突击、热血冒险者',
    '日常静态立绘慎用，容易显得过度用力。',
    '热血少年漫画彩图风格，线稿锋利富有爆发力，阴影对比干脆利落，充满强烈动作张力与气流速度感。主体为{{人物描述}}。构图充满动感冲击力与鲜明色彩。',
    'shonen anime action style, sharp expressive lineart, intense dynamic pose, dramatic wind and action lines, bold high-contrast shading',
    'static stiff pose, soft blurry pastel, lifeless expression, bad hands',
    '#131313|#ff5000|#ffc825|#0098dc|#ffffff');

  st('anime_90s_retro', '90年代昭和复古赛璐璐', '90s Retro Anime Cel', '二次元与动画', '90年代|复古动漫|胶片颗粒', 'B站高赞复古动漫教程',
    '致敬 80–90 年代手绘赛璐璐动画电影，带细腻胶片颗粒、略褪色暖调与经典高光画法。',
    '复古胶片柔晕与颗粒|经典手绘赛璐璐色调|蓬松怀旧发型质感', '怀旧海报、复古酒馆氛围、City Pop 风格角色',
    '噪点颗粒较明显，若后续要转干净像素立绘请关闭颗粒感。',
    '1990年代经典日本手绘赛璐璐动画剧场版风格，带有柔和胶片颗粒、复古微褪色胶片色调与经典手绘高光。主体为{{人物描述}}。充满怀旧黄金年代动画美学与电影氛围。',
    '1990s retro anime screencap, vintage cel animation, subtle 35mm film grain, nostalgic faded colors, classic anime shading, soft halation',
    'modern glossy 3d, overly digital neon, sharp vector flat, watermark',
    '#2a2f4e|#e07438|#edab50|#92a1b9|#f9e6cf');

  st('anime_ghibli', '吉卜力手绘治愈风', 'Ghibli Hand-Drawn Style', '二次元与动画', '吉卜力|手绘治愈|温暖自然', '全网超高热度治愈风配方',
    '温暖质朴的手绘线条、柔和自然光影与充满生命力的烟火气息，治愈又耐看。',
    '朴实温暖手绘感|柔和自然光与清风|丰富生活烟火细节', '白天餐馆营业、魔法菜园、温馨人类客人与厨师',
    '暗黑哥特或冷酷反派角色用吉卜力风会削弱威慑力。',
    '吉卜力工作室风格手绘动画插画，笔触温暖质朴，光影柔和自然，充满清风、草木与美食的治愈烟火气息。主体为{{人物描述}}。色彩温润怀旧，饱含故事温度。',
    'Studio Ghibli inspired hand-drawn anime style, warm nostalgic atmosphere, soft natural sunlight, cozy painterly background, charming expressive character',
    'dark grimdark, harsh neon, glossy 3d cgi, overly sexualized, watermark',
    '#4d7722|#99e65f|#edab50|#0098dc|#f9e6cf');

  st('anime_shinkai', '新海诚极致光影通透风', 'Shinkai Luminous Style', '二次元与动画', '新海诚|极致光影|丁达尔光', 'B站光影壁纸级教程',
    '极致的逆光光晕、通透云彩反射与晶莹色彩，每一帧都像高预算动画电影壁纸。',
    '强烈通透逆光与光斑|高纯度晴空/黄昏色彩|极致材质反光细节', '宣传主视觉海报、浪漫黄昏或星空剧情 CG',
    '光效极炫，用来做基础角色设定图会干扰固有色判断。',
    '新海诚动画电影风格，极致通透的光影渲染、斜射的丁达尔光束与梦幻镜头光晕，色彩清澈绚丽。主体为{{人物描述}}。发丝与衣缘在逆光中熠熠生辉，呈现壁纸级电影质感。',
    'Makoto Shinkai inspired anime cinema style, breathtaking luminous lighting, volumetric sunbeams, sparkling lens flare, vibrant translucent colors, wallpaper quality',
    'flat dull lighting, muddy gray shadows, rough sketch, lowres, watermark',
    '#00396d|#00cdf9|#ffa214|#fdd2ed|#ffffff');

  // ===== 家族 2：游戏概念与像素风 (8 套) =====
  st('game_hibit_prep', '高密度像素二次元前置原画', 'Hi-Bit Pixel Prep Concept', '游戏概念与像素', '像素前置|清晰剪影|压色友好', '黑潮餐馆管线定制',
    '专为“AI出原画 → 降像素 → 压69色板”定制：轮廓锐利、色块分明、无杂乱雾气与废噪点。',
    '极清晰大剪影与色块|赛璐璐硬朗明暗阶梯|纯色底无边缘毛刺', '本项目所有角色原画、准备转像素精修的立绘',
    '绝对不要加胶片颗粒、强景深虚化或满屏飘花瓣。',
    '高密度像素二次元前置概念原画风格，线稿清晰果断，色彩按明度阶梯分区明确、色块干净利落，无杂乱噪点与过度模糊光晕。主体为{{人物描述}}。纯浅灰色背景，左上角柔和主光，极适合后续降像素与有限色板量化。',
    'clean anime character art prepared for hi-bit pixel art conversion, sharp crisp silhouette, distinct color blocks, controlled shading tiers, upper-left key light, plain light gray background',
    'film grain, lens flare, heavy bokeh, cluttered particles, muddy gradients, text',
    '#1a1932|#657392|#bf6f4a|#edab50|#f6ca9f');

  st('game_pixel_16bit', '16-bit 复古 RPG 像素角色', '16-Bit Retro Pixel Character', '游戏概念与像素', '16-bit|复古像素|RPG精灵', 'B站像素AI绘画教程',
    '经典 SNES/GBA 黄金时代像素角色感，清晰方形像素网格、高辨识度配色与硬朗像素描边。',
    '可见整齐像素点阵|经典16-bit限制色板|无抗锯齿硬边缘', '复古图标参考、Q版场景小人、怀旧像素立绘',
    '大模型偶尔出“伪像素（大小不一的模糊块）”，后续需用 PixelLab Unzoom 对齐网格。',
    '精致的16-bit复古奇幻RPG像素艺术风格，清晰整齐的像素颗粒网格、利落的深色像素描边与明快复古调色板。主体为{{人物描述}}。无模糊抗锯齿，呈现经典黄金年代掌机游戏角色美学。',
    '16-bit retro RPG pixel art character, crisp visible pixel grid, clean pixel outline, limited harmonious palette, sharp unblurred edges, classic video game sprite',
    'smooth vector, blurry anti-aliasing, realistic photo, 3d render, text',
    '#1b1b1b|#33984b|#ffa214|#ea323c|#f9e6cf');

  st('game_pixel_hibit', '32-bit Hi-Bit 精细街机像素立绘', '32-Bit Hi-Bit Pixel Portrait', '游戏概念与像素', 'Hi-bit|32位像素|精细像素立绘', '独立游戏高密度像素教程',
    '类似《猫头鹰男孩》《渎神》《八方旅人》级高密度像素，兼具二次元细腻造型与像素颗粒韵味。',
    '高密度细腻像素明暗|抖动(dithering)与色阶过渡|强烈独立游戏艺术感', '对话大立绘参考、卡面像素艺术定稿',
    '细节密度高，人物占比一定要大才看得清五官。',
    '高密度32-bit Hi-Bit独立游戏像素艺术立绘风格，兼具细腻二次元人物神态与精致像素点阵笔触，明暗色阶扎实、边缘利落。主体为{{人物描述}}。呈现顶级现代独立像素游戏美术水准。',
    'hi-bit 32-bit pixel art character portrait, indie game masterpiece, intricate pixel shading, crisp pixel clusters, expressive anime proportions, rich atmospheric palette',
    'blurry photo, smooth airbrush, 3d render, messy jpeg noise, watermark',
    '#0e071b|#424c6e|#93388f|#0cf1ff|#f6ca9f');

  st('game_fantasy_concept', '奇幻厚涂概念原画', 'Epic Fantasy Concept Art', '游戏概念与像素', '概念原画|厚涂|史诗RPG', 'ArtStation/B站原画教程',
    '专业游戏美术概念原画风，强笔触质感、精准材质区分（皮革/金属/织物）与电影级光影。',
    '扎实写实半厚涂结构|考究奇幻服装材质|电影级叙事打光', '世界观主视觉、重量级 NPC/BOSS 概念设计',
    '如果全项目是轻量二次元，厚涂原画需降噪后再统一画风。',
    '顶级奇幻RPG游戏概念原画风格，扎实有力的数字厚涂笔触，精准刻画皮革、织物与做旧金属材质，电影级戏剧光影。主体为{{人物描述}}。画面沉稳厚重，充满史诗奇幻沉浸感。',
    'high-end fantasy RPG character concept art, painterly digital oil, rich material rendering, dramatic cinematic lighting, intricate costume design, ArtStation aesthetic',
    'flat cartoon, amateur proportions, plastic gloss, text, watermark',
    '#1c121c|#5d2c28|#8a4836|#edab50|#c7cfdd');

  st('game_turnaround', '角色三视图标准设定集', 'Character Turnaround Sheet', '游戏概念与像素', '三视图|正侧背|标准像', 'Gemini/NAI 角色一致性必用',
    '同一角色正面、侧面、背面严格等高对齐排列，外加表情小图，是跨图一致性的最高锚点！',
    '正/侧/背严格等高对齐|无干扰纯浅灰底|均匀无死角照明', '新角色开画第一步（定标准像），之后全部拿它垫图',
    '务必用 16:9 横图比例，竖图塞不下三视图会挤变形。',
    '专业游戏角色三视图设定集（Character Design Sheet），横向等高并排展示同一角色的正面、侧面与背面全身像，旁附2~4个基础面部表情特写。主体为{{人物描述}}。纯浅灰色干净背景，均匀柔和棚拍光，服装结构前后严格一致，无任何文字标签。',
    'professional character turnaround reference sheet, three full-body views (front view, side view, back view) aligned at same height, consistent proportions and outfit details, clean flat light gray background, even studio lighting, no text',
    'inconsistent outfit, dramatic heavy shadows, busy background, text labels, watermark',
    '#c7cfdd|#657392|#3d3d3d|#f6ca9f|#ffffff');

  st('game_breakdown', '概念服装分层拆解图', 'Costume Breakdown Sheet', '游戏概念与像素', '服装拆解|设定图|配饰特写', 'Nano Banana/Gemini 热门设定玩法',
    '中央放置全身角色锚点，四周整齐陈列外套、内搭、武器、腰包与饰品分解细节。',
    '全身主体居中锚定|四周配饰道具清晰展开|极佳的美术交接参考', '与组员/Alvin 同步复杂服装设计细节时用',
    '道具不要写超过 5 样，否则小图挤成乱码。',
    '顶级游戏角色概念设定拆解图，画面中央放置角色完整全身立绘作为主视觉，四周留白整齐陈列该角色的帽子、饰品、手持道具与核心配饰特写。主体为{{人物描述}}。浅灰素雅背景，线条清晰利落，无杂乱文字。',
    'game character concept breakdown sheet, full-body character anchored in center, neatly arranged accessory and prop close-ups around margins, clean neutral background, crisp illustration, no text',
    'messy overlap, unreadable gibberish text, cluttered room, cropped character',
    '#f9e6cf|#bf6f4a|#424c6e|#272727|#ffffff');

  st('game_card_art', '肉鸽卡牌卡面插画', 'Roguelike Card Illustration', '游戏概念与像素', '卡面|肉鸽|动态聚焦', '卡牌游戏原画通用配方',
    '专为小尺寸卡牌框优化：人物主体居中大占比、强动作聚焦、四周留出 UI 数值与边框安全区。',
    '高对比强视觉中心|动作一秒读懂意图|边缘暗角留UI安全区', '《黑潮餐馆》肉鸽卡牌攻击/技能/角色卡面',
    '细节别堆在最底部和四角，那里会被卡牌文字栏盖住。',
    '奇幻卡牌肉鸽游戏卡面插画风格，画面中心视觉聚焦强烈、动作动态张力十足，四周边缘适度留白与微暗以适配卡牌边框与UI安全区。主体为{{人物描述}}。高对比清晰剪影，缩小至卡牌尺寸依然一眼看清。',
    'fantasy roguelike deckbuilder card illustration, strong central focal point, dynamic readable action silhouette, dark subtle vignette margins for card frame UI, rich atmospheric lighting',
    'cluttered tiny details at bottom edge, flat boring pose, text, card border frame',
    '#0e071b|#ea323c|#ffa214|#00cdf9|#f9e6cf');

  st('game_dungeon_portrait', '暗黑地下城像素/手绘肖像', 'Dark Dungeon RPG Portrait', '游戏概念与像素', '地下城|暗黑肖像|强明暗', '经典暗黑地牢/CRPG风',
    '粗粝有力的轮廓阴影、低饱和冷峻色盘与局部高光，自带硬核冒险与求生压迫感。',
    '强烈黑影块面造型|冷硬沧桑人物刻画|暗色调高情绪浓度', '地牢探索角色头像、硬核老猎人、高危异族',
    '不适合甜美治愈系角色。',
    '暗黑奇幻地下城RPG角色肖像风格，粗粝有力的黑影块面与硬朗线条，低饱和冷峻暗色调配一束聚焦侧光。主体为{{人物描述}}。充满硬核奇幻冒险的紧张感与人物厚重感。',
    'dark dungeon crawler RPG character portrait, bold ink shadows, gritty atmospheric shading, restrained muted palette, intense dramatic rim light, moody fantasy illustration',
    'bright cute pastel, cheerful cartoon, glossy plastic, cluttered text',
    '#131313|#391f21|#891e2b|#92a1b9|#edab50');

  // ===== 家族 3：暗黑、奇幻与神秘美学 (7 套) =====
  st('dark_gothic', '暗黑奇幻哥特风', 'Dark Fantasy Gothic', '暗黑与奇幻', '暗黑奇幻|哥特|神秘华丽', 'B站暗黑哥特热门配方',
    '黑、酒红、冷银与暗紫交织，融合蕾丝、月光、苍白肤色与深邃阴影，优雅又危险。',
    '维多利亚哥特华丽细节|冷白肤色与深沉暗影|神秘月夜氛围', '午夜异族贵宾、吸血鬼、暗黑魔女与黑潮主题',
    '别让画面全黑糊成一团，用银饰、瞳色或月光轮廓提亮。',
    '暗黑奇幻哥特艺术风格，深邃神秘的午夜氛围，苍白精致的肤色与黑紫、酒红华服形成强烈对比，细节富含古典蕾丝与暗银纹饰。主体为{{人物描述}}。清冷月光勾勒出迷人轮廓。',
    'dark fantasy gothic art style, Victorian gothic elegance, pale porcelain skin, intricate black lace and silver accents, dramatic moonlight shadows, mysterious moody atmosphere',
    'bright sunny pop, cheerful cartoon, plastic 3d, cluttered text, watermark',
    '#0e071b|#3b1443|#891e2b|#c7cfdd|#f6ca9f');

  st('dark_fairytale', '维多利亚暗黑童话瓷娃娃风', 'Dark Fairy Tale Doll', '暗黑与奇幻', '暗黑童话|瓷娃娃|诡谲优美', 'B站暗黑童话高人气模板',
    '宛如古董人偶与格林黑童话的结合，冷灰低饱和色调、精致脆弱的质感与微微诡异的童趣。',
    '古董人偶精致脆弱感|低饱和冷灰森林调|细腻童话绘本笔触', '神秘小女孩异客、人偶系侍者、诡异午夜支线',
    '控制好分寸，偏“神秘幽美”而非血腥恐怖。',
    '维多利亚暗黑童话插画风格，带有古董瓷娃娃般的精致脆弱美感，低饱和冷灰与暗墨绿色调，融合细腻绘本笔触与神秘幽微的戏剧光影。主体为{{人物描述}}。优雅、孤寂而略带诡谲童话氛围。',
    'dark fairy tale illustration, antique porcelain doll aesthetic, muted cold color palette, eerie gothic storybook atmosphere, intricate vintage clothing, dramatic soft shadows',
    'gore, ugly horror monster, bright neon pop, 3d cgi, watermark',
    '#1c121c|#424c6e|#92a1b9|#c85086|#f9e6cf');

  st('dark_tarot', '塔罗牌神秘学镶边风', 'Arcane Tarot Card Style', '暗黑与奇幻', '塔罗牌|神秘学|对称装饰', 'B站塔罗风爆款模板',
    '居中庄严对称的人物构图，辅以金色星月符号、植物藤蔓与古典神秘学纹样装饰。',
    '居中神圣对称构图|细腻金线星月纹饰|古典版画与插画结合', '月神塞勒涅主题、占卜师、高稀有度金卡卡面',
    '提示词里明确不要乱码罗马数字和假文字。',
    '古典神秘学塔罗牌插画风格，庄重平衡的居中对称构图，人物四周环绕精致纤细的金色新月、星辰与古典植物藤蔓装饰线条。主体为{{人物描述}}。深蓝黑与复古暗金配色，典雅神秘，画面无任何文字与数字。',
    'ornate arcane tarot card illustration style, symmetrical centered composition, delicate gold foil moon and botanical filigree motifs, deep midnight blue and antique gold palette, mystical elegance, no text, no numbers',
    'gibberish text, messy letters, asymmetric clutter, modern photo, watermark',
    '#0e071b|#1a1932|#edab50|#93388f|#f9e6cf');

  st('dark_stained_glass', '教堂彩绘玻璃窗风', 'Stained Glass Window', '暗黑与奇幻', '彩窗|宝石色块|铅条分割', 'B站特殊材质热门配方',
    '粗重黑色铅条勾勒人物与光晕，内部填充红宝石、钴蓝、琥珀金般剔透发光的彩色玻璃片。',
    '黑色铅条几何分割|剔透宝石背光质感|浓烈宗教史诗氛围', '神圣传说角色、片头过场、特别典藏版卡面',
    '五官线条要写明保持优雅清晰，防止铅条把脸切碎。',
    '中世纪大教堂彩色玻璃窗艺术风格，粗细得当的黑色铅条勾勒出优雅清晰的人物面容与服饰，色块如蓝宝石、红宝石与琥珀般剔透发光，阳光穿透玻璃散发神圣辉光。主体为{{人物描述}}。',
    'medieval cathedral stained glass window style, bold dark leaded glass outlines, luminous translucent jewel tones of sapphire crimson and amber gold, backlit sacred glow, graceful facial features',
    'shattered messy face, muddy opaque gray, photo realism, text, watermark',
    '#131313|#0069aa|#ea323c|#ffc825|#93388f');

  st('dark_yandere', '病娇心理惊悚动漫风', 'Psychological Yandere Anime', '暗黑与奇幻', '病娇|阴郁高对比|戏剧眼神', '二次元细分流派常用',
    '极强的高光阴影反差、失去高光的失神双眸与微微泛红的脸颊，呈现危险偏执的戏剧张力。',
    '强烈额头阴影压眼|高对比心理惊悚氛围|危险又迷人的反差神情', '特殊反派客人、黑化差分、悬疑剧情节点',
    '只适合特定剧情角色，日常迎客不要误套。',
    '日系心理惊悚暗黑动漫风格，强烈的戏剧阴影笼罩眉宇，眼神深邃偏执、明暗对比极具张力，冷色调背景衬托人物微妙泛红的脸颊。主体为{{人物描述}}。氛围紧张神秘、极具故事压迫感。',
    'dark psychological anime style, dramatic forehead shadow, intense obsessive gaze, subtle blush, stark high-contrast lighting, moody desaturated colors with crimson accent',
    'cheerful bright comedy, chibi cute, blurry lowres, bad anatomy, watermark',
    '#131313|#2a2f4e|#c42430|#f68187|#c7cfdd');

  st('dark_steampunk', '蒸汽朋克维多利亚风', 'Victorian Steampunk', '暗黑与奇幻', '蒸汽朋克|黄铜齿轮|维多利亚', 'B站经典题材配方',
    '维多利亚时代剪裁融合黄铜齿轮、皮革绑带、暖褐蒸汽雾气与精密仪表美学。',
    '做旧黄铜与焦糖皮革|维多利亚精致剪裁|暖棕工业蒸汽氛围', '炼金工坊机械师、飞艇商人、蒸汽发明家',
    '别把齿轮糊满脸，集中在护目镜、怀表和肩扣上最精致。',
    '维多利亚蒸汽朋克奇幻插画风格，温暖复古的焦糖棕与做旧黄铜色调，精致皮革与精密黄铜机械饰件交相辉映，空气中弥漫柔和暖光与淡薄蒸汽。主体为{{人物描述}}。细节考究、复古工业美学拉满。',
    'Victorian steampunk character illustration, aged brass gears and leather craftsmanship, warm sepia and amber atmospheric glow, subtle drifting steam, intricate retro-futuristic costume design',
    'modern plastic sci-fi, neon cyber, flat vector, messy deformed machinery, text',
    '#391f21|#8a4836|#bf6f4a|#edab50|#f9e6cf');

  st('dark_high_fantasy', '欧式高魔奇幻史诗插画', 'High Fantasy Epic Art', '暗黑与奇幻', '高魔奇幻|魔法粒子|史诗插画', 'RPG角色通用史诗配方',
    '华丽精致的奇幻服饰、漂浮魔法粒子与宏大光影，充满经典奇幻小说封面与桌游原画魅力。',
    '华丽奇幻纹章与法术光|大气史诗构图|精致人物与环境交融', '高阶精灵、王国骑士、史诗级重要 NPC',
    '元素容易贪多，锁定一种主导魔法色（如青光或金光）。',
    '宏大华丽的欧式高魔奇幻插画风格，服饰纹饰考究精致，柔和漂浮的魔法微光粒子点亮人物轮廓，光影大气富有史诗感。主体为{{人物描述}}。整体达到奇幻小说精装封面级插画水准。',
    'epic high fantasy character illustration, intricate ornate fantasy costume, subtle floating magical embers, grand atmospheric lighting, rich painterly detail, book cover art quality',
    'modern clothing, sci-fi guns, flat clip art, bad hands, watermark',
    '#0c2e44|#0098dc|#edab50|#93388f|#f9e6cf');

  window.PROMPT_STYLE_PRESETS_PARTS.push(list);
})();
