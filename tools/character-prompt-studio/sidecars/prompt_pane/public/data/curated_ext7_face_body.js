(function () {
  window.PROMPT_CURATED_PARTS = window.PROMPT_CURATED_PARTS || [];
  const items = [];
  function add(id, en, zh, aliases, cat, subcat, leaf, summary, usage, pitfall, geminiZh, extra) {
    items.push(Object.assign({
      id, en, zh,
      aliases: aliases ? aliases.split('|') : [],
      cat, subcat, leaf, summary, usage, pitfall, geminiZh
    }, extra || {}));
  }

  const rows = [
    // ===== 眼型与特效瞳孔 (face_eyes_shape, +11) =====
    ['e7_face_peach_eyes', 'captivating soft peach-blossom eyes with gentle smiling curve', '水润含笑桃花眼', '桃花眼|含情眼', 'face_expr', '眼眸', 'face_eyes_shape', '眼头微尖、眼尾略弯且下眼睑饱满带笑意，哪怕面无表情也自带三分温柔含情。', '老板娘、风情吟游诗人、高人气美男/美女。', '配合微亮下卧蚕效果更动人。', '眼尾微弯含情、水润清澈的迷人桃花眼'],
    ['e7_face_almond_eyes', 'classic balanced clear almond-shaped eyes', '清纯圆润杏仁眼', '杏仁眼|清澈大眼', 'face_expr', '眼眸', 'face_eyes_shape', '眼型圆润如杏仁、黑瞳占比偏大，清纯无辜又极具亲和力。', '元气学徒、童话少女、温柔治愈女主。', '最不容易画崩的基础高颜值眼型。', '圆润清澈、眼神纯真灵动的古典杏仁眼'],
    ['e7_face_phoenix_eyes', 'slender upturned classical phoenix eyes', '狭长古典丹凤眼', '丹凤眼|东方古典眼', 'face_expr', '眼眸', 'face_eyes_shape', '眼裂修长、外眼角优雅上挑，自带古典东方神韵与孤傲贵气。', '东方剑仙、新中式美人、冷艳贵族。', '配纤细上扬眼线神韵立现。', '眼型修长优雅、外眼角清冷上挑的古典丹凤眼'],
    ['e7_face_sanpaku_eyes', 'sharp cool sanpaku eyes showing white beneath iris', '冷峻叛逆三白眼', '三白眼|凶狠酷眼', 'face_expr', '眼眸', 'face_eyes_shape', '虹膜偏小、下缘微露眼白的冷峻眼型，叛逆危险又充满二次元酷哥/酷妹魅力！', '暗影刺客、厌世天才、病娇/反派人气角。', '微压眉骨看镜头压迫感极强。', '虹膜略小、下缘微露眼白的冷峻叛逆三白眼'],
    ['e7_face_double_pupils', 'mystical glowing double-pupils inside each iris', '神秘异相重瞳/双瞳', '重瞳|双瞳异相', 'face_expr', '眼眸', 'face_eyes_shape', '单只眼眸中隐约重叠着双重瞳孔的奇幻异相，充满古老宿命与神性。', '预言占卜师、古老神裔、东方奇幻大能。', '仅在脸部特写或胸像时清晰可见。', '眼眸深处隐约浮现双层神秘重瞳异相的奇幻双眸'],
    ['e7_face_heart_pupils', 'playful tiny heart-shaped highlights in pupils', '魅惑俏皮心形瞳孔', '爱心瞳|心形高光', 'face_expr', '眼眸', 'face_eyes_shape', '瞳孔中央点缀精致小巧心形光纹，俏皮甜美或魅惑小恶魔感十足。', '魅魔异客、热恋少女、俏皮偶像风。', '克制小巧才高级，太大像廉价贴图。', '眼眸深处闪耀着精致小巧心形光纹的俏皮双眸'],
    ['e7_face_cross_pupils', 'arcane glowing four-point cross-shaped magic pupils', '魔法十字/菱形瞳孔', '十字瞳|菱形魔瞳', 'face_expr', '眼眸', 'face_eyes_shape', '瞳孔呈锐利发光十字星或菱形纹样，一眼透出非人血统或高阶魔力。', '高阶魔导师、圣殿大祭司、星灵异族。', '非常适合特写或必杀技眼部切入图。', '瞳孔中心闪耀着锐利菱形十字魔法纹样的神秘双眸'],
    ['e7_face_clockwork_pupils', 'intricate golden clockwork gear motif etched in irises', '蒸汽机械齿轮刻度瞳孔', '齿轮瞳|发条人偶眼', 'face_expr', '眼眸', 'face_eyes_shape', '虹膜内嵌极其精细的金色钟表刻度与微缩齿轮，古董发条人偶招牌！', '自动人偶侍女、蒸汽机械师、时间法师。', '近景胸像才能看清精巧表盘结构。', '虹膜内精细镌刻着微缩金色发条齿轮与钟表刻度的奇幻双眸'],
    ['e7_face_teary_shimmer', 'glistening teary-eyed watery shimmer brimming in lower lids', '泪眼盈盈水光反光眼', '水光泪眼|含泪闪光', 'face_expr', '眼眸', 'face_eyes_shape', '下眼睑蓄满一层晶莹透亮的水光微泪，楚楚可怜又破碎感满分。', '委屈差分、感动剧情CG、破碎感美人。', '保留晶莹小泪珠高光，不要画成满脸泪流成河。', '下眼睑蓄满晶莹水光、楚楚动人的泪眼盈盈双眸'],
    ['e7_face_crescent_smile_eyes', 'joyful curved crescent-moon closed-smile eyes', '月牙弯弯纯真笑眼', '月牙笑眼|眯眼笑', 'face_expr', '眼眸', 'face_eyes_shape', '开心笑到双眼弯成两道可爱新月弧线，温暖治愈或腹黑狐狸感皆可！', '元气学徒、笑面虎商人、温柔长辈。', '配灿烂大笑是治愈，配抿嘴浅笑就是腹黑狐狸。', '眉眼欢快弯成两道温柔新月弧线的迷人笑眼'],
    ['e7_face_smoky_lower_lash', 'deep sultry eyes framed by lush lower eyelashes and subtle shadow', '深邃浓密下眼影烟熏眼', '下眼睑烟熏|慵懒深眸', 'face_expr', '眼眸', 'face_eyes_shape', '下眼睑带柔和暗调晕染与根根分明下睫毛，慵懒魅惑又极具成熟风情。', '午夜老板娘、血族贵妇、暗黑哥特御姐。', '晕染范围克制在眼尾三分之一最精致。', '下眼睑轻扫柔和暗调烟熏并配纤长下睫毛的慵懒深邃双眸'],

    // ===== 瞳色大全 (face_eyes_color, +6, with swatch) =====
    ['e7_face_c_gem_gradient', 'luminous dual-tone gemstone gradient eyes (deep top, bright bottom)', '渐变双色宝石瞳', '宝石渐变瞳|双色虹膜', 'face_expr', '眼眸', 'face_eyes_color', '虹膜上半深邃浓郁、下半透出晶莹亮色反光，宛如切面宝石般通透华丽。', '商业手游高精度立绘通用高颜值瞳色秘诀！', '几乎适用于所有奇幻二次元角色。', '上深下亮、如通透切面宝石般泛着绚丽双色渐变的迷人眼眸', { swatch: '#5e9fd4' }],
    ['e7_face_c_black_sclera', 'otherworldly pitch-black sclera with glowing bright irises', '暗黑全黑巩膜异族眼', '黑眼白|深渊异族眼', 'face_expr', '眼眸', 'face_eyes_color', '眼白部分呈深邃纯黑、唯独中央瞳孔泛着金/红/青微光，异族压迫感炸裂！', '午夜高阶怪物客人、恶魔、深渊异客。', '暗黑美学极强，白天人类角色别乱加。', '眼白漆黑如墨、唯独中央虹膜泛着微光的神秘非人异族双眸', { swatch: '#191722' }],
    ['e7_face_c_jade_green', 'vivid translucent celadon-jade green fairy eyes', '翡翠苍绿妖精瞳', '翡翠绿瞳|森林碧瞳', 'face_expr', '眼眸', 'face_eyes_color', '像森林深处透光翡翠般清润通透的碧绿眼眸，生机盎然又带仙气。', '森林精灵、草药师、德鲁伊、猫耳少女。', '配红棕、暖金或乌黑发色反差绝美。', '如林间透光翡翠般清润通透的碧绿色双眸', { swatch: '#2ea873' }],
    ['e7_face_c_solar_gold', 'radiant molten gold-orange solar eyes', '鎏金暖橙太阳瞳', '鎏金瞳|暖橙金眼', 'face_expr', '眼眸', 'face_eyes_color', '如熔融黄金与落日余晖般炽热耀眼的亮金橙瞳，自带神圣与野性气场。', '龙族贵宾、圣堂骑士、黑发高反差主角。', '与深黑或深蓝发色搭配辨识度最高。', '宛如熔融鎏金般炽热耀眼的暖金橙色双眸', { swatch: '#e89a2e' }],
    ['e7_face_c_amethyst_ice', 'ethereal pale ice-lavender crystal eyes', '冰晶淡紫水晶瞳', '冰紫瞳|淡水晶紫眼', 'face_expr', '眼眸', 'face_eyes_color', '极通透清冷的淡紫罗兰冰晶瞳色，如月光穿透水晶般梦幻空灵。', '星灵、月光祭司、银发高冷少女。', '和黑潮餐馆紫系主色调完美呼应。', '通透清冷如月下冰晶般的淡紫水晶色双眸', { swatch: '#b49be8' }],
    ['e7_face_c_blood_moon', 'deep hypnotic blood-moon crimson eyes', '血月猩红暗夜瞳', '血月红瞳|暗猩红眼', 'face_expr', '眼眸', 'face_eyes_color', '如午夜血月般深邃暗沉的猩红眼眸，比亮荧光红更有古典贵族血族感。', '吸血鬼领主、暗夜魔女、白发红瞳经典CP。', '暗红底色配一抹细亮高光最有质感。', '如午夜血月般深邃神秘的暗猩红色双眸', { swatch: '#9c192b' }],

    // ===== 情绪与差分：开心/温柔/俏皮/害羞 (face_mood_warm, +10) =====
    ['e7_face_relieved_smile', 'soft relieved exhale smile with gently lowered brows', '释怀温柔淡笑', '释怀微笑|安心浅笑', 'face_expr', '表情', 'face_mood_warm', '眉眼微微放软、嘴角牵起一抹如释重负的温柔淡笑，充满治愈与故事余韵。', '营业结束收工、剧情和解CG、温柔大姐姐。', '幅度克制，重在眼神中的温柔松弛感。', '眉眼舒展放软、带着如释重负暖意的温柔释怀淡笑'],
    ['e7_face_enigmatic_smile', 'subtle enigmatic Mona-Lisa smile full of hidden secrets', '神秘莫测蒙娜丽莎式微笑', '神秘浅笑|耐人寻味笑', 'face_expr', '表情', 'face_mood_warm', '似笑非笑、让人猜不透内心想法的优雅含蓄微笑，气场深不可测。', '午夜老板娘、神秘占卜师、精明行商。', '嘴角仅微微上扬一两毫米最绝。', '似笑非笑、眼神深邃莫测的优雅神秘含蓄微笑'],
    ['e7_face_beaming_grin', 'bright radiant open-mouthed beaming grin', '元气灿烂大露齿笑', '灿烂大笑|阳光露齿笑', 'face_expr', '表情', 'face_mood_warm', '毫无保留、露出洁白牙齿、眼睛亮晶晶的超级感染力阳光大笑！', '元气少年学徒、开朗面包师、热情猎手。', '提醒负向避免画成诡异过多牙齿。', '毫无保留、洋溢着纯粹朝气与感染力的灿烂阳光露齿大笑'],
    ['e7_face_shy_peek', 'bashful blushing face peeking shyly through fingers', '害羞捂脸从指缝偷看', '捂脸偷看|极度害羞', 'face_expr', '表情', 'face_mood_warm', '脸颊和耳尖通红、双手半捂脸庞却忍不住从指缝偷瞄一眼的可爱神态。', '恋爱差分、傲娇破防、可爱少女互动。', '手指别把整张脸遮死，露出闪烁的大眼睛。', '双颊绯红、害羞捂脸却忍不住从指缝间悄悄偷看的可爱神态'],
    ['e7_face_dazed_cute', 'adorable blankly dazed expression with slightly parted lips', '微张小嘴呆萌发愣', '发呆|天然呆表情', 'face_expr', '表情', 'face_mood_warm', '眼神略微放空、小嘴微微轻张呈小圆点的天然呆萌神情，软糯可爱。', '刚睡醒学徒、天然呆异族少女、日常轻松差分。', '眼睛仍需保留柔和光泽，别画成恐怖死鱼眼。', '小嘴微张、眼神带着几分天然呆萌发愣的可爱神情'],
    ['e7_face_gasp_hands', 'delightedly surprised gasp with hands lightly over mouth', '吃惊双手轻捂嘴', '惊喜捂嘴|惊讶差分', 'face_expr', '表情', 'face_mood_warm', '双眼瞪圆闪亮、双手优雅轻捂嘴唇的惊喜或小惊叹神情。', '收到稀有食材、看见奇观、贵族少女差分。', '可配合微扬的眉毛增强惊喜情绪。', '双眼盈满惊喜、双手轻捂嘴唇的优雅惊叹神态'],
    ['e7_face_sulking_pout', 'playfully sulking puffed cheeks with averted glance', '脸颊鼓气赌气闹别扭', '鼓腮赌气|傲娇闹别扭', 'face_expr', '表情', 'face_mood_warm', '双颊像小松鼠般微微鼓起、眼神撇向一旁假装生气的小傲娇表情。', '傲娇少女、被抢了点心的学徒、可爱互动差分。', '腮帮微鼓即可，别画成肿胀过敏。', '脸颊像小松鼠般微微鼓起、眼神微撇闹别扭的可爱傲娇神情'],
    ['e7_face_blissful_tasting', 'blissful closed-eye expression savoring delicious food', '品尝美食惬意满足幸福笑', '吃货幸福脸|美味陶醉', 'face_expr', '表情', 'face_mood_warm', '双颊泛起幸福红晕、闭眼陶醉品味绝世料理的满足笑颜——餐馆游戏必杀差分！', '食客吃到招牌菜、主厨试菜满意、推广海报！', '配飘散料理热气氛围感直接拉满。', '双颊泛起幸福红晕、闭目陶醉于绝世美味中的惬意满足笑颜'],
    ['e7_face_tipsy_blush', 'warmly tipsy dreamy flush with half-lidded smiling eyes', '微醺脸红迷离醉意笑', '微醺醉眼|酒后红晕', 'face_expr', '表情', 'face_mood_warm', '眼尾与脸颊染上温热酡红、眼眸水润迷离带几分慵懒醉意微笑。', '午夜酒馆微醺贵客、品酒名场面、御姐差分。', '适合手执红酒杯或单手托腮姿态。', '眼尾与双颊染上温热酡红、眼神水润迷离的慵懒微醺微笑'],
    ['e7_face_sparkling_awe', 'wide sparkling eyes brimming with childlike wonder and excitement', '惊喜眼眸闪闪发亮', '星星眼惊喜|兴奋期待', 'face_expr', '表情', 'face_mood_warm', '眼眸中仿佛装满细碎星光、充满好奇与热切期待的闪亮神情。', '看见新菜谱、收到魔法道具、元气少女差分。', '高光点多加一两颗细碎星芒立刻灵动。', '双眸宛如盛满细碎星光、洋溢着纯粹兴奋与热切期待的惊喜神情'],

    // ===== 情绪与差分：坏笑/高冷/忧郁/战斗 (face_mood_cool, +10) =====
    ['e7_face_tsundere_glare', 'flustered tsundere sideways pout with slight blush and furrowed brows', '傲娇扭头微撅嘴', '傲娇白眼|嘴硬脸红', 'face_expr', '表情', 'face_mood_cool', '微微扭过头去、眉头轻蹙却藏不住耳尖和脸颊泛红的经典傲娇差分。', '傲娇大小姐、嘴硬挑剔食客、二次元热门差分。', '把「嘴硬嫌弃」和「害羞红晕」结合才对味。', '微蹙秀眉、扭头撇眼却难掩双颊绯红的经典傲娇神情'],
    ['e7_face_mocking_sneer', 'cool sardonic one-sided sneer with raised eyebrow', '略带嘲讽的单侧冷笑', '轻蔑冷笑|挑眉嘲讽', 'face_expr', '表情', 'face_mood_cool', '一侧眉毛高挑、嘴角勾起凉薄轻蔑冷笑，居高临下的压迫感十足。', '挑剔美食鉴赏家、毒舌反派、高傲血族贵族。', '配合微抬下巴或俯视镜头气场爆表。', '微挑单眉、嘴角勾起一丝凉薄轻蔑弧度的冷峻嘲讽冷笑'],
    ['e7_face_about_to_cry', 'trembling downturned lips on the verge of tears', '委屈巴巴扁嘴欲泣', '委屈欲泣|扁嘴可怜', 'face_expr', '表情', 'face_mood_cool', '八字眉微微下垂、嘴唇委屈轻抿颤抖、眼眶蓄泪欲落未落的惹人怜爱神态。', '烤糊菜品的新人、被欺负的小精灵、剧情差分。', '泪珠停在眼眶边缘比嚎啕大哭更动人。', '秀眉微垂、嘴角委屈轻抿、眼眶含泪欲落的惹人怜爱神情'],
    ['e7_face_defiant_tears', 'stubborn defiant glare holding back tears with clenched jaw', '强忍泪水的倔强神情', '倔强含泪|不屈眼神', 'face_expr', '表情', 'face_mood_cool', '明明眼眶泛红蓄泪，眼神却依然锐利倔强毫不退缩，张力拉满！', '落难贵族、战损主角、关键剧情高燃瞬间。', '眉眼保持坚定锐利不要垮掉。', '眼眶微红强忍泪水却依然目光锐利不屈的倔强神情'],
    ['e7_face_worried_frown', 'tenderly worried furrowed brows with compassionate eyes', '眉梢微蹙担忧心疼', '担忧神情|温柔忧虑', 'face_expr', '表情', 'face_mood_cool', '眉头轻轻聚拢、目光满载关切与心疼地注视前方，温柔又令人动容。', '关心受伤猎手的老板娘、治愈牧师、剧情对话。', '嘴唇微抿放松，避免皱眉皱成凶狠生气。', '眉梢轻蹙、眼神流露真挚关切与心疼的温柔担忧神情'],
    ['e7_face_jaded_aloof', 'jaded world-weary gaze with heavy half-lowered eyelids', '冷漠厌世低垂眼帘', '厌世脸|高冷淡漠', 'face_expr', '表情', 'face_mood_cool', '眼皮懒散半垂、仿佛对世间万物都提不起兴趣的高级厌世冷漠感。', '通宵炼金天才、暗黑刺客、冷漠血族美男。', '厌世脸配精致五官极具二次元高冷反差魅力。', '眼帘慵懒半垂、透着疏离淡漠气质的高级厌世冷峻神情'],
    ['e7_face_deep_thought', 'focused contemplative expression with lightly knitted brows', '沉思凝神微皱眉', '认真思考|凝神端详', 'face_expr', '表情', 'face_mood_cool', '目光沉静专注、眉头微微思索聚拢，仿佛正在推演神秘菜谱或案件线索。', '侦探、学者、研发新菜的主厨、账房。', '搭指尖轻抵下巴或翻书动作最自然。', '眉头微锁、目光深沉专注陷入思考的凝神神态'],
    ['e7_face_unhinged_grin', 'wild unhinged theatrical villain grin with dilated eyes', '狂气失控反派笑', '颜艺狂笑|病娇狂气', 'face_expr', '表情', 'face_mood_cool', '瞳孔微缩、嘴角大幅度扬起疯狂而危险的戏剧性狂气笑容！', '疯狂炼金师、马戏团反派、肉鸽Boss狂暴阶段。', '配合自下而上打光与倾斜荷兰角效果炸裂。', '瞳孔微缩、嘴角扬起危险疯狂弧度的戏剧性狂气反派笑容'],
    ['e7_face_serene_closed', 'serene dignified expression with peacefully closed eyes', '优雅端庄闭目沉思', '闭目养神|圣洁静谧', 'face_expr', '表情', 'face_mood_cool', '双眼安详轻合、长睫垂落投下柔和阴影，静谧神圣且气场沉稳。', '祈祷大祭司、听琴贵族、盲眼占卜师、品香瞬间。', '长睫毛线条要画得纤细优雅。', '双目端庄轻合、长睫低垂、周身散发静谧神圣气息的沉思神态'],
    ['e7_face_vigilant_glare', 'sharp vigilant sideways glance assessing danger', '警惕锐利暗中观察', '戒备眼神|锐利斜视', 'face_expr', '表情', 'face_mood_cool', '下巴微收、眼神如鹰隼般锐利斜睨审视四周，随时准备拔刃出击。', '森林怪物猎人、暗夜情报商、护卫骑士。', '眼神聚焦方向与身体微侧相反更有张力。', '下颌微收、眼神如鹰隼般锐利警觉审视侧方的戒备神态'],

    // ===== 泪痣、雀斑、伤疤与妆容 (face_marks, +13) =====
    ['e7_face_aegyo_sal', 'subtle luminous lower-eyelid highlight enhancing expressive eyes', '眼下卧蚕微光提亮', '卧蚕提亮|立体眼妆', 'face_expr', '面部特征', 'face_marks', '下眼睑自然饱满并点缀一抹细腻柔和提亮，让眼睛瞬间立体温柔又显年轻。', '高颜值男女立绘通用精致加分细节。', '极轻微柔和过渡即可，别画成浮肿大眼袋。', '下眼睑线条自然饱满并带着柔和微光提亮的立体精致卧蚕'],
    ['e7_face_cateye_liner', 'crisp subtly winged French cat-eye eyeliner', '精致上扬法式猫眼眼线', '上扬猫眼线|精致眼线', 'face_expr', '面部特征', 'face_marks', '紧贴睫毛根部并在眼尾优雅上挑一抹利落弧度的精致眼线，瞬间放大魅惑感。', '御姐老板娘、歌剧名伶、血族女客、狐娘。', '线条纤细利落，避免粗黑生硬。', '眼尾优雅利落微挑的精致法式猫眼细眼线'],
    ['e7_face_igari_blush', 'delicate rosy flushed blush swept softly under eyes and across nose bridge', '楚楚可怜微红宿醉眼下腮红', '眼下腮红|微醺妆', 'face_expr', '面部特征', 'face_marks', '在眼下与鼻梁轻扫一层透明感淡红晕，宛如微醺或微寒时的娇嫩动人。', '日系水彩少女、害羞差分、森系小精灵。', '透明淡扫最灵动，切忌画成两大坨红高原红。', '眼下与鼻梁轻扫一抹透明感微红的娇嫩眼下腮红'],
    ['e7_face_goth_dark_lips', 'velvety matte deep wine-red or plum-black gothic lipstick', '暗黑哥特深酒红/黑紫唇妆', '暗黑唇妆|复古酒红唇', 'face_expr', '面部特征', 'face_marks', '雾面丝绒质感的深酒红或暗黑梅紫唇色，冷白皮配它绝杀全场！', '血族贵妇、哥特魔女、午夜歌姬、反派御姐。', '哑光丝绒质感比油腻唇蜜高级得多。', '优雅冷艳的复古丝绒哑光深酒红色唇妆'],
    ['e7_face_glossy_jelly_lips', 'soft dewy sheer rose-pink glossy lips with gentle highlight', '水润果冻光泽淡粉唇', '水润淡粉唇|果冻唇', 'face_expr', '面部特征', 'face_marks', '清透粉嫩、仅在下唇中央点出一抹晶莹水润微光的自然少女唇妆。', '甜美少女、韩系/日系厚涂、白天班治愈角色。', '只点一小抹柔和光泽，别涂满像刚吃完猪油。', '清透粉嫩、下唇中央带着晶莹水润微光的自然少女唇妆'],
    ['e7_face_forehead_huadian', 'delicate crimson floral Huadian or silver crescent forehead mark', '眉心朱砂花钿/星月印记', '眉心花钿|额心印记', 'face_expr', '面部特征', 'face_marks', '点绘于两眉之间的古典朱砂梅花花钿或纤细银色新月印记，仙气与仪式感拉满。', '唐宋汉服美人、东方仙子、月神大祭司。', '需要配合中分、空气刘海或无刘海才能完整露出。', '两眉之间精致点绘着一抹古典朱砂花钿（或银色新月）印记'],
    ['e7_face_rosy_nose', 'faintly rosy chilled nose-tip tint', '鼻尖微红冷天害羞感', '微红鼻尖|冬日红鼻头', 'face_expr', '面部特征', 'face_marks', '鼻尖染上一丝极淡的温暖粉红，充满冬日雪景、害羞或刚刚哭过的真实活人感。', '雪原探险少女、水彩插画、委屈/害羞差分。', '点到为止极淡晕染，别画成小丑红鼻子。', '鼻尖泛着一抹淡淡自然粉红的娇俏冬日微寒感'],
    ['e7_face_defined_lower_lashes', 'delicate individually separated slender lower eyelashes', '根根分明精致下睫毛', '精细下睫毛|漫画睫毛', 'face_expr', '面部特征', 'face_marks', '下眼睑细细描出几根纤长柔美、错落分明的下睫毛，立刻提升特写精致度。', '精装插画、乙女向半身、洋娃娃感角色。', '配合特写或胸像效果极其惊艳。', '下眼睑清晰描摹出根根分明、纤长柔美的精致下睫毛'],
    ['e7_face_glowing_cheek_sigils', 'faintly luminescent arcane filigree patterns glowing softly on cheek', '脸颊微透发光魔法花纹', '发光脸纹|魔力面纹', 'face_expr', '面部特征', 'face_marks', '在颧骨或眼尾若隐若现泛起淡青/淡紫微光的纤细魔法纹饰，神秘超凡。', '施法高潮时刻、星灵/精灵高阶法师、异族贵客。', '线条极细如光丝，不要糊满半张脸。', '颧骨与眼尾若隐若现浮现纤细微光魔法纹饰的奇幻细节'],
    ['e7_face_neck_rune_tattoo', 'intricate ancient dark rune tattoo peeking along side of neck', '颈侧古老咒文神秘刺青', '颈侧刺青|魔纹纹身', 'face_expr', '面部特征', 'face_marks', '从衣领边缘沿修长颈侧优雅向上探出的古老暗色符文刺青，危险性感！', '暗影游荡者、契约恶魔、神秘赏金猎人。', '配V领、微敞衬衫领或单肩披发最撩人。', '修长颈侧沿衣领边缘探出一道古老神秘的暗色符文刺青'],
    ['e7_face_sword_brows', 'refined bold straight classical sword eyebrows', '优雅浓密古典剑眉', '剑眉|英气直眉', 'face_expr', '面部特征', 'face_marks', '线条利落微扬如利剑般的清朗浓眉，瞬间立住英气、正直与贵公子气质。', '英气女骑士、东方剑客、俊美少年、执事。', '女生画细一点的英气剑眉又飒又高级。', '线条利落舒展、英气逼人的古典剑眉'],
    ['e7_face_notched_eyebrow', 'stylish subtle scar-notch slit in one eyebrow', '英气个性断眉细节', '断眉|眉骨小疤', 'face_expr', '面部特征', 'face_marks', '一侧眉尾带着一道极小利落的断眉缺口，瞬间增添桀骜不羁的酷感与故事感。', '街头酷妹、赏金猎人、狼尾帅哥、海盗船长。', '缺口只开一小道就够帅。', '一侧眉尾带着一道利落小断眉缺口的桀骜酷飒细节'],
    ['e7_face_star_tear_glitter', 'tiny shimmering silver stardust pearls accented at outer eye corners', '眼角碎钻星尘泪妆', '碎钻泪妆|星尘眼妆', 'face_expr', '面部特征', 'face_marks', '眼角与卧蚕点缀两三颗极细微闪珍珠与银色星尘，宛如坠落眼角的星泪。', '歌剧名伶、深海人鱼、梦幻占星师、节日华服。', '克制在2~4颗细闪微粒最显仙气。', '眼角轻缀数颗细碎微光银色星尘与小米珠的梦幻泪妆'],

    // ===== 奇幻职业与身份：餐馆市井日常 (body_roles_tavern, +7) =====
    ['e7_body_role_florist', 'gentle vintage fantasy florist and magical herb gardener', '优雅复古花艺师/菜园园丁', '花艺师|园丁', 'body_race', '职业气质', 'body_roles_tavern', '指尖沾着花瓣与泥土清香、气质温和沉静的奇幻植物照料者。', '黑潮餐馆魔法菜园管理员、森系温柔角色。', '配草帽、园艺围裙和花剪最贴切。', '气质温润沉静、带着草木清香的奇幻花艺师与魔法园丁'],
    ['e7_body_role_clocksmith', 'nimble streetwise steampunk clockwork tinkerer', '街头灵巧发条机械师', '发条匠|机械修理师', 'body_race', '职业气质', 'body_roles_tavern', '额架护目镜、手指沾染些许机油却目光熠熠的奇巧发条工匠。', '炼金工坊帮手、飞艇修理工、蒸汽都市少年少女。', '配黄铜工具带和发条小鸟最有戏。', '目光灵动、精于精巧机械装置的街头奇幻发条工匠'],
    ['e7_body_role_healer', 'compassionate wandering herbalist healer', '温柔治愈草药医者', '游医|草药医师', 'body_race', '职业气质', 'body_roles_tavern', '眼神澄澈安抚人心、身背药箱与干草药束的温和旅途医者。', '回复系雇员、白天班友善客人、医疗支援角色。', '搭复古医生包和亚麻围巾很有温度。', '眼神温润悲悯、身伴草药清香的奇幻游方草药医者'],
    ['e7_body_role_jolly_owner', 'jolly plump veteran tavern proprietor with hearty laugh', '贪吃圆润酒馆大老板', '酒馆胖老板|豪爽食客', 'body_race', '职业气质', 'body_roles_tavern', '笑容豪爽、身材圆润福态、一看就极懂吃喝的酒馆老伙计。', '白天班豪爽常客、食材批发大商、友善长辈NPC。', '能极大丰富餐馆客人的体型多样性！', '体态圆润福态、满面红光豪爽爱笑的老派酒馆大老板'],
    ['e7_body_role_courier', 'energetic vintage fantasy newspaper courier boy', '优雅复古报童/信使少年', '报童|信使少年', 'body_race', '职业气质', 'body_roles_tavern', '斜挎鼓囊邮差包、戴八角报童帽、脚步轻快传递城中八卦的机灵少年。', '情报传递员、城镇常客、元气跑腿小伙。', '加一叠旧报纸或火漆信封故事感满分。', '戴着八角报童帽、斜挎皮革邮差包的机灵复古奇幻信使少年'],
    ['e7_body_role_appraiser', 'sharp-eyed underground antique appraiser and collector', '地下古董鉴赏师', '古董商|鉴定师', 'body_race', '职业气质', 'body_roles_tavern', '佩戴珠宝放大单边镜、举止优雅却一眼看穿真伪的神秘古玩鉴赏家。', '午夜高消费奇客、稀有道具商人、支线神秘人。', '配半框眼镜、怀表和丝绒手套味极正。', '目光犀利考究、气质儒雅莫测的地下古董鉴赏师'],
    ['e7_body_role_mixologist', 'composed nocturnal cocktail mixologist behind dark bar', '夜间静谧调酒师', '调酒师|夜班吧台手', 'body_race', '职业气质', 'body_roles_tavern', '举手投足如优雅魔术般从容调制奇幻夜光特饮的午夜吧台灵魂。', '黑潮餐馆午夜班核心雇员、高人气冷峻男女角色。', '白衬衫+马甲+袖箍+调酒雪克杯绝杀。', '举止从容优雅、专注调制奇幻特饮的午夜静谧调酒师'],

    // ===== 奇幻职业与身份：贵族冒险神秘 (body_roles_epic, +8) =====
    ['e7_body_role_exiled_prince', 'melancholic exiled noble prince in weathered finery', '落魄流浪亡国王子', '流浪王子|落难贵族', 'body_race', '职业气质', 'body_roles_epic', '虽衣摆略带风霜磨损，却依旧难掩骨子里高贵忧郁气度的落难王族。', '神秘午夜食客、高人气悲情男主、奇幻RPG伙伴。', '精致旧礼服配破损流浪披风反差绝佳。', '衣摆微染风霜却难掩高贵忧郁气度的落魄流浪王族'],
    ['e7_body_role_siren_diva', 'mesmerizing deep-sea siren songstress with haunting grace', '深海人鱼歌姬/塞壬', '人鱼歌姬|深海塞壬', 'body_race', '职业气质', 'body_roles_epic', '眼眸泛着深海微光、发丝如潮水摇曳的神秘绝美深海歌姬。', '黑潮深海神秘贵宾、午夜异族看板角色。', '配珍珠饰品、鱼鳍耳和冷青月光绝美。', '气质空灵魅惑、仿佛裹挟深海微光与歌声的绝美塞壬歌姬'],
    ['e7_body_role_moon_priestess', 'solemn ethereal high priestess of the moonlight sanctuary', '神殿月光大祭司', '月神祭司|圣殿神女', 'body_race', '职业气质', 'body_roles_epic', '佩戴银月额饰、神态静谧庄严、仿佛能倾听星月低语的圣洁大祭司。', '神殿贵宾、高阶辅助角色、塔罗女祭司卡面。', '银白、月白与午夜蓝配色最显神性。', '神态静谧圣洁、周身沐浴清冷月华的神殿月光大祭司'],
    ['e7_body_role_archmage', 'aloof imperial archmage radiating quiet arcane authority', '高冷皇家首席魔导师', '大魔导师|首席法师', 'body_race', '职业气质', 'body_roles_epic', '气场沉稳威严、指尖仿佛随时能编织高阶禁咒的顶尖魔导贵族。', '高阶奇幻VIP、肉鸽强力法系核心、Boss级角色。', '华丽法袍加悬浮魔导书或法杖威严感十足。', '气场沉稳高傲、散发深不可测魔力威压的皇家首席大魔导师'],
    ['e7_body_role_ringmaster', 'flamboyant mysterious circus ringmaster and illusionist', '神秘马戏团团长/魔术师', '魔术师|马戏团长', 'body_race', '职业气质', 'body_roles_epic', '斜戴礼帽、笑容戏谑莫测、指间翻飞塔罗与彩焰的华丽幻术师。', '午夜奇异访客、肉鸽趣味机制角色、反派魅力角。', '燕尾礼服+红黑金配色+扑克/塔罗绝配。', '笑容戏谑迷人、气质华丽诡谲的奇幻马戏团长与大魔术师'],
    ['e7_body_role_corsair_lady', 'daring charismatic female privateer pirate captain', '英气女海盗私掠船长', '女海盗船长|私掠船长', 'body_race', '职业气质', 'body_roles_epic', '自信洒脱、眉宇英气张扬、征服黑潮怒海的传奇女船长。', '黑潮深海传奇食材商、强气御姐、冒险主角。', '肩披大衣+宽腰带+长靴帅气逼人。', '自信豪迈、英气张扬的传奇深海女私掠船长'],
    ['e7_body_role_immortal_blade', 'aloof transcendent eastern sword immortal with serene aura', '古典东方清冷剑仙', '东方剑仙|清冷道君', 'body_race', '职业气质', 'body_roles_epic', '白衣胜雪、眉目如画却不染尘埃的东方仙侠高阶剑修气质。', '东方异乡贵客、水墨/仙侠风立绘、高冷美男/御姐。', '配广袖长袍、长剑与飘逸长发仙气封顶。', '超凡脱俗、眉目清冷不染凡尘的古典东方剑仙'],
    ['e7_body_role_ghost_countess', 'hauntingly elegant phantom countess of a forgotten manor', '幽灵古堡优雅伯爵夫人', '古堡伯爵夫人|幽灵贵妇', 'body_race', '职业气质', 'body_roles_epic', '身姿高雅凄美、仿佛从百年维多利亚油画中走出的幽灵贵族女主人。', '黑潮午夜幽灵食客、哥特悬疑女主。', '配黑蕾丝面纱、苍白肤色与微透明衣摆氛围绝佳。', '宛如从百年油画中步出的凄美高雅古堡幽灵伯爵夫人'],

    // ===== 肤色、体型与头身比 (body_build, +12) =====
    ['e7_body_bronze_skin', 'warm sun-kissed rich bronze skin tone', '古铜健康阳光肤色', '古铜肤色|健康棕肌', 'body_race', '肤色体态', 'body_build', '泛着健康阳光光泽的浓郁古铜肤色，充满力量与异域生命力。', '沙漠旅人、深海船长、阳光女猎手。', '配浅金、银白发色或白色布料撞色极美。', '健康亮泽、富有阳光生命力的浓郁古铜肤色'],
    ['e7_body_ebony_skin', 'luminous deep rich ebony-brown skin tone', '深邃乌木巧克力高级肤色', '黑皮高级肤色|乌木肌', 'body_race', '肤色体态', 'body_build', '质感丝绒般温润深邃的高级深棕乌木肤色，配金饰与白发美到失语！', '异域贵族、暗精灵/南境祭司、高颜值多样性角色。', '高光用暖金或冷蓝反光勾勒立体度绝佳。', '温润如丝绒般深邃高级的乌木深棕肤色'],
    ['e7_body_ghostly_ash_skin', 'otherworldly pale cool ash-gray phantom skin', '冷灰幽灵苍白肤色', '苍灰幽灵肤|暗精灵灰肤', 'body_race', '肤色体态', 'body_build', '毫无血色、带着冷灰或淡蓝紫调的非人苍白肤色，神秘幽冷。', '幽灵客人、暗精灵、亡灵贵族、石像鬼异族。', '避免普通人类角色误用，专供奇幻异族。', '毫无血色、泛着幽冷淡灰蓝调的非人幽灵苍白肤色'],
    ['e7_body_petite_ratio', 'cute youthful petite 5.5-head anime proportions', '娇小少女头身比（5.5~6头身）', '少女比例|六头身', 'body_race', '肤色体态', 'body_build', '比Q版更修长、比御姐更显幼态娇小的经典日系萌系少女黄金头身比。', '见习学徒、童话萝莉少女、元气魔法少女。', '全身像时极易控制出可爱灵动的比例。', '娇小玲珑、充满少女萌感的五点五至六头身二次元黄金比例'],
    ['e7_body_model_ratio', 'statuesque slender 8.5-head runway model proportions', '修长九头身模特优雅比例', '九头身|超模修长比例', 'body_race', '肤色体态', 'body_build', '双腿修长、肩颈舒展的极致高挑优雅成年比例，撑起一切长风衣与礼服。', '老板娘、高挑女骑士、血族领主、时尚立绘。', '全身像穿长摆大衣或阔腿裤气场无敌。', '高挑修长、肩颈舒展的九头身优雅成年模特比例'],
    ['e7_body_fragile_beauty', 'delicate frail porcelain-like slender silhouette', '纤弱清冷病美人气质', '病弱美人|纤细破碎感', 'body_race', '肤色体态', 'body_build', '肩线纤细、锁骨微凸、透着易碎琉璃般清冷美感的古典病美人身姿。', '幽灵贵妇、忧郁学者、落难贵族、凄美角色。', '配宽松长袖或厚毛领披风更能衬出纤弱反差。', '肩线纤瘦、带着易碎琉璃般清冷美感的古典病弱美人身姿'],
    ['e7_body_toned_athletic', 'toned lean athletic build with subtle sculpted arms', '精壮肌肉线条利落身形', '精瘦肌肉|干练健美体态', 'body_race', '肤色体态', 'body_build', '线条紧致流畅不臃肿、透出常年历练爆发力的精干健美身形。', '怪物猎人、剑士、游侠、英气男女战职。', '挽袖露出利落小臂线条最有说服力。', '线条紧致流畅、充满爆发力与干练美感的精瘦健美体态'],
    ['e7_body_soft_chubby_cute', 'soft huggable round cheeks and gentle plump figure', '圆润软萌童颜治愈感', '软萌圆脸|治愈微胖', 'body_race', '肤色体态', 'body_build', '脸颊软糯饱满、身形圆润柔和，自带毫无攻击性的可爱治愈亲和力。', '甜品学徒、善良老板、童话小精灵、治愈NPC。', '避免尖下巴网红脸，保留柔和圆润下颌线。', '双颊软糯饱满、体态柔和圆润的温暖治愈童颜气质'],
    ['e7_body_ballet_posture', 'poised upright aristocratic ballet dancer posture', '挺拔端庄芭蕾舞者仪态', '优雅仪态|天鹅挺拔站姿', 'body_race', '肤色体态', 'body_build', '脊背笔直修长、双肩优雅打开下沉、举手投足如古典芭蕾般端庄。', '贵族大小姐、高级执事、宫廷乐师、优雅老板娘。', '瞬间消除站姿驼背和木偶僵硬感。', '脊背修长挺拔、双肩舒展下沉的优雅古典芭蕾舞者仪态'],
    ['e7_body_languid_slouch', 'artistic relaxed languid posture leaning casually', '慵懒微驼文艺颓废体态', '慵懒颓废体态|松弛站姿', 'body_race', '肤色体态', 'body_build', '重心微卸、双肩松弛微垂，带着熬夜天才或浪荡诗人的迷人慵懒颓废感。', '古怪炼金师、夜猫子侦探、厌世帅哥。', '搭松垮外套或微敞领口松弛感满分。', '双肩松弛微垂、透着迷人文艺颓废气息的慵懒随性体态'],
    ['e7_body_broad_reliable', 'broad-shouldered sturdy reliable elder-brother build', '宽阔稳重可靠长兄体格', '宽肩稳重|可靠壮硕体格', 'body_race', '肤色体态', 'body_build', '宽阔厚实的双肩与沉稳挺拔的身躯，一眼给人极其踏实的安全感。', '资深主厨、骑士队长、老练猎手、守护型男角色。', '穿双排扣厨师服或厚皮大衣极有安全感。', '双肩宽阔厚实、身姿沉稳可靠的踏实长兄体格'],
    ['e7_body_artistic_hands', 'long slender artistic pianist fingers and delicate wrists', '修长骨感艺术手指与腕线', '骨感修长手|钢琴家手指', 'body_race', '肤色体态', 'body_build', '指节纤细修长、骨感优雅如钢琴家般的迷人双手，大幅提升手部动作美感。', '执事、魔术师、占卜师、所有手部互动与特写！', '务必同时在负向勾选「防手部畸形」。', '指节纤细修长、骨感优雅如钢琴家般的迷人双手与手腕线条'],

    // ===== 异族特征：兽耳兽尾与翼族 (body_races_beast, +9) =====
    ['e7_body_floppy_dog_ears', 'fluffy floppy golden or dark hound dog ears and wagging tail', '毛绒垂耳忠犬大狗耳', '垂耳狗耳|忠犬兽人', 'body_race', '异族特征', 'body_races_beast', '柔软垂落在发侧的毛茸茸大狗耳配蓬松尾巴，忠诚热情治愈感爆棚！', '忠犬系男学徒、元气店员、兽族友善食客。', '记得负向加「防四耳」避开多长人耳。', '发侧柔软垂落的毛绒大狗耳与灵动摇摆的蓬松犬尾'],
    ['e7_body_fawn_ears', 'alert delicate deer fawn ears and tiny fluffy white tail', '机警小鹿耳与短绒尾', '小鹿耳|鹿族少女', 'body_race', '异族特征', 'body_races_beast', '灵巧微侧的毛绒小鹿耳配俏皮短绒尾（可搭小巧鹿角），森系灵动。', '雾葬橡林采药少女、森林小精灵、治愈系异客。', '配鼻梁淡雀斑和亚麻裙宛如森林精灵。', '灵巧微侧的毛绒小鹿双耳与俏皮蓬松短绒鹿尾'],
    ['e7_body_squirrel_tail', 'tiny round squirrel ears and massive ultra-fluffy curled tail', '毛茸茸松鼠大蓬尾', '松鼠尾|超大毛绒尾', 'body_race', '异族特征', 'body_races_beast', '比人还高半截、卷曲蓬松得像大云朵般的超萌松鼠尾巴！', '贪吃坚果/甜点的小食客、元气烘焙学徒。', '巨大蓬松尾巴本身就是绝佳的背景构图剪影。', '圆巧可爱的松鼠小耳与卷曲高耸的超大毛绒松鼠尾'],
    ['e7_body_leopard_ears', 'sleek spotted leopard or tiger ears with long graceful tail', '优雅豹耳/虎耳猛兽族', '豹耳虎耳|大猫兽人', 'body_race', '异族特征', 'body_races_beast', '圆润有力的豹耳或虎耳配修长灵动的大猫长尾，野性高贵又帅气。', '高冷女猎手、异域猛兽贵宾、强力近战雇员。', '耳背微带细腻斑纹细节极其高级。', '圆润野性的豹耳（或虎耳）与修长优雅摆动的大猫长尾'],
    ['e7_body_dragon_tail', 'majestic sleek scaled dragon tail with subtle fin ridge', '威严带鳞金龙长尾', '龙尾|古龙异族尾', 'body_race', '异族特征', 'body_races_beast', '覆盖细腻金属光泽鳞片与优雅鳍脊的修长龙尾，古老威严气场拉满。', '龙族高消费贵宾、东方/西方龙裔主角。', '与龙角和竖瞳搭配完整度满分。', '覆盖细腻光泽鳞片与优雅脊鳍的威严修长龙尾'],
    ['e7_body_butterfly_wings', 'iridescent translucent stained-glass butterfly fairy wings', '半透明梦幻蝶翼/精灵薄翅', '蝴蝶翅膀|妖精薄翅', 'body_race', '异族特征', 'body_races_beast', '如彩绘玻璃般半透明且泛着细腻虹彩纹路的轻盈蝴蝶妖精薄翅。', '花妖、梦境精灵、奇幻森系女主。', '选暗蓝紫或翡翠绿蝶翼比荧光粉更显高级。', '背后优雅舒展的半透明虹彩纹路梦幻蝴蝶精灵薄翅'],
    ['e7_body_raven_wings', 'dramatic large obsidian-black feathered raven wings', '乌鸦/堕天使暗黑鸦羽翼', '黑羽翅膀|堕天使翼', 'body_race', '异族特征', 'body_races_beast', '泛着蓝紫金属光泽的宽大漆黑乌鸦羽毛双翼，凄美暗黑压迫感爆棚！', '堕天使、暗夜守望者、午夜黑潮神秘客。', '半收拢垂在身后最适合竖版人物立绘。', '泛着深蓝紫金属光泽、半收拢于身后的宽大漆黑乌鸦羽翼'],
    ['e7_body_light_wings', 'ethereal luminous translucent wings woven from pure golden starlight', '发光能量魔法光翼', '光翼|星光魔法翅', 'body_race', '异族特征', 'body_races_beast', '没有实体羽毛、纯粹由流动星光与魔法粒子凝结而成的半透明圣洁光翼。', '高阶魔导师爆发、星灵、神明形态卡面。', '在暗调背景中自发光效果极度震撼。', '由流动星光与纯粹魔法微粒凝结而成的半透明璀璨光翼'],
    ['e7_body_nekomata_tails', 'mystical twin forked cat tails of an eastern Nekomata', '双尾猫妖长尾（猫又）', '双尾猫|猫又异族', 'body_race', '异族特征', 'body_races_beast', '优雅分叉舞动的两条修长灵动猫尾，自带东方妖怪的神秘与俏皮。', '东方奇幻店员、和风妖怪食客、神秘猫娘。', '双尾交错成心形或S形构图极美。', '在身后优雅交错摆动的神秘东方猫又双尾'],

    // ===== 异族特征：精灵、角族、血族与神秘非人 (body_races_mystic, +9) =====
    ['e7_body_droopy_darkelf_ears', 'extra-long gracefully drooping dark-elf ears', '尖长垂耳暗夜精灵耳', '长垂精灵耳|暗精灵长耳', 'body_race', '异族特征', 'body_races_mystic', '比普通精灵耳更修长并向两侧微微水平/低垂的优雅尖耳，高冷凄美。', '暗夜精灵、深林古族、高冷奇幻法师。', '沿长耳廓挂一枚银链耳骨夹绝杀。', '修长纤细、优雅微垂于发丝两侧的暗夜精灵长尖耳'],
    ['e7_body_broken_horn', 'asymmetric single small obsidian horn or weathered broken demon horn', '额头小巧恶魔单角/断角', '单角|断角恶魔', 'body_race', '异族特征', 'body_races_mystic', '独角或一侧留有历战断痕的不对称恶魔角，故事感与叛逆帅气直接拉满！', '历战恶魔猎手、叛逆异族少年、午夜硬汉食客。', '断角处可缠一圈旧红绳或金环做装饰。', '额侧生有一枚带着历战微痕的不对称暗色小恶魔角'],
    ['e7_body_oryx_horns', 'tall slender straight spiraled antelope horns', '优雅细长羚羊螺旋角', '螺旋直角|神圣羊角', 'body_race', '异族特征', 'body_races_mystic', '如长矛般优雅笔直向上延伸、带细腻螺旋纹理的高贵长角。', '沙漠神裔、古老异族贵族、神秘祭司。', '竖图记得给头顶多留呼吸空间防切角。', '优雅笔直向上延伸、带有细腻螺旋刻纹的修长异族长角'],
    ['e7_body_vine_body', 'ethereal dryad features with blooming vines and tiny blossoms twining arms', '花藤枝蔓缠绕身躯的植物异族', '植物异族|花藤缠身', 'body_race', '异族特征', 'body_races_mystic', '纤细活体藤蔓与绽放小花自然沿着手臂和颈侧生长，非人自然之美。', '森林树灵、魔法菜园古灵、德鲁伊高阶形态。', '藤蔓疏密有致，保留清晰人物剪影。', '纤细嫩绿藤蔓与微光小花沿手臂与颈侧自然缠绕生长的植物异族特征'],
    ['e7_body_nebula_skin', 'translucent cosmic nebula skin shimmering with tiny distant stars', '半透明星云皮肤的星灵族', '星灵族|星空皮肤', 'body_race', '异族特征', 'body_races_mystic', '手脚末端或皮肤深处仿佛透明化为深邃蓝紫星云与微闪星辰，超凡绝美！', '星灵贵客、占星神明、午夜奇幻顶级异族。', '保留清晰精致的五官面部，星云感重点放在手腕/发梢/局部肌肤。', '四肢末端渐变为半透明深邃蓝紫星云与微闪星辰的奇幻星灵特征'],
    ['e7_body_chest_crystal', 'glowing faceted arcane crystal core embedded smoothly at collarbone', '胸口/额头镶嵌发光魔石晶核', '发光晶核|魔石嵌入', 'body_race', '异族特征', 'body_races_mystic', '锁骨中央或眉心天然嵌生一颗切面通透、散发柔和呼吸微光的魔力晶核。', '人造魔像少女、水晶龙裔、古代炼金造物。', '晶核色调与瞳色一致极具统一设计感。', '锁骨中央天然嵌生着一枚散发柔和呼吸微光的切面魔力晶核'],
    ['e7_body_windup_key', 'ornate antique brass clockwork wind-up key protruding from back', '背部精致发条钥匙（发条人偶）', '发条钥匙|人偶发条', 'body_race', '异族特征', 'body_races_mystic', '背后探出一枚雕花精致的复古黄铜大发条钥匙，童话诡谲萌点拉满！', '自动人偶侍女、蒸汽机械少女、回眸/侧面立绘。', '侧面或四分之三回眸视角最能看清发条轮廓。', '背后精致探出一枚复古雕花黄铜大发条钥匙的古董人偶特征'],
    ['e7_body_mermaid_tail', 'iridescent deep-sea mermaid tail shimmering with opalescent scales', '半鱼尾深海人鱼异族形态', '人鱼尾|深海鱼尾', 'body_race', '异族特征', 'body_races_mystic', '下半身化作修长优雅、泛着深海蓝绿珠光鳞片与轻纱般鱼鳍的绝美人鱼尾。', '深海塞壬、黑潮深海神话角色、全身奇幻插画。', '需要全身像构图并留足尾鳍舒展空间。', '下半身化作泛着深海蓝绿珠光鳞片与轻纱般宽大尾鳍的绝美人鱼形态'],
    ['e7_body_seraph_wings', 'ethereal multi-winged seraphic halo and veiled-eye sacred motif', '圣洁遮目多翼天使异相', '多翼天使|圣洁异相', 'body_race', '异族特征', 'body_races_mystic', '头后环绕多层几何圣环、数对洁白羽翼轻覆眼周或身侧的庄严神性异相。', '高阶神使、暗黑奇幻圣域Boss、塔罗审判牌。', '神圣中带一丝微诡谲的庄严敬畏感，视觉极其震撼。', '头顶悬浮繁复圣洁光环、身伴多层轻盈羽翼的庄严神性多翼天使异相'],
  ];

  for (const r of rows) {
    add(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11]);
  }

  window.PROMPT_CURATED_PARTS.push(items);
})();
