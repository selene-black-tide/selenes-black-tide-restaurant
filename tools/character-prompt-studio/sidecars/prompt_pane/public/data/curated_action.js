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

  // ===== 9. 人物动作与手势 (action) =====
  add('act_tray', 'holding a serving tray with one hand', '单手托举餐盘', '端盘子|上菜姿势', 'action', '餐馆互动',
    '优雅单手高托或稳托银质/木质餐盘，餐厅侍者招牌动作。', '餐馆服务员、老板娘迎客立绘。', '托盘上的菜品别写太多样，一壶茶或一道主菜最清晰。', '优雅地单手稳稳托举着复古餐盘');
  add('act_cooking', 'stirring a glowing pot with a wooden ladle', '掌勺烹煮料理', '做菜|掌勺动作', 'action', '餐馆互动',
    '手持木勺或平底锅专注烹饪，热气微升，充满奇幻烟火气。', '厨师长立绘、厨房剧情 CG。', '加一缕柔和热气雾气即可，别把脸全挡住。', '手持厨具专注烹煮奇幻料理，锅口升腾淡淡热气');
  add('act_adjust_apron', 'tying or adjusting apron strings', '整理围裙/系围裙带', '系围裙|备餐动作', 'action', '餐馆互动',
    '双手轻拉围裙系带或抚平裙摆，充满开店前的仪式感与生活气息。', '餐厅开张立绘、日常亲和角色。', '动作自然舒展，比死板垂手站桩生动十倍。', '双手自然整理腰间围裙系带，神态从容');
  add('act_holding_staff', 'holding an ornate wooden magic staff', '手持雕花魔杖/法杖', '握法杖|施法准备', 'action', '战斗奇幻',
    '单手斜握或双手稳持镶嵌宝石的奇幻法杖，法系职业核心动作。', '法师客人、占卜师、肉鸽战斗立绘。', 'AI 常把法杖画歪成两截，写“一根笔直完整的木质法杖”。', '单手优雅斜握一根笔直完整的雕花魔法长杖');
  add('act_holding_sword', 'holding a fantasy sword resting on shoulder or at side', '持剑姿态（肩扛/斜持）', '握剑|拔剑姿势', 'action', '战斗奇幻',
    '单手斜持长剑或潇洒轻扛肩头，英气干练。', '护卫骑士、采购猎人、肉鸽攻击卡面。', '双持重剑易画错手指，单手斜持或轻扛肩头最稳。', '姿态飒爽地单手斜持一柄雕花奇幻长剑');
  add('act_casting_spell', 'casting a glowing magic spell, arcane runes floating near palm', '掌心凝聚魔法阵施法', '施法|魔法起手', 'action', '战斗奇幻',
    '一手前伸、掌心浮现微光几何魔法阵与星芒粒子，戏剧感极强。', '肉鸽技能卡面、午夜异族客人、神秘魔女。', '魔法光色可呼应黑潮青光 #0cf1ff 或紫光 #93388f。', '抬手施法，掌心悬浮着散发微光的精致几何魔法阵');
  add('act_arms_crossed', 'arms crossed over chest', '双手抱胸', '抱臂|酷飒站姿', 'action', '日常姿态',
    '双臂自然交叠胸前，自带冷静、挑剔、自信或强势气场。', '冷面厨师长、高冷御姐、挑剔美食评委。', '非常稳且能巧妙藏住一部分手指减少手部崩坏！', '双臂自然交叠于胸前，气场沉稳自信');
  add('act_hand_on_hip', 'one hand on hip, confident stance', '单手叉腰', '叉腰|自信站姿', 'action', '日常姿态',
    '一手叉腰、重心微倾一侧，瞬间打破僵硬木偶感。', '活泼店员、傲娇千金、飒爽老板娘标准立绘。', '另一只手可以顺手拿菜单、提灯或轻扶帽檐。', '单手自信叉腰、重心微倾的自然站姿');
  add('act_chin_rest', 'resting chin on hand, thoughtful pose', '单手托腮思考', '托腮|倚靠沉思', 'action', '日常姿态',
    '肘部轻撑桌面、指尖轻托下巴，慵懒、俏皮或若有所思。', '吧台聊天、老板算账、午夜静思半身像。', '托腮手指贴近脸颊，注意避免手指融进下巴。', '指尖轻托下巴、神态慵懒若有所思的托腮姿势');
  add('act_curtsy', 'holding dress hem, slight curtsy bow', '轻提裙摆微行礼', '提裙|淑女礼', 'action', '优雅互动',
    '指尖轻捏两侧裙摆微微屈膝致意，古典优雅感爆棚。', '贵族大小姐、维多利亚女仆、迎宾立绘。', '全身构图展示这个动作最绝美。', '指尖轻提裙摆两侧、微微屈膝行复古淑女礼');
  add('act_adjust_glasses', 'pushing up glasses with one finger', '单指推眼镜', '推眼镜|腹黑动作', 'action', '日常姿态',
    '食指或中指轻推镜框鼻梁处，冷静精明或斯文腹黑招牌动作。', '账房先生、炼金学者、精明商人客人。', '配合单边眼镜或圆框眼镜效果拉满。', '修长手指轻推镜框，流露精明冷静的神采');
  add('act_reading_book', 'holding an open leather grimoire, reading', '手捧翻开的魔导书/菜单', '看书|翻阅菜单', 'action', '优雅互动',
    '双手轻捧翻开的古旧皮面书册或餐馆菜单，安静有书卷气。', '学者客人、炼金师、研究新菜谱的老板。', '可以指定书页泛出淡淡魔法微光增加氛围。', '双手捧着一本翻开的古旧皮面典籍专注翻阅');
  add('act_waving', 'friendly wave, welcoming gesture', '微笑挥手致意', '打招呼|招手迎客', 'action', '餐馆互动',
    '一手轻抬挥手招呼，眼神热情有活力，亲和力拉满。', '白天班迎客海报、元气学徒。', '注意五指清晰分开，避免挥手残影模糊。', '抬手热情挥手致意，充满亲和力的迎客姿态');
  add('act_leaning_wall', 'leaning casually against a wooden pillar or counter', '慵懒倚靠吧台/木柱', '靠墙|倚靠吧台', 'action', '日常姿态',
    '肩膀或腰背轻靠木质吧台或柱子，姿态松弛有电影感。', '午夜酒馆客人、老练猎人休息时。', '比直挺挺立正有故事感得多。', '姿态松弛地微倚在复古木质吧台边');
  add('act_dynamic_turn', 'mid-turn dynamic pose, flowing hair and coat', '转身飘逸动态', '回身|衣袂翻飞', 'action', '战斗奇幻',
    '身体正处在轻盈转身瞬间，长发、裙摆与披风随之划出弧线。', '卡牌卡面、动态立绘、打破死板静止感。', '注意保持面部依然清晰面向观众。', '轻盈转身瞬间，长发与衣摆随气流优雅翻飞');
  add('act_seated_elegant', 'seated gracefully in a vintage wooden chair, legs crossed', '优雅叠腿坐姿', '坐姿|贵宾落座', 'action', '优雅互动',
    '端坐或慵懒斜靠在复古雕花木椅上，双腿优雅交叠。', '餐馆贵宾客人、暗黑大小姐、午夜审视者。', '椅子款式要贴合世界观，别画出办公转椅。', '优雅叠腿落座于复古雕花木椅中');
  add('act_tipping_hat', 'lightly touching the brim of hat', '轻压/轻扶帽檐', '扶帽檐|压低帽子', 'action', '日常姿态',
    '单手优雅轻触魔女帽或礼帽帽檐，神秘又带一丝绅士/俏皮感。', '魔女、侦探、吟游诗人角色。', '别把帽子压太低遮住整个上半张脸。', '单手优雅轻扶帽檐，眼神从帽檐下透出光彩');
  add('act_finger_to_lips', 'index finger pressed gently to lips, shushing gesture', '食指轻抵唇边（嘘）', '噤声手势|神秘微笑', 'action', '优雅互动',
    '修长食指轻点下唇，带点秘密约定、神秘或魅惑的暗示感。', '午夜秘密餐馆老板娘、情报贩子、魅魔异客。', '半身或特写极度吸睛。', '修长食指轻抵唇边做出神秘的噤声手势');
  add('act_holding_cup', 'delicately holding a vintage teacup or goblet', '优雅端起茶杯/高脚杯', '端茶杯|品酒动作', 'action', '餐馆互动',
    '指尖轻捏复古瓷茶杯或暗红酒液高脚杯，从容享受美食时刻。', '贵族食客、午夜吸血鬼客人、悠闲下午茶。', '写清杯中液体颜色（如暗红果酒/琥珀红茶）。', '姿态优雅地轻端一只精致复古高脚杯');
  add('act_writing_notes', 'holding a quill pen and parchment ledger', '执羽毛笔记录账本/计划单', '写字|羽毛笔记账', 'action', '餐馆互动',
    '一手执鹅毛笔、一手扶羊皮纸账本，经营感拉满。', '餐馆掌柜、账房、记录食材清单。', '非常适合模拟经营主题立绘。', '手持复古羽毛笔在羊皮纸计划单上细致记录');

  // ===== 10. 人物打光与氛围 (lighting) =====
  add('light_upper_left', 'key light from upper left, clear shading hierarchy', '左上主光（项目标准光向）', '左上打光|标准侧光', 'lighting', '光向',
    '主光源固定来自画面左上方，右侧自然落入清晰明暗阴影，最符合像素与等距资产规范。', '黑潮餐馆角色原画与等距资产统一光向。', '全项目锁死左上来光，避免多人立绘光影打架。', '清晰柔和的主光从画面左上方倾泻而下，明暗层次分明', { svgKind: 'light_ul' });
  add('light_rim', 'crisp rim lighting, glowing edge light', '轮廓逆光（边缘高光）', '轮廓光|发丝发光', 'lighting', '光效',
    '背后射来一圈勾勒发丝与肩线的亮边，瞬间把人物从深色背景里“抠”出来。', '午夜暗黑场景、游戏立绘、深色衣服防贴背景。', '暗黑背景角色几乎必加！亮边选暖金或冷青都极绝。', '发丝与肩部边缘勾勒出一圈通透精致的背光轮廓光', { svgKind: 'light_rim' });
  add('light_rembrandt', 'rembrandt lighting, dramatic side shadow', '伦勃朗三角光', '伦勃朗光|古典侧光', 'lighting', '光向',
    '经典油画布光：暗侧脸颊留下一小块柔和光三角，立体感与深沉故事感拉满。', '厚涂油画、沧桑老猎人、暗黑贵族肖像。', '可爱清新平涂风别用，会显得太沉重。', '经典伦勃朗戏剧性侧光，面部立体感与阴影层次极强', { svgKind: 'light_rembrandt' });
  add('light_warm_cool', 'warm key light and cool cyan ambient fill', '冷暖双色对比光', '冷暖撞光|电影双色光', 'lighting', '色彩光',
    '一侧暖黄烛光、另一侧冷蓝/青紫夜光，色彩丰富高级且极具戏剧张力。', '黑潮餐馆午夜营业、壁炉旁神秘客、高端立绘。', '冷暖比例 7:3 最好看，五五开容易显花哨。', '一侧温暖金黄主光与另一侧清冷青蓝环境光交织的电影级冷暖双色光', { svgKind: 'light_dual' });
  add('light_studio_soft', 'soft even studio lighting, clean shadows', '棚拍柔和均匀光', '柔和棚拍光|设定图标准光', 'lighting', '光向',
    '干净均匀、无强烈死黑阴影的展示级布光，衣服颜色还原最准确。', '角色三视图标准像、后续要降像素压色板的原画！', '想做强氛围插画时会嫌平，但做参考锚点是唯一解。', '柔和均匀的棚拍级布光，忠实还原服装固有色与清晰结构');
  add('light_candle', 'warm flickering candlelight glow', '暖黄烛火/壁炉光', '烛光|暖炉微光', 'lighting', '氛围光',
    '来自下方或侧方的温润橘金色火光，温馨又有复古奇幻酒馆感。', '白天/黄昏餐馆、手提提灯、餐桌特写。', '注意保持阴影偏暖棕或深紫，别变脏灰。', '柔和摇曳的暖金色复古烛光映照人物面庞与衣襟');
  add('light_moonlight', 'cool silvery moonlight, night ambiance', '清冷银色月光', '月光|午夜银光', 'lighting', '氛围光',
    '如水银泻地般的淡蓝白冷光，契合塞勒涅月神与午夜营业主题。', '午夜异族客人、月夜屋顶、黑潮神秘氛围。', '配一丁点暖色眼眸或提灯点缀，画面瞬间活起来。', '清冷如水的银蓝色月光轻洒在发丝与肩头');
  add('light_tyndall', 'volumetric sunbeams, god rays, floating dust motes', '丁达尔体积光（耶稣光）', '光束|空气微尘', 'lighting', '光效',
    '斜穿窗户或森林枝叶的可见光柱，夹杂细小漂浮光尘，神圣电影感爆棚。', '新海诚风、雾葬橡林、清晨开启餐馆瞬间。', '光束别太亮把人物脸洗白了。', '斜穿画面的柔和丁达尔体积光束与细碎悬浮微尘');
  add('light_magic_glow', 'bioluminescent cyan and violet magic glow', '青紫魔法荧光', '魔法微光|冷荧光', 'lighting', '氛围光',
    '由法阵、药水瓶或异族饰品发出的神秘冷青/紫罗兰微光。', '炼金工坊、午夜地牢、施法动作卡面。', '刚好对应 Endesga 69 色板的 #0cf1ff 与 #93388f。', '周围散发着神秘优雅的冷青与紫罗兰色魔法荧光');
  add('light_chiaroscuro', 'high contrast chiaroscuro, deep moody shadows', '强明暗戏剧阴影', '高对比暗影|暗黑布光', 'lighting', '光向',
    '大面积深沉暗部包裹一束精准聚光，压迫力与神秘美感拉满。', '巴洛克风、暗黑奇幻 BOSS、病娇惊悚。', '人物暗部别完全糊死，保留一点轮廓光辨认剪影。', '极具戏剧张力的强明暗对照光影，暗部深邃而受光面通透');
  add('light_dappled', 'dappled sunlight filtering through leaves', '林间斑驳树影光', '碎斑光|树影斑驳', 'lighting', '氛围光',
    '透过树叶缝隙洒在衣服和发丝上的跳跃光斑，自然清新。', '魔法菜园、雾葬橡林外围、治愈系吉卜力风。', '脸部尽量别落大块碎黑影，显得花脸。', '透过枝叶缝隙洒落的温暖斑驳林间阳光');
  add('light_neon_dual', 'vibrant cyan and magenta neon reflections', '青红赛博霓虹反光', '霓虹双光', 'lighting', '色彩光',
    '高饱和青色与洋红霓虹映在皮肤与外套材质上，极具现代潮流感。', '赛博朋克、蒸汽波、现代都市风格。', '纯中世纪奇幻场景不要混用霓虹光。', '鲜明的青色与洋红霓虹光影映照在服饰与侧脸边缘');

  // ===== 11. 画风控制短词 (style_tag) =====
  add('sty_cel', 'cel shading, crisp hard shadows, clean anime lineart', '日系赛璐璐硬边阴影', '赛璐璐|动画上色', 'style_tag', '上色技法',
    '线条利落、阴影分界清晰硬朗的传统动画上色，最容易降像素与压色！', '角色立绘、压 69 色板前置原画、清爽二次元。', '比过度模糊的厚涂更适合转成清晰像素画。', '干净利落的日系赛璐璐动画上色，阴影边界清晰分明');
  add('sty_semi_impasto', 'semi-impasto, polished anime game CG', '商业手游伪厚涂', '伪厚涂|半厚涂', 'style_tag', '上色技法',
    '保留精致线稿同时拥有通透体积光影，当前主流二次元手游立绘质感。', '高颜值卡面、角色宣传图、精修立绘。', '过渡色阶较多，压色板时注意控制高光柔和度。', '精致通透的二次元商业手游伪厚涂立绘质感');
  add('sty_painterly', 'painterly digital oil brushstrokes, rich texture', '厚涂数字油画笔触', '厚涂|笔触感', 'style_tag', '上色技法',
    '弱化黑线、靠饱满笔触和光影塑造立体结构，史诗厚重。', '奇幻概念原画、暗黑 BOSS、欧美 RPG 氛围。', '不适合直接做 32px 小像素图标。', '富有表现力的数字油画厚涂笔触与厚重立体光影');
  add('sty_hibit_prep', 'clean silhouette, distinct color blocks, readable forms for pixel art conversion', '高密度像素前置原画控制', '像素友好|色块清晰', 'style_tag', '项目专控',
    '刻意让轮廓干净、色块分组明确、减少细碎噪点，专为“原画→降像素→压69色”铺路！', '黑潮餐馆所有角色立绘与卡面生成强烈推荐勾选。', '避开杂乱光斑和过度烟雾，降像素后边缘会极其干净。', '轮廓剪影清晰、色彩分区明确、无杂乱噪点，非常适合后续转为高密度像素艺术');
  add('sty_clean_bg', 'simple flat light gray background, no background clutter', '纯色干净浅灰底', '纯色背景|白底便于抠图', 'style_tag', '背景控制',
    '彻底清空杂乱背景，只留纯浅灰或纯白底，方便抠透明底、垫图和对比配色。', '三视图、角色立绘定稿、银发/白衣角色用浅灰底防融底！', '银发白衣别用纯白底，浅灰底对比度最舒服。', '纯净简洁的均匀浅灰色纯色背景，无任何杂乱背景物');
  add('sty_dark_moody', 'muted dark fantasy palette, moody restrained colors', '低饱和偏阴暗奇幻色调', '暗调高级灰|黑潮色调', 'style_tag', '色彩基调',
    '整体压低刺眼高饱和荧光色，偏深沉阴暗而局部留亮色点睛，呼应黑潮餐馆主基调。', '黑潮餐馆午夜班、哥特奇幻、Endesga 64 色系。', '留一处亮色（暖灯/眸色/魔法光）作视觉焦点才不闷。', '克制高级的低饱和偏阴暗奇幻色调，仅以局部微光点睛');
  add('sty_pastel_soft', 'soft pastel color palette, airy gentle tones', '柔和粉彩治愈色调', '粉彩色|低对比温柔', 'style_tag', '色彩基调',
    '加入大量柔和浅白调和的粉嫩清新配色，治愈、轻盈、童话感强。', '水彩绘本、洛可可、白天田园少女。', '暗黑地牢角色慎用。', '温柔通透的低对比柔和粉彩色调');
  add('sty_crisp_lineart', 'fine crisp lineart, varied line weight', '精致有轻重变化的线稿', '干净线稿|粗细线', 'style_tag', '线稿控制',
    '外轮廓稍粗、五官衣褶纤细的精致手绘线稿，二次元精致度核心。', '立绘、赛璐璐、漫画设定图。', '纯厚涂无框风格不要加线稿词。', '细腻流畅、富有粗细轻重变化的干净手绘线稿');
  add('sty_watercolor', 'delicate watercolor wash, subtle paper grain', '水彩晕染与纸纹肌理', '水彩感|手绘纸纹', 'style_tag', '上色技法',
    '边缘带轻柔水痕晕染与细腻画纸颗粒，文艺治愈充满手绘温度。', '绘本插画、童话角色、温柔剧情图。', '水痕太乱会影响游戏统一 UI 风格。', '柔和透明的水彩晕染质感与细腻手绘纸纹');
  add('sty_retro_grain', 'subtle vintage 90s anime film grain', '90年代复古胶片颗粒', '复古颗粒|老番质感', 'style_tag', '质感滤镜',
    '轻微胶片噪点与柔和光晕，瞬间穿越回 90 年代经典动画质感。', '昭和复古、怀旧二次元、港风/赛博复古。', '降像素前不要加胶片颗粒，否则压色会满屏杂点。', '带有轻微柔和胶片颗粒与怀旧色调的90年代复古动画质感');

  // ===== 12. 人物生成避坑负向词 (negative) =====
  add('neg_bad_hands', 'bad hands, extra fingers, fewer fingers, fused fingers, mutated hands', '防手部畸形/多指少指', '修手|防六指', 'negative', '解剖避坑',
    '抑制 AI 画手最常见的六指、断指、手指粘连或反向弯曲。', '几乎所有露出手部的人物生成都建议常驻！', '写进负向栏，不要写进正向栏。', '避免出现多余手指、手指粘连或手部结构畸形', { negative: true });
  add('neg_bad_anatomy', 'bad anatomy, distorted proportions, extra limbs, missing limbs', '防人体比例崩坏/多肢', '防畸形|防多手多脚', 'negative', '解剖避坑',
    '防止长出第三条胳膊、扭曲关节或奇怪的身体拼接。', '动态姿势、全身像、双人互动必加。', '常驻基础负向词。', '避免人体解剖结构错误、多余四肢或肢体扭曲', { negative: true });
  add('neg_text_watermark', 'text, watermark, signature, username, logo, frame border', '防乱码文字/水印/画框', '去水印|无文字', 'negative', '画面清洁',
    '阻止 AI 在角落乱签假英文名、盖水印或加莫名其妙的相框。', '所有游戏立绘、设定图、图鉴必加！', '想专门渲染招牌文字时记得去掉 text。', '画面中严禁出现任何文字、水印、签名或多余边框', { negative: true });
  add('neg_clutter_bg', 'cluttered background, busy messy background, random crowd', '防杂乱背景与路人乱入', '去杂物|防背景路人', 'negative', '画面清洁',
    '防止背景冒出无关路人、多余家具或杂乱特效干扰主体。', '单人立绘、三视图、需抠图降像素原画必加。', '画热闹酒馆大场景时不要加。', '避免杂乱无章的背景元素和无关路人入画', { negative: true });
  add('neg_cropped_head', 'cropped head, out of frame, cut off feet', '防切头切脚构图失误', '防截断|防缺头缺脚', 'negative', '构图避坑',
    '避免全身像脚底被切掉一截或头顶帽尖顶出画框。', '全身立绘、戴魔女帽或长角角色强烈推荐。', '画头像特写时不要加 cut off feet。', '避免人物头顶、帽檐或脚部被画面边缘意外裁切', { negative: true });
  add('neg_plastic_3d', '3d render, plastic shiny skin, overly glossy, uncanny cgi', '防廉价3D塑料油光感', '去塑料感|防3D油腻', 'negative', '质感避坑',
    '防止二次元画风滑向油腻反光的 3D 廉价模型或硅胶娃娃皮肤。', '坚持纯 2D 二次元/手绘/像素原画风格时必加。', '想做黏土人/手办风时记得取消这一条。', '避免油腻反光的塑料皮肤与廉价3D渲染质感', { negative: true });
  add('neg_lowres_blur', 'lowres, blurry, jpeg artifacts, muddy colors, noise', '防低清糊边与脏色噪点', '去模糊|防脏色', 'negative', '画面清洁',
    '压制边缘发糊、压缩马赛克和灰扑扑的脏色块。', '所有清晰立绘与后续需压色板资产常驻。', '做朦胧柔焦胶片风时可酌情去掉 blurry。', '避免画面模糊、低分辨率锯齿与浑浊脏乱的色彩噪点', { negative: true });
  add('neg_extra_ears', 'four ears, human ears with animal ears', '防兽耳角色长出四只耳朵', '去人耳|防四耳怪', 'negative', '异族避坑',
    '画猫耳/狐耳兽人时，防止头顶一对兽耳的同时脸侧又多出一对人类耳朵。', '勾选猫耳、狐耳等兽耳特征时强烈建议顺手勾上！', '普通人类或精灵角色不用勾。', '避免兽耳角色同时出现多余的人类耳朵', { negative: true });
  add('neg_heterochromia_acc', 'accidental heterochromia, mismatched eyes, asymmetrical pupils', '防两眼莫名变色/大小眼', '防误出异色瞳|防大小眼', 'negative', '面部避坑',
    '避免普通角色莫名其妙左右眼颜色不同或瞳孔大小不一。', '非异色瞳角色常驻（NAI入门文档也专门强调过此坑！）。', '若角色本来就是异色瞳，千万别勾这条！', '避免双眼颜色意外不一致或瞳孔大小不对称', { negative: true });
  add('neg_stiff_pose', 'stiff mannequin pose, rigid T-pose, lifeless eyes', '防僵硬木偶站姿与死板眼神', '防僵硬|防呆板', 'negative', '构图避坑',
    '避免人物像军训罚站或 3D T-pose 一样呆板无生气。', '角色立绘、卡面插画常用。', '画严格建模用三视图时可不加。', '避免僵硬呆板的木偶站姿和毫无生气的空洞眼神', { negative: true });
  add('neg_duplicate_char', 'duplicate character, clone, split screen, multiple panels', '防重复分身与莫名分镜框', '防分身|防拼图', 'negative', '构图避坑',
    '防止单人图意外画成左右拼贴多格或冒出双胞胎分身。', '单人立绘、卡面原画。', '画三视图设定集或表情表时不要勾！', '避免画面意外分割成多格或出现重复分身人物', { negative: true });
  add('neg_over_complex', 'overly busy micro-details, excessive visual noise', '防过度细碎噪点（压色友好）', '防过度繁琐|像素降维友好', 'negative', '质感避坑',
    '克制满屏密密麻麻看不清的微雕碎花，让原画降到 400px 像素立绘时依然清晰。', '黑潮餐馆高密度像素原画必选护航词。', '画超写实巴洛克超大壁画时不需要。', '避免过度细碎杂乱的微观花纹干扰整体大剪影与可读性', { negative: true });

  window.PROMPT_CURATED_PARTS.push(items);
})();
