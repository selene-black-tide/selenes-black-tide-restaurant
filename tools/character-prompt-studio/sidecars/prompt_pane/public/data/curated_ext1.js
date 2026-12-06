(function () {
  window.PROMPT_CURATED_PARTS = window.PROMPT_CURATED_PARTS || [];
  const items = [];
  function add(id, en, zh, aliases, cat, subcat, summary, usage, pitfall, geminiZh, extra) {
    items.push(Object.assign({
      id, en, zh,
      aliases: aliases ? aliases.split('|') : [],
      cat, subcat, summary, usage, pitfall, geminiZh
    }, extra || {}));
  }

  // === 扩充：构图与景别 ===
  add('comp_bust', 'bust shot, chest up', '胸口以上半胸像', '半胸像|胸部以上', 'composition', '景别', '裁切在胸口下方，比头像多展示衣领、蝴蝶结和项链。', '展示拉夫领、领结和颈环时最舒服。', '袖口和手部基本露不出来。', '裁切至胸口下方的精致半胸像');
  add('comp_knee_up', 'knees up, three-quarter length', '膝上八分身', '膝盖以上|八分身', 'composition', '景别', '裁切至膝盖附近，能同时看清裙摆、过膝袜和吊袜带。', '展示长裙摆与腿部配饰但不想画整双鞋。', '避免正好切在膝关节正中显得怪，略高于膝盖最自然。', '裁切至膝盖上方的八分身构图');
  add('comp_feet_focus', 'lower body focus, footwear showcase', '下身与鞋履聚焦', '鞋子特写|下装展示', 'composition', '景别', '聚焦裙摆、长筒袜与复古皮靴的局部镜头。', '单独测试玛丽珍鞋、绑带长靴或腿环细节。', '不需要露脸时再用。', '聚焦下装与复古鞋履细节的局部构图');
  add('comp_birds_eye', 'bird-eye view, extreme top-down', '极高顶视鸟瞰', '正上方俯拍', 'composition', '视角', '几乎从人物头顶正上方垂直俯拍，极强戏剧张力。', '倒卧花丛、被魔法阵环绕、特殊海报构图。', '非常考验人体透视，新手慎用，容易把头画极大。', '极具张力的高空顶视鸟瞰构图');
  add('comp_worms_eye', 'worm-eye view, dramatic low angle', '极低贴地仰拍', '贴地仰视', 'composition', '视角', '镜头几乎贴着地面向上仰望，人物如巨人般极具压迫感。', 'Boss 降临、高大异族贵宾压迫出场。', '鞋底会占很大面积，日常对话立绘别用。', '贴近地面的戏剧性低角度仰拍视角');
  add('comp_framing_window', 'framed by an arched window or doorway', '窗框/门框套画构图', '门框构图|前景框架', 'composition', '构图法', '用复古拱窗或餐馆木门框住人物，天然拉出纵深和窥视故事感。', '老板娘迎客、窗边沉思、氛围感插画。', '做需要抠透明底的纯立绘时不要加。', '以复古木质门窗作为前景框架的纵深构图');
  add('comp_diagonal', 'diagonal composition, dynamic slant', '对角线动感构图', '斜线构图', 'composition', '构图法', '人物动作或披风沿画面对角线延伸，天然带速度与冲击感。', '肉鸽攻击卡面、挥剑、奔跑转身。', '站桩对话立绘用直立构图更稳。', '沿画面对角线展开的动感张力构图');
  add('comp_head_tilt', 'slight head tilt, curious expression', '微微歪头杀', '歪头|俏皮歪头', 'composition', '视角', '头部轻轻歪斜约 15 度，瞬间增加俏皮、好奇或微妙危险感。', '几乎百搭所有二次元少女与神秘异客。', '别歪太狠，超过 30 度会像落枕。', '头部微微轻歪的灵动俏皮姿态');

  // === 扩充：体态与异族特征 ===
  add('race_bunny_ears', 'long rabbit ears, fluffy bunny tail', '垂耳/竖耳兔耳', '兔耳|兔娘', 'body_race', '异族特征', '修长柔软的直立或微垂兔耳，俏皮可爱或爱丽丝童话感极强。', '童话风客人、甜点侍者、敏捷异族。', '同样建议负向加防四耳词。', '毛茸茸的修长兔耳与软糯小兔尾');
  add('race_wolf_ears', 'wolf ears, bushy wolf tail', '狼耳与蓬松狼尾', '狼人|犬科兽耳', 'body_race', '异族特征', '线条更硬朗尖锐的狼耳配粗壮蓬松大尾，野性帅气。', '地牢采购猎人、狼人异族食客、护卫。', '与狐耳区别在于更粗犷厚实、眼神更锐利。', '野性帅气的深色狼耳与蓬松大狼尾');
  add('race_deer_antlers', 'delicate wooden antlers with small leaves', '枝桠鹿角（森系）', '森灵鹿角|树枝角', 'body_race', '异族特征', '如枯木枝桠般分叉并点缀嫩叶或小花的鹿角，极配雾葬橡林！', '森林守护者、雾葬橡林古老异客、草药商。', '角上点缀 2~3 片小叶或微光露珠非常惊艳。', '头顶生有宛如古木枝桠并点缀微光嫩叶的优雅鹿角');
  add('race_goat_horns', 'spiral ram horns', '盘旋羊角', '盘羊角|螺旋角', 'body_race', '异族特征', '绕耳侧优美螺旋卷曲的复古羊角，神秘学与塔罗感极强。', '占卜师、古老恶魔贵族、午夜神秘客。', '绕耳生长不容易顶出画框，构图很友好。', '沿耳侧优雅螺旋盘绕的复古羊角');
  add('race_elf_dark', 'dark elf, warm dusky skin, silver hair, pointy ears', '暗精灵特征组合', '黑精灵|深肤银发精灵', 'body_race', '异族特征', '冷调深棕/灰紫肤色配银白长发与尖耳，奇幻高贵感直接拉满。', '午夜黑潮高阶贵宾、暗影刺客或法师。', '银发与深肤色反差极美，压色板辨识度超高。', '深邃灰棕肤色配银白长发与修长尖耳的优雅暗精灵');
  add('race_vampire', 'vampire aesthetic, pale skin, subtle fangs, crimson eyes', '古典吸血鬼特征', '血族|暗夜贵族', 'body_race', '异族特征', '瓷白皮肤、微露尖牙、绯红眼眸与冷峻贵族气质。', '午夜餐厅常客、红酒鉴赏家、哥特 BOSS。', '配贾博领饰或高领斗篷立刻对味。', '瓷白肤色、绯红双眸与微露尖牙的古典血族气质');
  add('race_slime_girl', 'translucent jelly-like hair tips, water droplets', '史莱姆/水元素特征', '半透水发|果冻发梢', 'body_race', '异族特征', '发梢与指尖呈晶莹半透明水凝质感，带细小水珠光泽。', '奇幻异族食客、深海/水元素少女。', '五官保持清晰实态，只在发尾做半透明质感。', '发梢呈晶莹半透明水凝质感并泛起微光的水元素异族');
  add('race_doll_joints', 'ball-jointed doll joints on wrists and elbows', '球形人偶关节（BJD）', '人偶关节|陶瓷关节', 'body_race', '异族特征', '手腕、手肘或膝盖处可见精致瓷白色球形机械/陶瓷关节。', '暗黑童话人偶侍者、炼金人造人雇员。', '穿分体袖或短袖时才看得见关节。', '手腕与肘部带有精致复古陶瓷球形人偶关节');
  add('race_crystal_horns', 'translucent glowing crystal horns', '发光水晶角', '晶石角|宝石角', 'body_race', '异族特征', '如紫水晶或冰晶般半透明折光的奇幻晶体双角。', '高魔异族、炼金结晶生物、稀有贵宾。', '紫水晶或青晶刚好贴合黑潮餐馆午夜配色。', '散发半透明折光微晕的精致水晶双角');
  add('race_feathered_ears', 'feathered wings instead of ears, harpy motif', '羽翼状耳饰/鸟族特征', '羽耳|鸟族异客', 'body_race', '异族特征', '双耳位置生长出一对精致小巧的羽毛耳翼，轻盈空灵。', '天空旅人、猫头鹰/渡鸦系异族客人。', '羽毛色与发色形成冷暖撞色更好看。', '耳侧生有轻盈精致的小巧羽翼状耳羽');
  add('race_snake_eyes', 'golden reptile slit pupils, subtle neck scales', '蛇族异客特征', '蛇瞳|细鳞', 'body_race', '异族特征', '琥珀金竖瞳搭配耳后与颈侧少量微光翡翠/暗金细鳞。', '冷静危险的蛇族食客、毒药炼金师。', '保持人形美感，鳞片仅作点缀。', '琥珀金色竖瞳与颈侧微光细鳞的神秘蛇族特征');
  add('race_long_neck', 'graceful slender neck, visible collarbones', '修长天鹅颈与锁骨', '优雅颈线', 'body_race', '肤色体态', '舒展优雅的肩颈与精致锁骨线条，极显气质与礼服高级感。', '露肩装、方领、佩戴颈环与项链时必加。', '不要写过长变成怪异比例。', '优雅舒展的修长颈部与精致锁骨线条');
  add('race_youth_boy', 'androgynous youth, slender boyish build', '清秀少年/中性美少年', '美少年|中性体态', 'body_race', '肤色体态', '骨架清瘦、眉眼俊秀、介于少年与青年间的灵动美感。', '年轻侍者、见习炼金师、乙女向男客。', '想保留英气就加利落眉形与修身马甲。', '身形清瘦俊秀的灵动美少年体态');
  add('race_rugged_man', 'rugged mature man, light stubble, broad jaw', '沧桑硬汉/成熟大叔', '大叔|胡茬硬汉', 'body_race', '肤色体态', '略带胡茬、下颌线条硬朗、眼神沉稳有故事的成熟男性。', '老猎人、主厨、冒险公会老手。', '二次元模型容易把大叔画太嫩，必须加 stubble 胡茬与清晰下颌线。', '下颌线条硬朗、留有淡淡胡茬的沉稳成熟硬汉');
  add('race_freckled_tan', 'sun-kissed golden skin, healthy glow', '阳光蜜糖肌', '蜜糖肤色|健康阳光肌', 'body_race', '肤色体态', '温暖通透的蜜糖金色皮肤，充满阳光活力。', '野外采购员、南境旅人、热情厨娘。', '配象牙白或浅金服饰对比度超绝。', '健康通透的温暖蜜糖肤色');
  add('race_vitiligo', 'artistic delicate vitiligo patches on cheek', '艺术感白斑皮肤印记', '双色肌理', 'body_race', '肤色体态', '深肤色脸颊与手背带有柔和自然的浅色皮肤印记，独特又温柔。', '高辨识度个性原创角色设计。', '注明柔和自然边缘，避免画成脏污。', '脸颊与手背带有柔和独特浅色印记的个性肤色');

  // === 扩充：发型与发色 ===
  add('hair_air_bangs', 'wispy see-through air bangs', '轻盈空气刘海', '薄刘海|氧气刘海', 'hair', '刘海', '薄透轻盈、微微露出额头皮肤的温柔刘海，自然减龄。', '现代二次元、清新少女、治愈角色。', '不会像厚齐刘海那样显得呆板。', '轻盈薄透、微露额头的温柔空气刘海');
  add('hair_choppy_bangs', 'choppy asymmetrical bangs', '参差碎刘海/狗啃刘海', '不规则碎刘海', 'hair', '刘海', '长短错落的个性碎刘海，带点鬼马精灵、叛逆或假小子气质。', '古灵精怪学徒、暗黑少女、朋克/街头角色。', '适合配短发或狼尾。', '长短错落富有灵气的个性参差碎刘海');
  add('hair_sidelocks', 'long framing sidelocks along cheeks', '修饰脸颊的长鬓发', '龙须刘海|长鬓角', 'hair', '刘海', '盘发或扎马尾时特意留出两缕垂落脸侧的长鬓发，温柔又修脸。', '盘发、高马尾、低发髻角色强烈推荐搭配！', '没有鬓发直接全盘上去容易显得额头大脸圆。', '双颊两侧自然垂落两缕柔和修颜的长鬓发');
  add('hair_fishtail', 'intricate fishtail braid', '精致鱼骨辫', '鱼骨编发', 'hair', '扎法', '比三股麻花更细密交错如鱼骨的浪漫编发，充满奇幻森系仙气。', '精灵少女、花草魔法师、温柔女客。', '半身或侧身构图才看得清编织纹路。', '纹理细密浪漫的森系精致鱼骨长辫');
  add('hair_half_up', 'half-up half-down hairstyle with ribbon', '公主半扎发', '半披发|半扎马尾', 'hair', '扎法', '上半部分头发用发带或发夹束在脑后，下半部分自然披肩，温柔端庄。', '大小姐、优雅店员、复古维多利亚穿搭百搭款。', '既不挡脸又保留长发飘逸感，极度稳妥。', '上束丝带、下披柔顺长发的典雅公主半扎发');
  add('hair_braided_crown', 'braided crown hairstyle, halo braid', '编发花环盘发（冠冕辫）', '绕头麻花辫|欧式盘发', 'hair', '扎法', '将麻花辫如皇冠般环绕头顶一圈盘起，古典中世纪圣洁典雅。', '中世纪女老板、牧师、传统奇幻贵族。', '可顺手在编发间点缀几朵小干花或银饰。', '宛如冠冕般环绕头顶的古典中世纪编发盘发');
  add('hair_messy_bun', 'loose messy bun with stray hair strands', '慵懒松散丸子头', '凌乱盘发|居家丸子头', 'hair', '扎法', '随手挽起的松散丸子头配几缕垂落碎发，极具后厨忙碌或熬夜烟火气。', '忙碌的女厨师、熬夜炼金师、居家日常。', '加一支木簪或羽毛笔插在发髻里超有戏！', '随手挽起、散落几缕慵懒碎发的松散丸子头');
  add('hair_low_ponytail', 'gentle low ponytail tied at nape', '温柔低马尾', '低扎马尾', 'hair', '扎法', '在颈后低处松松系起的长马尾，温柔沉静、知性可靠。', '温柔大姐姐、文雅男执事、学者。', '配一条丝绒长发带垂落更好看。', '在颈后用丝带轻束的知性温柔低马尾');
  add('hair_undercut', 'stylish undercut, shaved side', '酷飒侧铲短发', '铲青|酷飒短发', 'hair', '扎法', '一侧发丝剃短露出耳骨与耳钉，另一侧留长斜拨，酷飒凌厉。', '赛博朋克、帅气女猎人、叛逆佣兵。', '古典维多利亚风别用。', '一侧利落剃短、另一侧斜拨的酷飒不对称短发');
  add('hair_fluffy_curls', 'fluffy short curly hair, sheep curls', '软糯蓬松小卷短发', '羊毛卷|蓬松短卷', 'hair', '发质', '毛茸茸如小羊羔般柔软蓬松的短卷发，元气治愈又显发量。', '可爱学徒、吟游少年、田园精灵。', '配贝雷帽或草帽可爱度翻倍。', '如云朵般蓬松柔软的俏皮短卷发');
  add('hair_straight_silky', 'sleek straight silky hair, glossy sheen', '顺滑丝绸黑长直/直发', '顺直长发|柔顺直发', 'hair', '发质', '毫无毛躁、垂坠顺滑如瀑布的经典直发，清冷高级。', '高冷御姐、东方古风、姬发式绝配。', '加一抹柔和天使光环高光更有质感。', '如丝绸般顺滑垂坠的柔亮长直发');
  add('hair_windswept', 'windswept flowing hair, floating strands', '随风飞扬动感发丝', '风吹长发|飘逸发丝', 'hair', '发质', '几缕灵动发丝随气流轻轻扬起，立刻打破立绘死板静止感。', '几乎所有插画、卡面、动态立绘都能加！', '写“微风轻拂”即可，大狂风容易把脸吹糊。', '随微风轻盈飘扬的灵动发丝');
  add('hair_chestnut', 'warm chestnut brown hair', '暖栗棕发色', '栗色头发|暖棕发', 'hair', '发色', '温暖柔和的深栗棕色，自然耐看、亲和力极强。', '白天班人类客人、田园少女、亲切厨师。', '和暖棕木质餐厅配色高度统一。', '温润柔和的自然暖栗棕色秀发', { swatch: '#8a4836' });
  add('hair_ash_brown', 'muted ash brown hair', '冷调亚麻灰棕发', '亚麻棕|冷棕发', 'hair', '发色', '带一点冷灰调的高级亚麻棕，文艺低调不显土。', '学院风、侦探、冷淡系日常角色。', '非常适合低饱和莫兰迪或阴暗奇幻画风。', '自带文艺高级感的冷调亚麻灰棕色秀发', { swatch: '#6f5c53' });
  add('hair_emerald', 'deep forest green hair', '深森墨绿发色', '墨绿发|森绿发', 'hair', '发色', '浓郁沉稳的森林墨绿，神秘优雅且不刺眼。', '森林精灵、草药炼金师、雾葬橡林角色。', '避免写 neon green 变荧光绿，用 deep forest green。', '沉稳神秘的深森林墨绿色秀发', { swatch: '#1e6f50' });
  add('hair_sakura_pink', 'soft muted dusty rose pink hair', '雾面干枯玫瑰粉发', '灰粉发|淡樱花粉', 'hair', '发色', '带灰调的柔和玫瑰粉，甜美而不廉价刺眼。', '温柔魔法少女、甜点师、乙女角色。', '降低饱和度比荧光芭比粉耐看一百倍。', '温柔雅致的雾面淡玫瑰粉色秀发', { swatch: '#f68187' });
  add('hair_teal', 'deep ocean teal hair', '深海孔雀青发色', '青绿发|海蓝青发', 'hair', '发色', '深邃冷艳的深海青绿，自带黑潮深海神秘感。', '深海异族、冷艳法师、午夜神秘客。', '与金色眼眸或暗金饰品绝配。', '深邃冷艳的深海孔雀青色秀发', { swatch: '#134c4c' });
  add('hair_auburn', 'rich copper auburn hair', '赤铜红棕发色', '红铜发|姜红发', 'hair', '发色', '如秋日枫叶与红铜般的温暖赤棕色，热情鲜明。', '女骑士、热情酒馆老板娘、凯尔特奇幻风。', '搭翡翠绿眼眸是公认神级配色。', '温暖鲜明的秋日赤铜红棕色秀发', { swatch: '#c64524' });
  add('hair_two_tone', 'split two-tone hair, half black half white', '左右阴阳双色发', '拼色发|黑白双色发', 'hair', '发色', '左右对称一黑一白（或一紫一银）的戏剧性双色发。', '极具个性的反派、双面人格异客、哥特角色。', '写清左右各是什么颜色，避免画成斑马条纹。', '极具辨识度的左右分色黑白双色秀发');
  add('hair_streaks', 'subtle glowing cyan hair streaks', '发间几缕微光挑染', '荧光挑染|魔法挑染', 'hair', '发色', '深色头发中夹杂两三缕散发微弱冷青或暗金光泽的发束。', '黑潮魔法师、带有异空间印记的猎人。', '只加几缕点睛，别染成整头荧光色。', '深色发丝间夹杂几缕泛着魔法微光的冷青色挑染');

  // === 扩充：五官与表情 ===
  add('face_wink', 'playful wink, one eye closed, cheerful smile', '俏皮眨眼（Wink）', '单眼眨眼|抛媚眼', 'face_expr', '表情', '俏皮闭起一只眼配灿烂微笑，元气满满互动感极强。', '活泼店员、看板娘海报、胜利结算图。', '注意保持闭眼侧睫毛自然弯曲，别挤变形。', '俏皮地单眼轻眨、嘴角带着明朗笑意');
  add('face_pout', 'cute slight pout, puffed cheeks', '微微鼓腮嘟嘴', '嘟嘴|傲娇生气', 'face_expr', '表情', '脸颊微微鼓起、轻抿双唇，典型傲娇或小委屈萌态。', '傲娇客官、差分表情包、可爱学徒。', '别写成夸张大怒，微鼓腮最可爱。', '脸颊微微鼓起、带着一丝傲娇小脾气的轻嘟嘴表情');
  add('face_melancholy', 'melancholic gaze, bittersweet wistful expression', '忧郁破碎感神情', '哀伤|破碎感|惹人怜爱', 'face_expr', '表情', '眉梢轻蹙、眼神带着淡淡思念与孤寂，极有叙事感染力。', '暗黑童话、身世神秘的午夜异客、虐心支线。', '不要画成痛哭流涕，克制的微蹙眉最有美感。', '眉梢微蹙、眼波流露淡淡忧郁与破碎感的动人神情');
  add('face_teary', 'glistening teary eyes, unshed tears', '眼眶微红含泪', '泪眼婆娑|含泪欲滴', 'face_expr', '表情', '下眼睑泛红、眼眶聚起晶莹水光但未大颗滑落，极具戏剧张力。', '感动/委屈差分、高潮剧情 CG。', '保持精致微红即可，别画成哭花脸。', '眼眶微红、眸中闪烁晶莹泪光的动人神情');
  add('face_confident_laugh', 'warm hearty laugh, eyes crinkled with joy', '爽朗开怀大笑', '大笑|豪爽笑', 'face_expr', '表情', '眉眼弯成月牙、自然展露爽朗笑容，充满感染力。', '豪爽老猎人、热情厨师、丰收庆祝图。', '注意牙齿刻画自然整齐，避免画得太细密显诡异。', '眉眼弯弯、发自内心的爽朗开怀笑容');
  add('face_cold_glare', 'icy disdainful glare, looking down slightly', '高傲冷冽睨视', '冷眼|轻蔑斜视', 'face_expr', '表情', '下巴微抬、眼神自上而下冷淡扫视，强气御姐与贵族气场拉满。', '挑剔美食家、高傲血族贵客、反派 BOSS。', '搭配微仰拍视角压迫感直接翻倍。', '下巴微扬、目光清冷高傲的凌厉睨视');
  add('face_focused', 'deeply focused expression, calm concentrated eyes', '全神贯注专注神态', '认真专注|专心致志', 'face_expr', '表情', '眼神沉静锁定手中料理、账本或药剂，极具专业魅力。', '掌勺烹饪、炼金制药、核对计划单场景。', '自然垂眸看手中物体，不要盯着镜头。', '目光沉静、全神贯注投入手中的认真神态');
  add('face_mischievous_tongue', 'playful tiny tongue sticking out, cheeky grin', '调皮吐舌小恶魔笑', '吐舌|鬼马表情', 'face_expr', '表情', '嘴角轻俏微吐一点舌尖配狡黠眼神，小恶魔感十足。', '恶魔侍者、淘气小魔女、捣蛋异客。', '幅度极小才俏皮，太夸张会显得滑稽。', '嘴角俏皮微露一丝舌尖的鬼马小恶魔笑容');
  add('face_star_pupils', 'subtle four-pointed star highlight in pupils', '瞳孔星芒/十字星高光', '星星眼|十字星瞳', 'face_expr', '眼眸', '瞳孔中央点缀精致四角星或十字星微光，奇幻神性或二次元高光记忆点。', '月神相关角色、魔法少女、高稀有度立绘。', '星芒画小而精致，别糊满整个眼球。', '瞳孔深处闪烁着精致细小四角星芒高光的奇幻双眸');
  add('face_ringed_eyes', 'concentric ringed pupils, hypnotic eyes', '同心圆环瞳（轮回眼感）', '圈圈眼|催眠瞳', 'face_expr', '眼眸', '瞳孔呈一圈圈同心细环，自带诡异、非人、高阶魅魔或神秘学者气场。', '午夜高阶异族、占卜师、暗黑病娇。', '非常有辨识度但带压迫感，按人设挑选。', '瞳孔呈现神秘同心圆环纹路的非人魅惑双眸');
  add('face_glowing_eyes', 'faintly glowing luminous eyes in shadow', '暗处微发光眼眸', '发光瞳|夜视微光', 'face_expr', '眼眸', '在兜帽阴影或暗夜环境下双眸泛起幽幽荧光，神秘又危险。', '戴兜帽的午夜神秘客、地牢猎手、黑潮异兽人形。', '微光克制柔和，别像两盏车大灯。', '在阴影中泛着幽微清冷光泽的神秘双眸');
  add('face_long_lashes', 'delicate pale or dark long eyelashes', '精致纤长睫毛', '长睫毛|白睫毛', 'face_expr', '面部特征', '分明纤长的睫毛（银发配白睫毛极度惊艳！），特写质感瞬间拉满。', '白发精灵、哥特少女、高颜值半身特写。', '银发角色用白/浅银睫毛高级感无敌。', '根根分明、精致纤长的迷人睫毛');
  add('face_lip_tint', 'subtle dark berry lip tint', '微哑光浆果/酒红唇色', '暗红唇|微妆', 'face_expr', '面部特征', '克制的暗浆果色或豆沙玫瑰唇妆，成熟妩媚且显皮肤白皙。', '贵族女客、午夜老板娘、哥特礼服搭配。', '少年或幼态角色不要加浓唇妆。', '唇间点缀一抹优雅克制的哑光暗浆果色唇彩');
  add('face_eye_makeup', 'subtle crimson eyeliner at outer corners', '眼尾一抹绯红眼线/眼影', '红眼尾|国风/魅惑眼妆', 'face_expr', '面部特征', '外眼角轻轻晕染一抹绯红或暗紫眼影，东方妖冶与暗黑哥特皆绝配！', '狐妖、吸血鬼、国风美人、优雅异族。', '点在眼尾一点点最绝，别涂成熊猫眼。', '外眼角轻扫一抹妩媚克制的绯红眼影与利落眼线');
  add('face_bandaid_nose', 'small bandage across bridge of nose', '鼻梁创可贴', '创可贴|元气战损', 'face_expr', '面部特征', '鼻梁贴着一小片创可贴，活泼好动、街头元气或刚打完架的少年感。', '冲动小猎人、热血学徒、元气假小子。', '古典宫廷贵族不适用。', '鼻梁横贴着一小片充满元气战损感的创可贴');
  add('face_rune_tattoo', 'delicate glowing arcane rune mark on cheekbone', '颧骨/颈侧细小魔法符文印记', '面部符文|契约纹身', 'face_expr', '面部特征', '脸颊边缘或颈侧浮现纤细金色/冷青色魔法契约纹路，奇幻身份一目了然。', '与黑潮签契约的雇员、古老异族、炼金法师。', '花纹一定要细小克制，别盖住半张脸。', '颧骨边缘浮现一道纤细微光的古老魔法契约符文');

  window.PROMPT_CURATED_PARTS.push(items);
})();
