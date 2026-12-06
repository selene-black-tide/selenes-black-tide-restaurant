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

  // ===== 家族 4：传统手绘与美术媒介 (8 套) =====
  st('trad_watercolor', '透明水彩晕染手绘风', 'Transparent Watercolor', '传统手绘与媒介', '水彩|晕染|纸纹手绘', 'B站手绘水彩热门配方',
    '边缘带有自然水痕扩散与细腻冷压水彩纸肌理，通透轻盈、充满艺术画册温度。',
    '透明水渍晕染边缘|细腻水彩纸肌理|柔美通透叠色', '文艺角色、温柔治愈剧情、森林精灵与花草主题',
    '过度湿画法容易糊掉五官，记得注明“面部线稿保持清晰”。',
    '精致手绘透明水彩插画风格，细腻水彩纸肌理，边缘带有自然柔和的水痕晕染与通透色彩过渡，人物五官线条保持清晰秀气。主体为{{人物描述}}。氛围轻盈温柔、充满手绘诗意。',
    'delicate hand-painted watercolor character illustration, translucent watercolor washes, soft water bloom edges, cold-pressed paper texture, fine ink linework on face, airy dreamy tones',
    'glossy 3d, harsh neon, heavy opaque digital airbrush, muddy dark blobs, text',
    '#94fdff|#fdd2ed|#edab50|#5ac54f|#f9e6cf');

  st('trad_storybook', '温暖儿童绘本 / 故事书插画', 'Cozy Storybook Illustration', '传统手绘与媒介', '绘本|故事书|温馨童趣', 'B站绘本风高赞模板',
    '融合水彩与柔和彩铅的手绘故事书质感，线条圆润亲和、色调暖融融充满童话烟火气。',
    '温暖手绘故事书笔触|柔和圆润造型语言|治愈暖调光影', '童话风客人、厨师回忆、温馨餐馆过场插画',
    '暗黑恐怖或冷峻成人写实题材不适合绘本风。',
    '温暖迷人的欧洲古典童话绘本插画风格，结合柔和淡彩水彩与细腻手绘彩铅肌理，笔触亲切圆润、色彩温馨治愈。主体为{{人物描述}}。宛如精装童话故事书中的角色插图。',
    'cozy children storybook illustration style, gentle watercolor and colored pencil blend, whimsical charming hand-drawn warmth, soft textured paper, inviting storybook atmosphere',
    'scary horror, sharp 3d cgi, cyber neon, overly edgy dark gore, watermark',
    '#bf6f4a|#edab50|#99e65f|#f6ca9f|#f9e6cf');

  st('trad_colored_pencil', '细腻彩铅叠色插画', 'Colored Pencil Drawing', '传统手绘与媒介', '彩铅|细腻排线|素雅手绘', '手绘媒介常用提示词',
    '清晰可见一层层细腻彩色铅笔排线与微微颗粒纸感，质感温柔清新、极具真实手绘感。',
    '细腻彩铅排线笔触|素描纸轻微肌理|自然清透叠色', '森系少女、设定草图上色、文艺头像',
    '大面积深黑背景不适合彩铅表现，浅米白纸底最出效果。',
    '细腻手绘彩色铅笔人物插画风格，柔和细腻的铅笔排线层层叠色，保留微微素描纸肌理与素雅浅米色纸底。主体为{{人物描述}}。神态自然生动，充满真实手工绘制的温度。',
    'delicate colored pencil character drawing, visible fine pencil hatching and soft layering, textured cream drawing paper, gentle hand-drawn shading, warm artistic charm',
    'digital airbrush, 3d render, glossy plastic, pitch black background, text',
    '#e69c69|#f68187|#6da52c|#657392|#f9e6cf');

  st('trad_pastel', '梦幻粉彩 / 色粉画风', 'Soft Chalk Pastel Art', '传统手绘与媒介', '粉彩|色粉|朦胧唯美', '传统画材教程常见风格',
    '粉质轻柔雾面、边界如云絮般柔和晕开，氛围梦幻浪漫又高级。',
    '雾面粉质柔和触感|梦幻朦胧柔焦边缘|粉嫩高级低对比色', '梦境角色、幽灵灵体、浪漫月夜少女',
    '轮廓较柔，需要清晰硬边做像素转换时不建议首选。',
    '梦幻唯美的手绘色粉粉彩人物画风格，柔和细腻的粉质颗粒与云雾般柔美的色彩晕染，光线温柔朦胧。主体为{{人物描述}}。整体色调柔和雅致，充满诗意梦境感。',
    'dreamy soft chalk pastel portrait illustration, velvety powdery texture, gentle blended edges, ethereal soft lighting, romantic muted pastel hues, fine art aesthetic',
    'harsh black outlines, sharp digital vector, glossy metallic 3d, text',
    '#fdd2ed|#ca52c9|#92a1b9|#f6ca9f|#ffffff');

  st('trad_oil', '古典厚涂油画（伦勃朗光）', 'Classical Oil Painting', '传统手绘与媒介', '油画|古典肖像|伦勃朗光', 'B站古典艺术教程',
    '博物馆级古典肖像油画质感，可见厚实油彩笔触、画布纹理与强烈明暗对照法。',
    '厚实可见油画笔触|古典伦勃朗戏剧光|深沉醇厚博物馆色调', '古老家族画像、贵族大 BOSS、餐厅墙壁挂画',
    '别和 Q 版或扁平二次元大眼混写，写实/半写实五官更搭。',
    '欧洲古典博物馆级厚涂油画人物肖像风格，细腻厚实的油彩笔触与画布肌理，采用伦勃朗戏剧性明暗对照布光，服饰质感醇厚华贵。主体为{{人物描述}}。深邃庄重、充满传世油画气韵。',
    'classical European oil painting portrait, rich impasto brushstrokes, subtle canvas texture, Rembrandt chiaroscuro lighting, museum-quality depth, warm dark umber shadows',
    'flat anime cel, neon colors, plastic 3d, cartoon chibi, watermark',
    '#1c121c|#5d2c28|#bf6f4a|#edab50|#f9e6cf');

  st('trad_sketch', '铅笔速写 / 干净设定线稿', 'Clean Pencil Concept Sketch', '传统手绘与媒介', '速写|黑白线稿|草稿迭代', '原画师前期迭代必用',
    '干净利落的石墨铅笔或针管笔黑白线条，带少量排线阴影，最适合快速测试服装廓形！',
    '精准轻重变化结构线|干净米白草稿纸底|零色彩干扰看造型', '快速试发型和陌生服饰廓形、前期概念头脑风暴',
    '想出彩色成品时记得切回彩色风格。',
    '专业原画师干净铅笔速写人物设定线稿风格，线条流畅有轻重粗细变化，以克制的铅笔排线交代服饰褶皱与体块结构，素雅浅米色纸底，黑白单色无上色。主体为{{人物描述}}。',
    'clean graphite pencil character design sketch, crisp confident lineart with varied line weight, subtle cross-hatching shadows, monochrome drawing on off-white sketchbook paper',
    'full color painting, messy scribbles, photorealistic, 3d render, text',
    '#1b1b1b|#5d5d5d|#858585|#c7cfdd|#f9e6cf');

  st('trad_marker', '马克笔 / Copic 手绘插画', 'Copic Marker Illustration', '传统手绘与媒介', '马克笔|手绘动漫|通透叠色', '二次元手绘社团最爱',
    '日式插画师常用的酒精马克笔手绘感：明快叠色笔触、精准针管笔勾线与点睛白高光笔。',
    '针管笔黑线+白高光点睛|马克笔透明叠加笔触|鲜活日系手绘感', '青春角色、实体设定集感、明快二次元立绘',
    '避免大面积死黑涂抹，留出纸面亮白更地道。',
    '日系专业酒精马克笔（Copic）手绘动漫人物插画风格，精致针管笔勾线、透明鲜活的马克笔叠色笔触，辅以细小白墨水高光点睛，纸面干净明快。主体为{{人物描述}}。',
    'Japanese Copic alcohol marker anime illustration, crisp fineliner ink outlines, luminous layered marker strokes, subtle white gel pen highlights, clean white art paper',
    '3d cgi, blurry photo, heavy oil paint, dark muddy colors, watermark',
    '#272727|#ea323c|#ffc825|#00cdf9|#ffffff');

  st('trad_woodcut', '黑白木刻版画 / 麻胶版画', 'Woodcut / Linocut Print', '传统手绘与媒介', '版画|木刻|黑白高对比', 'B站复古版画高辨识度配方',
    '强烈黑白刀刻线条与复古印刷质感，极具中世纪古老典籍与暗黑神秘学气息。',
    '粗犷刀刻纹理线条|极简高对比黑白印墨|复古羊皮纸印刷感', '古书插图、菜单木刻装饰、神秘传说剧情过场',
    '写明五官刻线细致，防止人物脸被刻成一团黑。',
    '中世纪复古木刻版画人物插画风格，利落充满力量感的黑白刀刻排线与强烈明暗对比，印在略带做旧纹理的米黄纸面上，五官刻画精致清晰。主体为{{人物描述}}。',
    'vintage medieval woodcut linocut print illustration, bold carved ink lines, stark black and cream contrast, traditional printmaking texture, antique bookplate aesthetic, crisp facial engraving',
    'full rainbow color, soft blurry gradients, 3d render, modern photo, text',
    '#131313|#3d3d3d|#858585|#f6ca9f|#f9e6cf');

  // ===== 家族 5：古典宫廷与装饰美学 (5 套) =====
  st('class_rococo', '洛可可甜美宫廷风', 'Rococo Ornate Elegance', '古典与装饰美学', '洛可可|粉金宫廷|华丽蕾丝', 'B站欧洲艺术流派教程',
    '18世纪法国宫廷的轻快甜美：粉蓝、香槟粉、奶油白配精致金边与繁复蝴蝶结蕾丝。',
    '柔美粉金宫廷配色|精致繁复蕾丝缎带|轻盈浪漫油画笔触', '华丽贵族千金、甜品主厨、优雅宫廷舞会',
    '避免过度堆砌金饰显暴发户，保留奶油白呼吸感。',
    '18世纪欧洲洛可可宫廷艺术人物风格，柔和粉蓝、玫瑰粉与奶油白搭配细腻描金饰边，服饰缀满轻盈蕾丝与缎带，浪漫甜美而精致华贵。主体为{{人物描述}}。柔和梦幻的宫廷自然光。',
    '18th-century Rococo ornate portrait style, delicate pastel rose and powder blue palette, gilded gold trim, lavish lace and silk ribbons, romantic light-hearted painterly elegance',
    'dark grimdark, modern streetwear, harsh neon, messy rough lines, text',
    '#fdd2ed|#f68187|#94fdff|#edab50|#f9e6cf');

  st('class_baroque', '巴洛克戏剧光影风', 'Baroque Dramatic Majesty', '古典与装饰美学', '巴洛克|戏剧强光|奢华丝绒', '古典油画光影进阶配方',
    '宏大奢华、动感饱满，运用卡拉瓦乔式强烈聚光撕开浓重丝绒暗影，王者压迫力拉满。',
    '剧场聚光级明暗反差|深红丝绒与重金质感|庄严宏大动态构图', '帝王贵族、高阶吸血鬼领主、终局压迫感角色',
    '暗部层次要丰富，不要直接涂成纯黑死块。',
    '宏伟华丽的巴洛克戏剧油画风格，强烈的卡拉瓦乔式侧向聚光穿透深邃暗影，深红天鹅绒与古金刺绣在光线下熠熠生辉，气势庄严磅礴。主体为{{人物描述}}。',
    'grand Baroque dramatic portrait painting, Caravaggio theatrical spotlight, deep velvet shadows, opulent gold embroidery and crimson fabrics, monumental dynamic presence',
    'flat cute cartoon, bright pastel, minimalist vector, lowres, watermark',
    '#1c121c|#571c27|#c42430|#edab50|#f6ca9f');

  st('class_mucha', '穆夏新艺术运动风', 'Art Nouveau / Mucha Style', '古典与装饰美学', '穆夏|新艺术|花卉线条框', '全网经久不衰装饰插画风',
    '流畅蜿蜒的植物藤蔓、花卉圆环光圈与优雅柔美的长发线条，搭配低饱和复古金与莫兰迪色。',
    '优雅流畅装饰性轮廓线|头后环形花卉星月光圈|温润复古低饱和配色', '餐厅招牌女神像、绝美典藏卡面、优雅老板娘海报',
    '人物外轮廓线条要保持清晰均匀，花框别喧宾夺主。',
    '阿尔丰斯·穆夏新艺术运动（Art Nouveau）装饰插画风格，人物轮廓线条优雅流畅，身后环绕精致的圆形花卉藤蔓与新月装饰光环，采用温润复古的象牙金、橄榄绿与淡玫瑰低饱和配色。主体为{{人物描述}}。',
    'Alphonse Mucha Art Nouveau decorative illustration style, flowing organic contour lines, ornate circular floral and crescent halo motif behind head, muted vintage gold sage and rose palette, timeless elegance',
    '3d render, harsh neon cyber, messy photo, rough jagged lines, text',
    '#6da52c|#edab50|#e69c69|#c85086|#f9e6cf');

  st('class_art_deco', '1920s 装饰艺术几何风', '1920s Art Deco Glamour', '古典与装饰美学', '装饰艺术|几何金黑|复古摩登', '盖茨比复古华丽教程',
    '对称几何放射线条、黑金与午夜蓝撞色，尽显 1920 年代爵士酒馆与摩登贵族纸醉金迷。',
    '利落对称几何射线|黑金+午夜蓝奢华撞色|复古摩登海报质感', '午夜爵士酒馆客人、摩登女老板、高档酒单海报',
    '几何装饰放在背景和衣饰滚边即可，别切碎人物脸部。',
    '1920年代复古装饰艺术（Art Deco）海报人物风格，利落优雅的几何放射线条与对称金边装饰，深邃午夜蓝、曜石黑与香槟金奢华撞色。主体为{{人物描述}}。摩登高贵、充满复古爵士酒馆魅力。',
    '1920s Art Deco glamour character poster style, sleek symmetrical geometric sunburst motifs, luxurious obsidian black midnight blue and champagne gold palette, refined vintage elegance',
    'messy organic clutter, cute chibi, photorealistic selfie, text, watermark',
    '#0e071b|#1a1932|#edab50|#ffc825|#f9e6cf');

  st('class_papercut', '立体层叠剪纸艺术风', 'Layered Papercut Art', '古典与装饰美学', '剪纸|层叠阴影|手工纸雕', 'B站创意材质风格模板',
    '多层精细裁切的哑光彩纸前后错落叠放，纸边投下柔和真实立体阴影，极具工艺童话感。',
    '多层纸张前后景深|细腻纸张纤维与投影|精致剪影镂空层次', '片头故事演绎、童话菜单插画、节日纪念卡面',
    '人物面部保持柔和立体纸艺层次，避免过于简陋成剪影黑影。',
    '精致的立体多层纸雕剪纸艺术人物风格，多层哑光手工艺彩纸前后错落叠加，纸张边缘投下细腻柔和的真实微光阴影，兼具精致镂空花纹与可爱童话立体感。主体为{{人物描述}}。',
    'intricate layered papercut diorama character art, tactile matte craft paper layers with soft drop shadows, delicate filigree cutout motifs, charming fairy-tale depth',
    'flat blurry photo, glossy plastic 3d, messy sketch, text, watermark',
    '#1a1932|#ea323c|#ffa214|#0098dc|#f9e6cf');

  // ===== 家族 6：东方传统与国潮画风 (4 套) =====
  st('east_ink', '新中式写意水墨人物', 'Chinese Ink Wash Style', '东方与国潮', '水墨|留白|飘逸国风', 'B站国风水墨爆款配方',
    '淋漓墨韵与宣纸留白结合，发丝衣袂如行云流水般晕染开来，仅以一抹朱砂或青绿点睛。',
    '宣纸留白与飞白笔意|浓淡干湿墨韵层次|局部朱砂/石青点睛', '东方剑客、仙侠异客、诗意国风角色立绘',
    '五官保持精致细腻工笔，衣摆与背景放开泼墨最美。',
    '新中式写意水墨人物插画风格，人物五官清雅细腻，长发与衣袂融入行云流水般的浓淡墨韵与飞白笔触，宣纸大面积留白，仅以一抹朱砂红与淡青色点睛。主体为{{人物描述}}。气韵生动、意境悠远。',
    'modern Chinese ink wash character illustration, expressive sumi-e ink brush strokes on flowing robes, delicate refined face, poetic negative space on rice paper, subtle vermilion and teal accents',
    '3d cgi, heavy western oil paint, bright neon rainbow, cluttered photo, text',
    '#131313|#5d5d5d|#c42430|#1e6f50|#f9e6cf');

  st('east_gongbi', '工笔重彩古风人物', 'Chinese Gongbi Fine Painting', '东方与国潮', '工笔画|描金重彩|古风华美', '国潮重彩精修配方',
    '如游丝般精细匀称的铁线描勾勒，配以石青、朱砂、藤黄等典雅矿物色层层罩染描金。',
    '极细匀称工笔线条|典雅矿物重彩叠染|细腻团花与描金纹饰', '东方贵族、华美汉服角色、古风典藏卡面',
    '避免强西式立体油光阴影，重平面装饰与柔和晕染。',
    '中国传统工笔重彩人物插画风格，线条如游丝般纤细工整，采用典雅矿物质感的青绿、朱砂与暖金层层晕染，衣饰纹样精致描金。主体为{{人物描述}}。古雅端庄、雍容华贵。',
    'traditional Chinese Gongbi fine brushwork portrait, ultra-fine delicate ink lineart, rich mineral pigment washes of malachite vermilion and gold leaf accents, elegant classical silk painting texture',
    'rough sketchy lines, modern anime neon, 3d plastic render, text, watermark',
    '#1e6f50|#c42430|#edab50|#0c2e44|#f9e6cf');

  st('east_dunhuang', '敦煌莫高窟飞天壁画风', 'Dunhuang Mural Fresco', '东方与国潮', '敦煌|矿物颜料|飘逸飞天', 'B站爆火国潮敦煌配方',
    '融合石青、石绿、土红与斑驳古金箔质感，飘逸长披帛凌空飞舞，充满千年壁画神韵。',
    '石青石绿朱砂古矿色|斑驳壁画做旧肌理|飘逸凌空披帛与宝相花', '东方神明、异域舞者、高阶传说角色',
    '壁画斑驳感点到为止，别把人脸斑驳糊掉了。',
    '敦煌莫高窟壁画飞天艺术人物风格，经典石青、石绿、朱砂与做旧金箔配色，细腻流畅的古典线条勾勒飘逸披帛与华丽璎珞，带微弱古朴壁画矿物质感。主体为{{人物描述}}。瑰丽神圣、东方美学巅峰。',
    'Dunhuang Mogao Caves fresco mural style, flowing celestial silk ribbons, traditional turquoise malachite cinnabar and aged gold leaf pigments, subtle weathered mineral plaster texture, sacred Eastern elegance',
    'modern clothing, 3d glossy plastic, flat neon cyber, messy face damage, text',
    '#0069aa|#33984b|#c64524|#edab50|#f6ca9f');

  st('east_ukiyoe', '日本浮世绘木刻风', 'Japanese Ukiyo-e Woodblock', '东方与国潮', '浮世绘|木刻版画|和风古典', '传统和风高辨识度模板',
    '粗细利落的墨线勾勒、扁平套色木刻印刷质感与经典和风海浪、祥云装饰，韵味独一无二。',
    '传统浮世绘套色平涂|利落墨线与和纸肌理|海浪/祥云和风纹样', '和服异族、狐妖武士、深海黑潮东方风情',
    '保留一点现代二次元审美修正，避免脸部画得过于古板。',
    '古典日本浮世绘木刻版画融合现代精致审美的人物风格，利落墨线勾勒与典雅套色平涂，普鲁士蓝、朱红与米白和纸肌理交融，点缀古典海浪与祥云纹样。主体为{{人物描述}}。',
    'Japanese Ukiyo-e woodblock print character illustration, bold ink outlines, flat mineral woodblock colors of Prussian blue vermilion and cream, textured washi paper, stylized wave accents',
    '3d render, photorealistic, modern neon sci-fi, blurry airbrush, text',
    '#00396d|#c42430|#edab50|#c7cfdd|#f9e6cf');

  // ===== 家族 7：潮流、科幻与跨媒介 (6 套) =====
  st('trend_cyberpunk', '赛博朋克雨夜霓虹风', 'Cyberpunk Neon Night', '潮流与跨媒介', '赛博朋克|雨夜霓虹|青红光影', 'B站高热度潮流风格',
    '高饱和青色与洋红霓虹光映照湿润材质，结合义体细节与雨夜都市反光，酷飒未来感爆棚。',
    '强烈青红双色霓虹光|未来机能与义体细节|湿润雨夜反光质感', '科幻联动角色、现代都市酷飒人物、霓虹海报',
    '纯奇幻餐馆本体慎重使用，适合番外/跨界创意。',
    '赛博朋克雨夜霓虹人物插画风格，高对比青色与洋红色霓虹光影映照在人物侧脸与机能服饰上，精致未来感细节与湿润雨夜反光交织。主体为{{人物描述}}。酷飒前卫、电影级科幻质感。',
    'cyberpunk anime character illustration, vibrant cyan and magenta neon reflections, sleek futuristic techwear accents, moody rainy night atmosphere, cinematic high-contrast lighting',
    'medieval rustic, flat pastel cute, muddy dull lighting, lowres, text',
    '#0e071b|#0cf1ff|#ff0040|#7a09fa|#ffffff');

  st('trend_vaporwave', '蒸汽波 / 合成器浪潮复古电子风', 'Vaporwave / Synthwave', '潮流与跨媒介', '蒸汽波|80s电子|粉紫蓝渐变', 'B站复古电子美学模板',
    '80年代电子合成器美学：粉紫、青蓝渐变落日、柔和扫描线与梦幻复古浪漫气质。',
    '粉紫青蓝霓虹渐变|80s复古浪漫柔晕|微复古电子视觉质感', '音乐主题角色、复古海报、个性头像',
    '控制背景元素别太乱，避免把人淹没在网格里。',
    '80年代蒸汽波合成器浪潮复古插画风格，梦幻的粉紫与青蓝色渐变光晕，带有柔和怀旧的复古电子柔光与浪漫都市夜色氛围。主体为{{人物描述}}。时髦迷幻、辨识度极高。',
    'vaporwave synthwave retro aesthetic character art, dreamy magenta violet and cyan sunset glow, soft nostalgic 80s halation, stylish retro-futuristic portrait',
    'muddy brown medieval, grimdark dirt, plain boring white, text, watermark',
    '#3b1443|#db3ffd|#f389f5|#0cf1ff|#ffc825');

  st('trend_glitch', '故障艺术 / 数字撕裂风', 'Glitch Art Aesthetic', '潮流与跨媒介', '故障艺术|RGB色散|数据错位', '潮流视觉冲击配方',
    '人物边缘与局部融入轻微 RGB 红蓝错位色散与像素切片撕裂，充满赛博惊悚与前卫酷感。',
    '克制RGB红青色散|局部像素切片错位|强烈前卫数字张力', '异空间扭曲实体、电子幽灵、黑客或异常事件卡面',
    '只让衣角和边缘故障，千万别把五官撕裂到认不出！',
    '前卫潮流故障艺术（Glitch Art）人物插画风格，主体人物五官清晰锐利，而在发梢、肩线与背景边缘融入精致克制的RGB红青色散与数字像素撕裂特效。主体为{{人物描述}}。',
    'stylish glitch art anime character portrait, crisp intact facial features, subtle RGB chromatic aberration and digital pixel-sorting distortion along hair and coat edges, edgy avant-garde aesthetic',
    'unreadable corrupted face, blurry mess, dull flat cartoon, watermark',
    '#131313|#ff0040|#0cf1ff|#7a09fa|#ffffff');

  st('trend_american_comic', '美式复古漫画 / 波普网点风', 'Retro American Comic', '潮流与跨媒介', '美漫|粗黑线|波普网点', '欧美漫画风格常用配方',
    '粗犷果断的墨黑轮廓与阴影块、标志性复古印刷网点（Ben-Day dots）与高对比饱和色。',
    '粗黑墨线与大块阴影|复古印刷波普网点|张扬美式漫画表现力', '硬派大叔、超级英雄风、趣味美漫海报',
    '和纤细日系萌妹混搭时记得保持面部比例协调。',
    '经典美式复古漫画人物插画风格，果断粗犷的墨黑轮廓与硬朗阴影块面，融入精致复古印刷网点纹理与高饱和明快色彩，充满美式图像小说张力。主体为{{人物描述}}。',
    'retro American comic book character art, bold ink outlines and deep black shadow blocks, vintage Ben-Day halftone dots, vibrant graphic novel palette, punchy dynamic expression',
    'soft blurry watercolor, glossy 3d cgi, overly delicate pastel, text bubbles',
    '#131313|#ea323c|#ffc825|#0069aa|#f9e6cf');

  st('trend_korean_webtoon', '韩系细腻条漫厚涂风', 'Korean Webtoon Semi-Realism', '潮流与跨媒介', '韩系|细腻条漫|丝滑光影', 'B站/小红书人气韩系配方',
    '精致绝美的比例与立体鼻唇刻画、丝滑通透的肤质光影与考究华丽的现代/欧风穿搭。',
    '绝美立体精致五官|丝滑柔润皮肤高光|高质感时尚服饰渲染', '贵族美男美女、高颜值看板角色、浪漫剧情插画',
    '面部辨识度要注意用发型、瞳色和饰品拉差异，防止网红脸同质化。',
    '精致韩系高端条漫半厚涂人物插画风格，五官立体绝美、眉眼含情，肤质丝滑通透并泛着柔和光感，服饰褶皱与发丝刻画极其细腻华贵。主体为{{人物描述}}。',
    'high-end Korean webtoon manhwa illustration, refined semi-realistic anime face, luminous smooth skin shading, exquisite hair strands and luxurious fabric folds, romantic studio lighting',
    'rough amateur sketch, distorted anatomy, flat cheap cartoon, watermark',
    '#2a2f4e|#f6ca9f|#e69c69|#c85086|#ffffff');

  st('trend_chibi', 'Q版二头身 / 粘土人萌系', 'Cute Chibi / Nendoroid', '潮流与跨媒介', 'Q版|二头身|萌系小人', 'B站Q版贴纸高赞模板',
    '圆润可爱的 2~2.5 头身大头小身比例，大眼睛、极简软萌配色与超高辨识度服饰特征。',
    '2头身萌系圆润比例|大眼睛超高情绪表达|简化但抓特征的穿搭', '头像挂件、成就贴纸、餐厅可爱小图标、周边草图',
    '复杂服饰一定要简化抓核心记忆点，小身体塞不下太多蕾丝。',
    '超级可爱的日系Q版二头身（Chibi）萌系人物插画风格，圆润大头小身比例、水灵大眼睛与生动俏皮表情，服装保留核心记忆点并做可爱简化，干净线条配柔和明亮平涂，纯浅色背景。主体为{{人物描述}}。',
    'adorable Japanese chibi character illustration, 2-head super-deformed proportions, big expressive sparkling eyes, simplified charming outfit details, clean outlines, soft bright cel shading, plain light background',
    'tall realistic proportions, scary dark horror, overly complex tiny clutter, text',
    '#f68187|#ffc825|#99e65f|#00cdf9|#ffffff');

  // ===== 家族 8：《塞勒涅的黑潮餐馆》项目专属模板 (4 套) =====
  st('bt_day_human', '黑潮餐馆 · 白天人类客人立绘', 'Black Tide Day Shift Guest', '黑潮餐馆专属', '黑潮餐馆|白天班|人类客人', '项目规范定制 (0004色板)',
    '严格对齐项目白天经营班气质：温暖木质棕调 + 柔和左上暖光，轮廓色块利落，专供降像素压 69 色。',
    '左上统一暖光方向|暖棕/米白/亮色点缀|清晰剪影适配压69色', '塞勒涅黑潮餐馆白天班人类客人与店员立绘',
    '别加复杂环境背景和胶片噪点，方便后期 Aseprite 改像素。',
    '奇幻餐馆模拟经营游戏角色立绘原画（高密度像素二次元前置画风）。主体为{{人物描述}}。温暖亲切的白天奇幻镇民氛围，配色克制和谐（偏暖棕、米白与局部明快色点缀），线条清晰利落、阴影明暗阶梯分明，主光固定来自左上方，纯净浅灰色无杂物背景，无任何文字与水印，便于后续降像素与69色板量化。',
    'fantasy restaurant sim character sprite concept art, anime cel-shaded with crisp color blocks for hi-bit pixel art conversion, warm cozy daytime palette of chestnut brown cream and subtle bright accents, key light from upper left, clean plain light gray background, no text',
    'film grain, heavy bokeh, busy tavern background, 3d render, muddy gradients, watermark, text',
    '#bf6f4a|#8a4836|#e07438|#ffeb57|#f6ca9f');

  st('bt_midnight_monster', '黑潮餐馆 · 午夜异族客人立绘', 'Black Tide Midnight Guest', '黑潮餐馆专属', '黑潮餐馆|午夜班|异族客人', '项目规范定制 (0004色板)',
    '严格对齐午夜黑潮班气质：深蓝紫暗夜基调 + 冷青/紫罗兰魔法微光，突出非人异族记忆点。',
    '深蓝紫暗夜+青紫魔法光|清晰异族特征记忆点|左上光向+轮廓光分离', '塞勒涅黑潮餐馆午夜班智慧异族客人与神秘贵宾',
    '保持奇幻神秘感（项目明确否决克苏鲁风格），皮肤与眼睛保持清晰辨识。',
    '暗黑奇幻餐馆模拟经营游戏午夜班异族角色立绘原画（高密度像素二次元前置画风，奇幻非克苏鲁）。主体为{{人物描述}}。神秘优雅的午夜奇幻氛围，主体偏深蓝紫与暗棕沉稳色调，局部以冷青色或紫罗兰色魔法微光点睛，左上角主光配清晰背光轮廓，色块明暗阶梯分明，纯浅灰蓝干净背景，无文字水印，便于降像素与69色板压色。',
    'dark fantasy restaurant sim midnight non-human guest sprite concept art, high fantasy (not Lovecraftian), crisp anime color blocking for hi-bit pixel art conversion, deep indigo violet and plum palette accented with cyan or purple magic glow, upper-left key light with clean rim light, simple neutral background, no text',
    'Lovecraftian tentacles gore, muddy black silhouette, noisy fog, 3d render, watermark, text',
    '#0e071b|#2a2f4e|#93388f|#0cf1ff|#f6ca9f');

  st('bt_turnaround_anchor', '黑潮餐馆 · 角色三视图标准锚点', 'Black Tide Standard Anchor Sheet', '黑潮餐馆专属', '黑潮餐馆|标准像|三视图锚点', '项目落地流程第一步',
    '严格遵循项目《AI美术选型》落地第一步：一次定死角色正/侧/背 + 4 表情 + 固有色，之后全量垫图靠它！',
    '正/侧/背全身严格对齐|附4种基础表情头像|均匀平光无阴影色偏', '每个重要新角色开工第一张定稿锚点图',
    '强烈建议用 16:9 横屏比例生成，避免三视图被挤成一团。',
    '专业奇幻游戏角色标准像三视图设定集（Character Design Anchor Sheet）。横向等高并排呈现同一角色的正面、侧面、背面完整全身，右侧附4个干净面部表情特写（微笑、惊讶、认真、害羞）。主体为{{人物描述}}。高密度像素二次元前置清晰赛璐璐画风，服装每件单品颜色材质严格前后一致，柔和均匀棚拍光不偏色，纯白/浅灰干净背景，严禁出现任何文字标注。',
    'game character design anchor turnaround sheet, three aligned full-body views (front, side, back) plus 4 facial expression portraits, consistent outfit colors and proportions, crisp anime cel shading, flat neutral light gray background, even studio lighting, no text labels',
    'inconsistent clothing, dramatic colored shadows, cluttered room, gibberish text, watermark',
    '#c7cfdd|#657392|#391f21|#bf6f4a|#f6ca9f');

  st('bt_card_cg', '黑潮餐馆 · 肉鸽卡牌角色卡面', 'Black Tide Roguelike Card CG', '黑潮餐馆专属', '黑潮餐馆|肉鸽卡面|动态聚焦', '项目卡牌肉鸽美术管线',
    '面向 960×540 画布卡牌 UI 优化：强动态聚焦、高对比剪影、边缘微暗留出数值与卡牌框空间。',
    '强动态技能/战斗动作|高对比可读大剪影|四角留白适配卡牌UI', '角色攻击/技能/地牢采购肉鸽卡牌原画',
    '不要在提示词里画卡牌边框或数字，留给 Godot UI 层叠加。',
    '奇幻肉鸽卡牌游戏角色技能卡面插画（高密度像素二次元前置清晰画风）。主体为{{人物描述}}。充满张力的动态构图，视觉重心牢牢锁定在画面中上部，左上主光与鲜明轮廓光塑造强烈对比，四周边缘适度简略与微暗留出卡牌边框UI安全区。色彩克制有层次，便于后续降像素与69色板量化，无卡牌边框与文字。',
    'fantasy roguelike card art illustration, dynamic action focal point centered in upper-middle frame, crisp anime cel-impasto color blocks ready for hi-bit pixel conversion, strong upper-left key light and rim glow, darker simplified vignette margins for UI overlay, no card border, no text',
    'card frame border, numbers, text, cluttered tiny edge details, muddy low contrast, watermark',
    '#1a1932|#ea323c|#5ac54f|#ffa214|#0cf1ff');

  window.PROMPT_STYLE_PRESETS_PARTS.push(list);

  // Endesga 64 + 5 补色 = 69 色项目主色板（同步自 assets/palette/endesga64-plus5.hex 与 decisions/0004）
  window.BLACK_TIDE_PALETTE = {
    name: 'Endesga 64 + 5 补色（共 69 色）',
    source: 'decisions/0004-主色板Endesga64.md',
    colors: [
      'ff0040','131313','1b1b1b','272727','3d3d3d','5d5d5d','858585','b4b4b4',
      'ffffff','c7cfdd','92a1b9','657392','424c6e','2a2f4e','1a1932','0e071b',
      '1c121c','391f21','5d2c28','8a4836','bf6f4a','e69c69','f6ca9f','f9e6cf',
      'edab50','e07438','c64524','8e251d','ff5000','ed7614','ffa214','ffc825',
      'ffeb57','d3fc7e','99e65f','5ac54f','33984b','1e6f50','134c4c','0c2e44',
      '00396d','0069aa','0098dc','00cdf9','0cf1ff','94fdff','fdd2ed','f389f5',
      'db3ffd','7a09fa','3003d9','0c0293','03193f','3b1443','622461','93388f',
      'ca52c9','c85086','f68187','f5555d','ea323c','c42430','891e2b','571c27',
      '314e18','4d7722','6da52c','8fd039','6f462f'
    ],
    semantic: [
      { label: '血量红', hex: 'ea323c' },
      { label: '体力绿', hex: '5ac54f' },
      { label: '普通品质', hex: 'c7cfdd' },
      { label: '蓝色品质', hex: '657392' },
      { label: '紫色品质', hex: '93388f' },
      { label: '橙色品质', hex: 'ffa214' }
    ],
    shifts: [
      { role: '墙面/暗底', day: '1c121c', night: '0e071b' },
      { role: '地板/环境', day: 'bf6f4a', night: '2a2f4e' },
      { role: '暖光/魔法光', day: 'ffeb57', night: '0cf1ff' },
      { role: '食物/异界点缀', day: 'e07438', night: '93388f' },
      { role: '角色肤色（跨班不变）', day: 'f6ca9f', night: 'f6ca9f' },
      { role: '皮肤阴影', day: 'e69c69', night: 'e69c69' }
    ]
  };
})();
