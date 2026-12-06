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
    // ===== 女发：短发与波波头 (hair_f_short, +12) =====
    ['e4_hair_ear_bob', 'ear-length neat short bob hair', '齐耳初恋短发', '初恋头|齐耳短发', 'hair', '长度', 'hair_f_short', '长度刚好落至耳垂下方、线条柔顺清纯的经典齐耳短发。', '邻家少女、学徒店员、校园青春立绘。', '发尾略微内包比僵直下垂更显脸小。', '线条柔顺、长度刚好落至耳下的清纯齐耳短发'],
    ['e4_hair_clavicle', 'collarbone-length layered lob hair', '锁骨发/及锁骨中短发', '锁骨中短发|辛德瑞拉发', 'hair', '长度', 'hair_f_short', '长度卡在锁骨窝附近、带柔和层次感的中短发，既利落又显颈线。', '知性老板娘、温柔御姐、复古女客。', '搭方领或V领上衣能把锁骨线条衬得极美。', '长度及锁骨、发尾带有轻盈层次的优雅锁骨发'],
    ['e4_hair_inward_bob', 'inward-curled C-curl bob hair', '内扣梨花波波头', 'C字内扣|梨花头', 'hair', '长度', 'hair_f_short', '发尾向内弯出柔和C字弧度，完美包住下颌线，乖巧又显精致。', '甜美少女、学院风、温柔侍者。', '别画成生硬铁盔，要保留发丝轻盈呼吸感。', '发尾呈柔和C字内扣包裹下颌的乖巧波波头'],
    ['e4_hair_elf_crop', 'feathered ear-tucked pixie crop', '精灵削耳碎短发', '露耳碎短发|俏皮削发', 'hair', '长度', 'hair_f_short', '鬓角剪得轻薄贴耳、能完整露出一对精致耳廓或精灵尖耳的灵动短发。', '精灵少女、机灵学徒、敏捷女游侠。', '露耳造型最适合搭配耳骨夹或长耳坠。', '鬓角轻盈削薄、自然露出精致双耳的灵动精灵碎短发'],
    ['e4_hair_blunt_neck', 'blunt straight neck-length bob', '齐颈一刀切短发', '一刀切短发|齐平短发', 'hair', '长度', 'hair_f_short', '发尾像刀切般利落齐平在颈部，冷冽酷飒、辨识度极高。', '冷面刺客、高冷御姐、先锋潮流少女。', '搭深黑或银白发色气场直接拉满。', '发尾利落齐平至颈部的酷飒一刀切直短发'],
    ['e4_hair_finger_wave_short', 'vintage 1920s finger-wave short hair', '复古手推波短发', '盖茨比短发|手推波浪', 'hair', '长度', 'hair_f_short', '紧贴头皮呈优雅S形起伏的20年代复古名伶短波浪发。', '爵士歌姬、午夜贵族贵妇、民国复古风。', '配羽毛发饰或珍珠长耳坠年代感无敌。', '紧贴脸颊呈优雅S形波纹的古典名伶手推波短发'],
    ['e4_hair_mullet_fem', 'edgy soft feminine mullet haircut', '甜酷鲻鱼头', '女款鲻鱼头|前短后长碎发', 'hair', '长度', 'hair_f_short', '前额与耳侧短碎轻盈、后颈留出修长碎发尾，又酷又带少年感。', '朋克乐手、叛逆女猎人、酷飒调酒师。', '后颈发尾不宜过厚，留出轻盈碎丝感更帅。', '前短后长、后颈垂落修长碎发的甜酷风格鲻鱼头'],
    ['e4_hair_feather_short', 'airy feathered wispy short hair', '俏皮羽毛碎短发', '羽毛剪短发|空气短发', 'hair', '长度', 'hair_f_short', '发梢削成羽毛般纤细轻盈的尖端，随风微动很有灵气。', '风系法师、森系少女、元气店员。', '头顶保持适度蓬松避免贴头皮。', '发梢如羽毛般轻盈细碎、富有空气感的俏皮短发'],
    ['e4_hair_sassoon', 'sleek geometric angled bob', '日系学生沙宣短发', '前长后短波波|沙宣头', 'hair', '长度', 'hair_f_short', '后脑圆润饱满、两侧向前微斜拉长的几何感顺滑短发。', '精英女学者、冷静态女管家、学院优等生。', '侧面剪影极度干练，适合四分之三侧脸。', '后脑饱满圆润、两侧前倾修饰脸型的精致顺滑沙宣短发'],
    ['e4_hair_flipped_mushroom', 'playful flipped-end mushroom bob', '发尾微翘蘑菇头', '外翻蘑菇头|翘尾短发', 'hair', '长度', 'hair_f_short', '圆润可爱的蘑菇头轮廓搭配俏皮向外翘起的发尾，憨萌元气。', '可爱见习学徒、童话萌系少女、Q版角色。', '配合圆杏眼和雀斑杀伤力翻倍。', '轮廓圆润饱满、发尾俏皮微翘的可爱蘑菇短发'],
    ['e4_hair_chin_straight', 'silky straight hair just below ears', '耳下短直发', '齐嘴短直发', 'hair', '长度', 'hair_f_short', '垂坠服帖在耳下至嘴角之间的清爽直短发，干净利落。', '清冷文学少女、水手服角色、极简日系画风。', '可配一侧别在耳后的动作增加优雅感。', '顺滑服帖、垂至耳下的清爽极简短直发'],
    ['e4_hair_wet_messy_short', 'damp tousled atmospheric short hair', '微湿凌乱氛围短发', '湿发短发|雨夜碎短发', 'hair', '长度', 'hair_f_short', '带着雨露或微湿束状纹理、几缕发丝轻贴脸颊的电影感凌乱短发。', '雨夜赴约、战斗刚结束、破碎感美学立绘。', '注意保持脸部清晰，别让湿发糊住眼睛。', '带着微湿发束纹理、几缕碎发轻贴脸颊的氛围感凌乱短发'],

    // ===== 女发：中长发与飘逸长发 (hair_f_long, +12) =====
    ['e4_hair_feathered_long', 'long layered feathered hair with wispy ends', '层次羽毛剪长发', '羽毛层次长发|高层次长发', 'hair', '长度', 'hair_f_long', '从锁骨一路向发尾逐层削薄的轻盈长发，飘逸不厚重。', '现代奇幻少女、剑士、仙气角色。', '层次过渡自然，能很好修饰肩颈线条。', '层次分明、发梢如羽毛般轻盈飘逸的长发'],
    ['e4_hair_floor_cascade', 'extra-long cascading hair flowing past ankles', '超长及地瀑布发', '瀑布长发|超长拖地发', 'hair', '长度', 'hair_f_long', '如银色或墨色瀑布般倾泻至脚踝甚至拖地的神圣超长发。', '女神、古老精灵女王、高阶暗夜魔女。', '全身像最震撼，半身像难以体现超长优势。', '如丝绸瀑布般倾泻及踝的华丽超长飘逸秀发'],
    ['e4_hair_straight_inward', 'silky long straight hair with subtle inward tips', '柔顺丝绸直发微内扣', '直发内扣|温柔长直', 'hair', '长度', 'hair_f_long', '主体垂直顺滑如绸缎、仅最底端微微向内收拢的温柔长发。', '大家闺秀、治愈系女主、温柔大姐姐。', '光泽带呈柔和天使环光晕最显发质好。', '主体如丝绸般垂直顺滑、发尾微微内扣的温柔长发'],
    ['e4_hair_one_shoulder', 'long flowing hair swept gracefully over one shoulder', '半遮肩浪漫披发', '单肩披发|侧披长发', 'hair', '长度', 'hair_f_long', '全部长发柔顺地拢至一侧肩头垂落胸前，另一侧完整露出锁骨与耳饰。', '贵族晚宴、老板娘半身像、古典优雅角色。', '非常适合展示单侧长耳坠或颈侧印记。', '柔顺长发优雅地全部拢于一侧肩头垂落的浪漫侧披发'],
    ['e4_hair_damp_long', 'lightly damp long hair clinging softly to cheeks', '湿润微贴颊长发', '湿发长发|海风长发', 'hair', '长度', 'hair_f_long', '带着水汽或海风湿润感的垂坠长发，发缕分明、氛围拉满。', '深海塞壬、雨夜黑潮食客、凄美CG。', '适合搭配冷色调月光或水珠高光。', '带着微湿水汽、几缕顺滑发丝轻贴脸颊的氛围感长发'],
    ['e4_hair_airy_voluminous', 'airy voluminous long hair with soft movement', '自然空气感丰盈长发', '蓬松空气长发|大发量披发', 'hair', '长度', 'hair_f_long', '发量丰盈但不死板，发丝间透出柔和光感与蓬松空气感。', '大多数二次元/韩系美少女立绘百搭款。', '发尾留出几根灵动飞丝会显得更鲜活。', '发量丰盈、自带轻盈空气感与柔和动感的披肩长发'],
    ['e4_hair_floating_magic', 'weightless floating long hair drifting in mid-air', '失重飘浮魔法长发', '悬浮长发|魔力飘发', 'hair', '长度', 'hair_f_long', '受魔力场或水下浮力影响、如海藻般向四周优雅舒展飘浮的长发。', '施法高光时刻、星灵/水妖异族、神明降临。', '注意把飘散方向顺着构图引导线排布。', '如在魔力场中失重般向四周优雅飘浮舒展的梦幻长发'],
    ['e4_hair_sidelocks_long', 'long flowing hair with prominent cheek-framing sidelocks', '双侧留长鬓披发', '长鬓披发|双鬓垂发', 'hair', '长度', 'hair_f_long', '后发自然披散，脸颊两侧特意留出两缕垂至胸前的柔顺长鬓发。', '古典东方仙子、日系大小姐、优雅精灵。', '双鬓长度左右对称最显端庄。', '脸颊两侧垂落两缕柔顺修长鬓发的优雅披肩长发'],
    ['e4_hair_classical_part', 'classical center-parted sleek long hair', '古典中分垂顺长发', '中分长直|古典披发', 'hair', '长度', 'hair_f_long', '清晰中分、不留繁杂刘海，顺着双颊如垂帘般自然滑落的古典长发。', '中世纪贵族女士、精灵祭司、冷艳御姐。', '配细银额环或眉心花钿绝美。', '清晰中分、沿脸侧优雅垂落的古典顺滑长发'],
    ['e4_hair_high_crown', 'high-crown voluminous glossy long hair', '高颅顶蓬松长发', '高颅顶长发|头包脸长发', 'hair', '长度', 'hair_f_long', '头顶发根饱满蓬松形成「头包脸」视觉效果，极显脸小精致。', '高颜值女主、贵族千金、商业手游立绘。', '切忌把头顶画得过尖像戴头盔。', '头顶发根饱满蓬松、极具头包脸美感的丰盈长发'],
    ['e4_hair_soft_wave_ends', 'long hair straight at top with soft romantic waves at ends', '发尾大微卷浪漫长发', '上直下卷|温柔长卷尾', 'hair', '长度', 'hair_f_long', '上半段柔顺垂坠、从胸口以下化作柔和优雅大微卷的耐看长发。', '温柔大姐姐、花艺师、恋爱向立绘。', '既不显老气又比纯直发多了几分浪漫。', '上段垂顺服帖、发尾化作柔和浪漫微卷的优雅长发'],
    ['e4_hair_waist_center', 'sleek waist-length straight hair parted in middle', '柔顺齐腰中分长直发', '中分齐腰直发', 'hair', '长度', 'hair_f_long', '标准齐腰长度、中分露出饱满额头与清晰眉眼的大气直长发。', '清冷女神、黑长直看板娘、东方奇幻女主。', '用逆光勾出轮廓金边发丝效果极佳。', '中分露出清丽眉眼、垂落至腰际的柔顺长直发'],

    // ===== 女发：马尾与双马尾 (hair_f_ponytail, +12) =====
    ['e4_hair_low_twintails', 'soft low twintails resting over shoulders', '低双马尾', '垂肩双马尾|温柔双马尾', 'hair', '扎法', 'hair_f_ponytail', '扎在耳下低位、自然垂落胸前双肩的温柔双马尾，软萌不张扬。', '文静少女、药草学徒、田园治愈角色。', '比高双马尾更含蓄显温柔，适合搭宽檐帽。', '扎于耳下低位、柔和垂落双肩的温柔低双马尾'],
    ['e4_hair_wavy_twintails', 'voluminous wavy romantic twintails', '微卷浪漫双马尾', '大卷双马尾|波浪双马尾', 'hair', '扎法', 'hair_f_ponytail', '蓬松带大波浪卷度的华丽双马尾，甜美度与大小姐气场双拉满。', '哥特洛丽塔少女、傲娇千金、偶像风。', '配一对丝绒蝴蝶结发绳经典永不过时。', '蓬松华丽、带着浪漫大波浪卷度的甜美双马尾'],
    ['e4_hair_messy_high_pony', 'effortless messy high ponytail with loose strands', '凌乱慵懒高马尾', '随性高马尾|碎发高马尾', 'hair', '扎法', 'hair_f_ponytail', '随手高高束起、耳侧与后颈垂落几缕自然碎发的松弛感高马尾。', '忙碌后厨主厨、炼金术士、居家日常少女。', '几缕碎发贴在颈侧立刻充满活人感。', '随性高束、耳际与后颈散落几缕慵懒碎发的蓬松高马尾'],
    ['e4_hair_ribbon_pony', 'high ponytail tied with a large trailing satin ribbon', '丝带蝴蝶结高马尾', '大蝴蝶结马尾|丝带高马尾', 'hair', '扎法', 'hair_f_ponytail', '用宽缎带在高马尾根部系出饱满大蝴蝶结并垂落长飘带，明媚耀眼。', '元气女侍者、学院少女、节日限定皮肤。', '飘带颜色呼应鞋袜或围裙更协调。', '以宽缎带系出饱满大蝴蝶结并垂落长飘带的明媚高马尾'],
    ['e4_hair_battle_pony', 'ultra-long dynamic high battle ponytail', '战马尾（高位超长马尾）', '高位长马尾|女侠马尾', 'hair', '扎法', 'hair_f_ponytail', '扎在头顶最高处、马尾长及腰胯且迎风猎猎飞扬的英气战马尾。', '女骑士、森林猎手、东方女侠、战斗卡面。', '侧面和动态转身视角最具视觉张力。', '高束于头顶、迎风猎猎飘扬的英气超长战马尾'],
    ['e4_hair_side_low_pony', 'gentle low side ponytail draped over one shoulder', '侧低温柔马尾', '单肩低马尾|贤惠侧马尾', 'hair', '扎法', 'hair_f_ponytail', '在颈侧低低束起并顺着单肩垂于胸前的温婉马尾，充满包容与温柔。', '温柔人妻/大姐姐、老板娘日常、治愈系牧师。', '发尾微卷比僵直垂落更有女人味。', '于一侧颈际低束、柔顺垂于胸前的温婉侧低马尾'],
    ['e4_hair_bubble_pony', 'playful segmented bubble ponytail with tiny ribbons', '泡泡灯笼串马尾', '灯笼马尾|糖葫芦马尾', 'hair', '扎法', 'hair_f_ponytail', '用多根细丝带每隔一段扎出圆滚滚泡泡状的俏皮编发马尾。', '活泼精灵少女、奇幻甜点师、异域小公主。', '泡泡每节拉蓬松一点才可爱，别扎成细香肠。', '以细丝带分段束出圆润泡泡造型的俏皮灯笼马尾'],
    ['e4_hair_odango_twintails', 'double high buns with long trailing twintails', '高双丸子配长双马尾', '双丸子双马尾|团子长尾', 'hair', '扎法', 'hair_f_ponytail', '头顶两侧各盘一个小丸子发髻、下方再垂落两条长长双马尾。', '新中式少女、奇幻魔法少女、活泼异族。', '发髻配小铃铛或珍珠发网瞬间精致度翻倍。', '头顶两侧盘出俏皮双丸子并垂落两条长发尾的灵动双马尾'],
    ['e4_hair_half_twintails', 'half-up twin pigtails over flowing loose hair', '半扎假双马尾', '双半扎发|双公主扎', 'hair', '扎法', 'hair_f_ponytail', '只取头顶两侧各一小束扎起双马尾，其余长发仍披散在肩背。', '甜美大小姐、猫耳感造型、二次元人气发式。', '既有双马尾的俏皮又不失披肩长发的温柔。', '头顶两侧半扎出俏皮双发束、其余长发自然披散的半双马尾'],
    ['e4_hair_wrapped_pony', 'sleek ponytail wrapped neatly with a strand of hair', '发束缠绕修饰马尾', '无皮筋马尾|隐藏发圈马尾', 'hair', '扎法', 'hair_f_ponytail', '用一缕自己的头发整齐缠绕遮住发圈，干净利落又显高级精致。', '干练女执事、精英猎手、现代都市奇幻。', '适合特写与侧面视角展示细节。', '以自身发束精致缠绕遮住发根的干练顺滑马尾'],
    ['e4_hair_loose_low_pony', 'relaxed loose low ponytail tied with ribbon', '松散慵懒低马尾', '文艺低马尾|松垮马尾', 'hair', '扎法', 'hair_f_ponytail', '后脑头发松松拢在脖颈处轻系丝带，带着微松空气感与书卷气。', '魔导学者、文艺诗人、午后休息的老板娘。', '耳侧拉出几缕碎发更显温柔松弛。', '在颈后松松拢起并轻系丝带的文艺慵懒低马尾'],
    ['e4_hair_layered_pony', 'textured layered ponytail with subtle highlights', '层次感挑染马尾', '碎层马尾|挑染高马尾', 'hair', '扎法', 'hair_f_ponytail', '马尾发束自带明显层次错落与几缕浅色挑染，动感与时髦度拉满。', '潮流奇幻猎人、摇滚少女、赛博/现代混搭。', '挑染缕数克制在2~3缕最耐看。', '发尾层次错落、夹杂几缕微光挑染的动感高马尾'],

    // ===== 女发：麻花辫与优雅盘发 (hair_f_braid_bun, +12) =====
    ['e4_hair_dutch_braid', 'intricate raised Dutch boxer braids', '法式反股蝎子辫', '拳击辫|立体反股辫', 'hair', '扎法', 'hair_f_braid_bun', '紧贴头皮向外凸起立体的粗编蝎子辫，干练飒爽又极具编织美感。', '女猎人、冒险者、飒爽冒险家。', '双侧编发最适合运动或战斗姿态。', '紧贴头皮立体凸起、干练精致的双侧法式反股蝎子辫'],
    ['e4_hair_french_twist', 'classic sleek French twist updo', '法式优雅低香蕉髻', '法式盘发|香蕉髻', 'hair', '扎法', 'hair_f_braid_bun', '将长发向内卷拢垂直收于脑后的经典法式高雅盘发，端庄克制。', '高级餐馆领班、贵族夫人、维多利亚名媛。', '插一枚雕花银发梳或珍珠发簪绝配。', '将长发向内优雅卷拢于脑后的经典法式香蕉盘发'],
    ['e4_hair_victorian_updo', 'ornate Victorian high Gibson-girl updo with curls', '维多利亚复古高盘发', '吉布森高盘发|古典盘发', 'hair', '扎法', 'hair_f_braid_bun', '头顶蓬松盘起并保留耳侧几缕细卷垂丝的19世纪复古贵妇盘发。', '维多利亚贵族、古董人偶、黑潮餐馆VIP贵宾。', '搭配高领蕾丝或珍珠颈环古典味十足。', '蓬松高盘于头顶、耳侧垂落几缕复古卷丝的维多利亚古典盘发'],
    ['e4_hair_wangxian_bun', 'classical Chinese double-loop Wangxian updo', '中式古风双环望仙髻', '望仙髻|双环古风发髻', 'hair', '扎法', 'hair_f_braid_bun', '头顶盘出对称灵动的双环镂空发髻，余发披肩，仙气飘飘。', '东方奇幻少女、汉服襦裙、修仙/古风角色。', '配步摇发簪或飘带发饰最出彩。', '头顶盘出轻盈对称双环发髻、余发垂肩的中式古典望仙髻'],
    ['e4_hair_tang_updo', 'elaborate Tang-style high bun with floral hairpins', '唐风高髻插步摇', '唐风高髻|华贵古风盘发', 'hair', '扎法', 'hair_f_braid_bun', '高耸丰满的盛唐古典发髻，点缀金步摇与花钗，雍容华贵。', '东方贵妃/豪商贵女、国潮敦煌华丽立绘。', '适合搭配齐胸襦裙与宽大披帛。', '高耸丰满、插满精致金步摇与花钗的华贵盛唐古典高髻'],
    ['e4_hair_messy_bun_strands', 'fluffy high messy bun with face-framing tendrils', '蓬松丸子头配垂坠碎发', '花苞丸子头|碎发高丸子', 'hair', '扎法', 'hair_f_braid_bun', '高高盘起的蓬松大花苞丸子头，脸侧和脖颈自然垂落几缕微卷碎发。', '元气烘焙师、居家温柔少女、日系日常立绘。', '丸子头别画太小太紧，蓬松感是灵魂。', '高盘于头顶的蓬松花苞丸子头，脸侧自然垂落柔和微卷碎发'],
    ['e4_hair_four_strand', 'delicate four-strand waterfall woven braid', '四股精致麻花辫', '四股辫|瀑布编发', 'hair', '扎法', 'hair_f_braid_bun', '比普通三股辫更宽扁繁复如蕾丝织带般的精致四股编发。', '森系精灵、童话公主、古典细节控角色。', '浅金或银白发色最能看清编织纹理。', '纹理繁复精致如丝带织就的四股复古长麻花辫'],
    ['e4_hair_halo_twin_braid', 'twin braids wrapped around head like a crown', '双侧麻花绕头盘发', '双辫绕头|阿尔卑斯盘发', 'hair', '扎法', 'hair_f_braid_bun', '两条麻花辫从耳后交叉绕过头顶固定，复古田园又极显端庄。', '欧式乡村围裙裙、魔法菜园少女、复古童话。', '适合在辫间插几朵小干花点缀。', '双侧麻花辫优雅环绕头顶固定而成的复古田园盘发'],
    ['e4_hair_half_princess_braid', 'half-up princess hairstyle with twin side braids meeting at back', '半扎公主麻花辫', '双侧编发半扎|精灵公主发', 'hair', '扎法', 'hair_f_braid_bun', '从太阳穴两侧各编一缕细麻花向后汇合系结，下方长发如瀑披散。', '精灵贵族、古典奇幻女主、温柔治愈系。', '汇合处加一枚小银扣或丝带蝴蝶结极美。', '两侧细麻花辫向后优雅汇合束起、余发垂披的精灵公主半扎发'],
    ['e4_hair_apple_sprout', 'cute tiny top-knot apple sprout bun on crown', '头顶冲天小揪揪（苹果头）', '苹果头|冲天小揪揪', 'hair', '扎法', 'hair_f_braid_bun', '只把头顶正中一小撮头发扎起一个小揪揪，其余披散，俏皮减龄。', '古灵精怪小学徒、Q版吉祥物、萌系少女。', '搭圆润脸颊和俏皮眨眼最可爱。', '头顶正中束起一撮俏皮小揪揪、其余披散的可爱苹果头'],
    ['e4_hair_loose_side_braid', 'soft loose side braid draped over collarbone', '松散垂耳侧麻花辫', '蓬松侧辫|田园侧麻花', 'hair', '扎法', 'hair_f_braid_bun', '故意拉松编结、带着蓬松柔美纹理垂在一侧锁骨前的粗麻花辫。', '森系草药师、温柔老板娘、秋日文艺少女。', '拉松一点比紧绷绷的麻花更显温柔优雅。', '编结自然拉松、蓬松柔美地垂于单侧胸前的复古侧麻花辫'],
    ['e4_hair_micro_beaded_braids', 'exotic fine micro-braids woven with colored cords and beads', '细密民族风彩绳小辫', '彩绳编发|异域小辫', 'hair', '扎法', 'hair_f_braid_bun', '发间穿插多条缠绕彩线与小银珠的细密小辫，异域冒险感拉满。', '异域香料行商、占卜师、沙漠/部落旅人。', '彩绳颜色与服饰主色呼应避免杂乱。', '发间点缀多条缠绕彩绳与小银珠的异域风情细密小辫'],

    // ===== 女发：大波浪、螺旋卷与羊毛卷 (hair_f_curls, +12) =====
    ['e4_hair_wool_curls', 'fluffy vintage French wool-curl long hair', '复古法式羊毛卷', '羊毛卷|泡面卷长发', 'hair', '发质', 'hair_f_curls', '从发根开始绵密蓬松的小波浪卷，复古慵懒又自带油画洋娃娃感。', '法式文艺少女、魔法学徒、油画质感立绘。', '适合搭配贝雷帽或细发箍压住头顶轮廓。', '从发根一路绵密蓬松的复古法式慵懒羊毛卷长发'],
    ['e4_hair_water_wave', 'gentle uniform water-wave crimped long hair', '温柔水波纹蛋卷头', '蛋卷头|水波纹卷发', 'hair', '发质', 'hair_f_curls', '如平静水面涟漪般整齐柔和的横向波浪纹理，甜美又显发量多。', '韩系/日系甜美少女、童话治愈角色。', '浅棕、奶茶或浅金色最能凸显水波纹层次。', '如水面涟漪般温柔整齐的蓬松水波纹蛋卷长发'],
    ['e4_hair_diva_waves', 'glamorous sculpted vintage Hollywood waves', '复古手推波纹名伶卷', '好莱坞大波浪|名伶卷', 'hair', '发质', 'hair_f_curls', '光泽感极强、呈完美大S型整齐起伏的古典歌剧名伶偏分长卷发。', '午夜歌姬、吸血鬼贵妇、复古晚礼服角色。', '配红唇和单肩礼服风情万种。', '光泽丰盈、呈整齐大S弧度的复古好莱坞名伶偏分长卷发'],
    ['e4_hair_cloud_curls', 'soft airy cloud-like voluminous loose curls', '蓬松云朵大卷', '云朵烫|空气大卷', 'hair', '发质', 'hair_f_curls', '卷度松弛宽大、像柔软云朵般轻盈蓬松的温柔长卷发。', '治愈系大姐姐、梦幻水彩风、精灵少女。', '逆光时边缘发丝会泛起梦幻柔光。', '卷度宽大松弛、如柔软云朵般轻盈蓬松的空气感大卷发'],
    ['e4_hair_mermaid_waves', 'long flowing hair with outward-flared mermaid waves', '发尾外翻人鱼卷', '人鱼卷|外翻大波浪', 'hair', '发质', 'hair_f_curls', '两侧发缕优雅向外翻卷舒展的浪漫大波浪，充满海洋神话仙气。', '深海人鱼、贵族千金、法式优雅御姐。', '外翻弧度能极好地拉长脸部优雅线条。', '两侧发缕呈优雅外翻弧度的浪漫梦幻人鱼大波浪长发'],
    ['e4_hair_tight_ringlets', 'dense bouncy spiral corkscrew ringlets', '弹簧细密小卷发', '弹簧卷|细密螺旋卷', 'hair', '发质', 'hair_f_curls', '富有弹性的细密弹簧状小卷发，极具异域风情与鲜活生命力。', '活力异域少女、古典精灵、个性原创角色。', '画细卷时注意保留整体大外轮廓，别画成乱麻。', '富有弹性与复古油画质感的细密弹簧小卷发'],
    ['e4_hair_hippie_curls', 'half-wavy relaxed bohemian loose curls', '半卷半直慵懒木马卷', '木马卷|微乱自然卷', 'hair', '发质', 'hair_f_curls', '自然随性、卷度深浅不一的立体纵向微卷，毫无刻意做作感。', '流浪吟游诗人、森系草药师、文艺女侦探。', '非常百搭，日常与奇幻穿搭都合适。', '卷度自然随性、富有立体层次感的慵懒木马卷长发'],
    ['e4_hair_lion_mane', 'wild ultra-voluminous untamed curly mane', '蓬松夸张狮子卷', '炸毛大卷|野性蓬松卷', 'hair', '发质', 'hair_f_curls', '发量极其夸张蓬松、野性张扬的超大卷发，视觉冲击力十足。', '野性猎人、火系魔女、个性爆棚的奇幻角色。', '适合强剪影设计，一眼就能记住角色。', '发量极其丰盈张扬、野性蓬松的狂放狮子大卷发'],
    ['e4_hair_princess_crimped', 'delicate soft crimped fairy-tale princess curls', '微卷公主泡面卷', '童话细波浪|拉斐尔前派卷', 'hair', '发质', 'hair_f_curls', '如古典拉斐尔前派油画女神般细腻绵长的微波形长卷发。', '古典油画风、森林花妖、中世纪公主。', '配干花花环与高腰帝国裙宛如名画。', '宛如古典名画女神般细腻绵长的童话波纹长卷发'],
    ['e4_hair_twin_drills', 'symmetrical twin drill spiral twintails', '螺旋双马尾纵卷', '双钻头卷|双马尾螺旋卷', 'hair', '扎法', 'hair_f_curls', '左右对称的两束饱满大螺旋钻头卷双马尾，二次元傲娇大小姐招牌！', '傲娇千金、哥特洛丽塔、恶役大小姐。', '结构对称立体，辨识度直接封顶。', '左右对称、立体饱满的华丽双马尾大螺旋钻头卷'],
    ['e4_hair_hk_retro_waves', 'side-parted voluminous retro wavy dark hair', '大波浪偏分港风卷', '港风大波浪|复古偏分卷', 'hair', '发质', 'hair_f_curls', '大偏分高颅顶配蓬松乌黑大波浪，明艳大气、复古电影氛围十足。', '90年代胶片风、明艳御姐、复古侦探女角。', '配暖色胶片光和珍珠耳环韵味十足。', '大偏分高颅顶、乌黑蓬松明艳的复古港风大波浪长卷发'],
    ['e4_hair_sea_breeze_waves', 'wind-tousled natural beach waves', '自然海风凌乱微卷', '海风微卷|自然波浪', 'hair', '发质', 'hair_f_curls', '像刚被海风吹拂过的柔和自然微卷，清爽随性不厚重。', '航海女船长、海滨旅人、阳光开朗角色。', '几缕发丝随风扬起动态感极佳。', '宛如被海风轻拂过的清爽自然微卷长发'],

    // ===== 男发与中性酷飒：短发与中短 (hair_m_short, +12) =====
    ['e4_hair_m_comma', 'stylish male short hair with comma-shaped bangs', '逗号刘海清冷男短发', '逗号刘海男发|韩系男短发', 'hair', '发质', 'hair_m_short', '额前刘海向内弯出一道利落逗号弧度，露出部分眉眼，帅气清冷。', '高颜值男侍者、贵族少爷、现代/奇幻美男。', '发丝纹理顺滑有光泽最显贵气。', '额前弯出利落逗号弧度、帅气清冷的精致男性短发'],
    ['e4_hair_m_sidepart_pomade', 'classic vintage 70-30 side-parted gentleman hair', '复古绅士三七偏分油头', '复古偏分男发|绅士油头', 'hair', '发质', 'hair_m_short', '梳得一丝不苟、带自然光泽的三七侧分复古男士发型，沉稳雅致。', '高级执事、民国/维多利亚绅士、挑剔美食评委。', '别画成油腻反光砖头，保留自然发丝线条。', '梳理整齐、三七侧分的复古英伦绅士质感短发'],
    ['e4_hair_m_textured_crop', 'soft layered textured fringe male short hair', '日系微分碎盖男短发', '微分碎盖|少年碎发', 'hair', '发质', 'hair_m_short', '头顶蓬松有层次、额前刘海微微分开透出眉眼的清爽少年短发。', '阳光男学徒、青春少年、亲切邻家男主。', '极度百搭且绝不显呆板。', '层次蓬松、额前微露眉眼的清爽日系少年碎盖短发'],
    ['e4_hair_m_bedhead', 'wild tousled bedhead spiky boyish hair', '醒来炸毛凌乱少年发', '炸毛少年发|乱翘短发', 'hair', '发质', 'hair_m_short', '发梢向四面八方俏皮乱翘的蓬松炸毛短发，野性元气又带点天然呆。', '通宵炼金少年、热血小猎人、狼耳/猫耳正太。', '乱中有序，别把刘海全糊在眼睛上。', '发梢俏皮乱翘、充满蓬松活力与少年感的凌乱炸毛短发'],
    ['e4_hair_m_buzzcut', 'clean rugged buzz cut short male hair', '硬朗利落圆寸短发', '圆寸|寸头硬汉', 'hair', '发质', 'hair_m_short', '极短贴头皮的硬朗圆寸，将硬汉眉骨、下颌线与伤疤毫无保留地展现。', '历战佣兵、资深铁匠、硬汉厨师长/保镖。', '五官立体度要够硬朗，才撑得起寸头。', '干练利落、凸显硬朗五官与阳刚气场的极短圆寸发型'],
    ['e4_hair_m_center_wavy', 'artistic center-parted soft wavy male hair', '复古中分微卷文艺男发', '中分微卷男发|文艺青年发', 'hair', '发质', 'hair_m_short', '中分微微垂落至眼侧的柔软微卷中短发，忧郁温柔又充满艺术气质。', '流浪诗人、魔导学者、温柔咖啡师/画家。', '配圆框眼镜文艺书卷气直接拉满。', '中分微卷、带着温柔忧郁文艺气息的复古男性中短发'],
    ['e4_hair_m_topknot_short', 'short rugged male hair with a tiny topknot', '猎人/武士顶部小揪揪短发', '男式小揪揪|短发半扎', 'hair', '发质', 'hair_m_short', '两侧剃短利落、仅将头顶稍长发丝束成一个帅气小揪揪的实用发型。', '森林怪物猎人、东方浪人、潇洒酒保。', '后脑与耳侧清爽干练，打斗做菜都不挡眼。', '两侧利落、头顶束起一撮潇洒小揪揪的干练猎人短发'],
    ['e4_hair_m_emo_sweep', 'sharp asymmetrical swept bangs covering one eye on male', '斜庞克遮眼冷峻男短发', '斜长刘海男发|遮眼酷哥', 'hair', '发质', 'hair_m_short', '一侧斜长锐利刘海半遮单眼的冷峻男短发，神秘危险又带暗黑帅气。', '暗影刺客、高冷吸血鬼少年、病娇反派。', '露出的另一只眼睛要画得格外犀利有神。', '一侧斜长碎刘海半遮单眼的冷峻神秘男性短发'],
    ['e4_hair_m_greek_curls', 'sculpted short curly male hair like classical statue', '希腊雕塑感前额微卷短发', '古典短卷发|天使卷男发', 'hair', '发质', 'hair_m_short', '如古典大理石雕像般立体蓬松的短卷发，俊美圣洁又带贵族浪漫。', '贵族小少爷、圣职美少年、吟游诗人。', '浅金、银白或栗棕色最出古典雕塑感。', '如古典雕像般立体浪漫、发卷蓬松的贵族男性短卷发'],
    ['e4_hair_m_streaked_wolf', 'edgy layered wolf cut with contrast highlights on male', '挑染狼尾酷哥男发', '挑染狼尾男发', 'hair', '发质', 'hair_m_short', '后颈飘逸狼尾搭配几缕亮眼挑染，桀骜不羁、视觉辨识度极高。', '不良帅哥、赏金猎人、潮流摇滚乐手。', '挑染选银白、酒红或浅蓝最抓眼。', '层次凌厉、点缀几缕冷色挑染的不羁男性狼尾发型'],
    ['e4_hair_m_fade_cut', 'sharp skin-fade undercut with styled textured top', '硬朗利落渐变侧剃短发', '渐变侧剃|美式油头短发', 'hair', '发质', 'hair_m_short', '两侧由下往上渐变剃薄、头顶留出立挺抓感的现代硬朗精英短发。', '精英保镖、酷帅调酒师、现代奇幻军官。', '轮廓极其利落，凸显锋利下颌线。', '两侧渐变剃薄、头顶立挺有型的硬朗精英男性短发'],
    ['e4_hair_m_wet_slick', 'damp hair casually raked back with loose forehead strands', '微湿向后抓乱慵懒男发', '微湿背头|抓乱男发', 'hair', '发质', 'hair_m_short', '微湿头发随手向后抓起、额前掉下两三缕凌乱发丝，野性撩人。', '战损美男、雨夜侦探、午夜危险贵客。', '比死板油头多了几分松弛与性张力。', '微湿发丝随手向后抓起、额前散落数缕碎发的慵懒性感男短发'],

    // ===== 男发与中性酷飒：长发 (hair_m_long, +10) =====
    ['e4_hair_m_high_pony', 'handsome male high-tied swordsman ponytail', '男性高束侠客马尾', '男高马尾|少年侠客发', 'hair', '扎法', 'hair_m_long', '意气风发的高束长马尾配两鬓利落碎发，英气潇洒、少年侠气扑面而来。', '东方剑客、精灵游侠、年轻猎手。', '配抹额或发带绑缚马尾根部更帅。', '意气风发高束于脑后、两鬓微垂碎发的潇洒男性侠客高马尾'],
    ['e4_hair_m_noble_waves', 'aristocratic male shoulder-length flowing wavy hair', '男性披肩微卷贵族长发', '贵族男长卷发|恶魔城美男发', 'hair', '扎法', 'hair_m_long', '自然披散至肩背的优雅微卷男性长发，自带古典吸血鬼与欧式王子气场。', '血族领主、复古贵族男客、高阶魔法师。', '明确强化男性棱角下颌防画成女性。', '自然披散肩背、气质古典高贵的男性微卷贵族长发'],
    ['e4_hair_m_side_braid', 'handsome male long hair with a single loose side braid', '男性单侧长麻花辫', '男单侧辫|异域男长发', 'hair', '扎法', 'hair_m_long', '把长发松松编成一条单侧麻花辫垂于肩前，温润儒雅又带神秘感。', '魔导学者、炼金师、异域贵族公子。', '辫尾绑一枚小金属扣或丝带极精致。', '将长发松散编成单侧麻花辫垂于胸前的温润男性长发'],
    ['e4_hair_m_elf_halfbraid', 'elven prince long straight hair with twin temple braids', '男性披发半编发（精灵王子式）', '精灵王子发|男半编发', 'hair', '扎法', 'hair_m_long', '两鬓各编一缕细辫向后固定，其余如丝长发顺滑垂背，神圣高贵。', '高阶精灵王子、圣殿祭司、银发美男。', '搭配细银发饰或精灵尖耳直接封神。', '两鬓细辫向后半束、余发顺滑垂背的高贵精灵王子长发'],
    ['e4_hair_m_waist_straight', 'ethereal male waist-length straight flowing hair', '男性及腰清冷直长发', '仙君长直发|男黑长直', 'hair', '扎法', 'hair_m_long', '如墨或如雪般及腰垂顺的清冷男性长直发，出尘绝世。', '东方清冷剑仙、古老神明、神秘占卜师。', '用发冠或玉簪半束额前碎发更有层次。', '垂落及腰、清冷出尘的顺滑男性长直发'],
    ['e4_hair_m_rugged_long', 'unkempt rugged shoulder-length wanderer male hair', '男性凌乱过肩流浪长发', '流浪汉长发|沧桑男长发', 'hair', '扎法', 'hair_m_long', '略显沧桑凌乱、带着风霜感的过肩男性长发，不羁又有故事感。', '历战猎魔人、落魄贵族、神秘流浪佣兵。', '配淡淡胡茬与皮甲斗篷味道极正。', '略带风霜凌乱感、不羁沧桑的过肩男性流浪者长发'],
    ['e4_hair_m_low_bun', 'relaxed male low man-bun with loose strands', '男性慵懒低丸子头（艺术家髻）', '男丸子头|艺术家长发', 'hair', '扎法', 'hair_m_long', '长发随意在脑后低盘成松散丸子髻，几缕碎发散落颈侧，随性雅痞。', '复古厨师长、画家、流浪吟游诗人、剑士。', '极其显成熟优雅又不耽误干活。', '长发于脑后随性低盘成松散丸子髻的雅痞男性艺术家发型'],
    ['e4_hair_m_long_wolf', 'dramatic shoulder-length male wolf cut mullet', '男性披肩狼尾中长发', '男长狼尾|酷飒中长男发', 'hair', '扎法', 'hair_m_long', '前短后长延伸至肩背的夸张层次狼尾，危险性感又充满二次元张力。', '摇滚反派、暗影游荡者、高人气乙女男主。', '搭配单边长耳坠效果炸裂。', '层次锐利、发尾延伸披肩的危险性感男性长狼尾发型'],
    ['e4_hair_m_temple_braids', 'male long hair with delicate twin braided sidelocks', '男性双鬓编发垂长发', '男双鬓小辫|民族风男长发', 'hair', '扎法', 'hair_m_long', '披发状态下脸侧垂落两条细巧编发并缀小珠饰，俊美神秘。', '东方/西域奇幻公子、占星师、兽族王子。', '细辫不宜过粗，纤细垂坠最精致。', '披肩长发间双鬓垂落两条点缀银珠细辫的俊美男性发型'],
    ['e4_hair_m_chin_wavy', 'refined male chin-to-shoulder soft wavy hair', '男性优雅微卷齐肩中长发', '齐肩微卷男发|古典美少年', 'hair', '扎法', 'hair_m_long', '长度恰在耳下至肩头之间、柔和微卷的古典美少年中长发。', '贵族少年、管风琴师、温柔执事。', '比及腰长发更轻盈灵动，男女观众通吃。', '长度及肩、带着温柔优雅微卷弧度的古典美少年中长发'],

    // ===== 刘海与鬓发修饰 (hair_bangs, +11) =====
    ['e4_hair_barcode_bangs', 'anime-style parted barcode wispy bangs', '漫画感条形留白齐刘海', '条形码刘海|二次元分缕刘海', 'hair', '刘海', 'hair_bangs', '日系二次元最经典的透眉分缕齐刘海，发束清晰留白通透。', '几乎所有赛璐璐与日系厚涂二次元角色。', '发缕不要画成等宽栅栏，要有宽窄节奏变化。', '发缕清晰通透、微露眉眼的日系漫画感分缕齐刘海'],
    ['e4_hair_dragon_whisker', 'soft wispy French curtain tendrils framing cheeks', '法式八字龙须刘海', '龙须刘海|胎毛碎发', 'hair', '刘海', 'hair_bangs', '额角自然垂落的两缕细柔微卷长碎发，极度修饰颧骨与脸型。', '丸子头、盘发、高马尾的灵魂搭档。', '盘发没龙须容易显额头秃，加上立刻变温柔。', '额角两侧自然垂落微卷细柔龙须碎发的法式修颜刘海'],
    ['e4_hair_comma_bangs', 'playful inward-curved comma bangs', '心形/逗号俏皮刘海', '逗号刘海|爱心刘海', 'hair', '刘海', 'hair_bangs', '额前发缕向内弯出精致C字逗号或小爱心弧度，复古又灵动。', '甜美少女、英伦少年、摩登复古角色。', '弧度自然轻盈即可，别卷得像铁丝。', '额前发束向内弯出灵动逗号弧度的俏皮修饰刘海'],
    ['e4_hair_heart_ahoge', 'cute heart-shaped twin ahoge hair strands', '心型双弯呆毛', '双呆毛|爱心呆毛', 'hair', '刘海', 'hair_bangs', '头顶翘起两根向内微弯几乎拼成小爱心的超萌呆毛，辨识度满分！', '元气见习学徒、恋爱喜剧女主、萌系看板娘。', '严肃悲情角色慎用。', '头顶翘起两缕微弯成俏皮心形轮廓的可爱双呆毛'],
    ['e4_hair_micro_bangs', 'quirky ultra-short eyebrow-baring micro bangs', '眉上二次元超短齐刘海', '眉上刘海|狗啃超短刘海', 'hair', '刘海', 'hair_bangs', '剪在眉毛上方露出完整灵动双眉的复古个性超短刘海。', '古怪炼金少女、时尚精灵、法式复古女孩。', '极其凸显眉毛表情与俏皮古灵精怪感。', '整齐剪至眉毛上方、完整露出灵动双眉的个性超短齐刘海'],
    ['e4_hair_s_curve_bangs', 'glamorous deep side-parted S-wave bangs', '大偏分S型御姐刘海', '御姐偏分刘海|S型长刘海', 'hair', '刘海', 'hair_bangs', '三七大偏分并沿一侧颧骨划出优雅S形波浪的长刘海，气场强大。', '成熟老板娘、高冷贵族夫人、魅惑异族女客。', '发根略微垫高更有风情。', '大偏分并沿颧骨划出优雅S形弧度的成熟御姐长刘海'],
    ['e4_hair_curly_bangs', 'fluffy curled teddy-wool bangs on forehead', '微卷泰迪羊毛刘海', '羊毛卷刘海|卷毛碎刘海', 'hair', '刘海', 'hair_bangs', '额前碎发也带着软糯绵密的小卷度，像复古瓷娃娃一样软萌。', '搭配羊毛卷、田园少女、童话治愈角色。', '别卷得太厚实压住眼睛，保持轻盈透气。', '额前带着软糯绵密小卷度的复古洋娃娃感羊毛卷刘海'],
    ['e4_hair_colored_bang_lock', 'single prominent contrast-colored lock in bangs', '挑染一缕显眼额前发', '单缕挑染刘海|主角挑染', 'hair', '刘海', 'hair_bangs', '在一片深色刘海中唯独一缕亮色挑染垂在眼侧，一眼锁定主角记忆点！', '原创主角、异能少女、黑潮餐馆核心雇员。', '只挑一缕最精致，满头乱染反而廉价。', '额前刘海中点缀一缕格外醒目亮色挑染的标志性碎发'],
    ['e4_hair_wet_forehead_bangs', 'delicate damp wispy bangs clinging lightly to forehead', '湿漉贴额碎刘海', '湿发刘海|雨滴碎刘海', 'hair', '刘海', 'hair_bangs', '带着微湿感分束贴于额头的纤细刘海，脆弱破碎感或热血战损感极强。', '雨夜剧情、后厨汗湿忙碌、战斗高燃特写。', '注意保留额头皮肤透气留白。', '带着微湿分束感轻贴额头的氛围感细腻碎刘海'],
    ['e4_hair_antenna_sidelocks', 'long slim face-framing hair antennae past chin', '长鬓角收脸公主触角发', '触角鬓发|收脸长鬓', 'hair', '刘海', 'hair_bangs', '即使扎起高马尾或丸子头，也在两耳前特意垂下两缕修长纤细的收脸鬓发。', '日系二次元几乎全员适用的完美瘦脸修饰。', '长度落至锁骨附近最自然优雅。', '双颊两侧垂落两缕纤细修长、精致修饰脸型的长鬓发'],
    ['e4_hair_no_bangs_slick', 'forehead completely bare with no bangs, hair swept cleanly back', '无刘海全露饱满光洁额头', '露额头|无刘海全梳后', 'hair', '刘海', 'hair_bangs', '完全没有额前碎发遮挡，大方展现光洁饱满额头与清晰五官轮廓。', '威严女王、精灵额环造型、高冷古典贵妇。', '最适合搭配额饰、眉心花钿或第三眼。', '无刘海遮挡、大方展露饱满光洁额头与清晰眉眼的清爽造型'],

    // ===== 发色：浅色系 (hair_c_light, +12, with swatch) =====
    ['e4_hair_c_ivory', 'warm creamy ivory-white hair', '象牙奶白发色', '奶白发|暖白发', 'hair', '发色', 'hair_c_light', '比冷死白更柔和温润、带着淡淡象牙奶油暖调的高级白发。', '温柔圣女、古典精灵、温暖治愈白毛。', '用浅暖灰或淡紫做发丝阴影极其通透。', '温润柔和、泛着淡淡暖调的象牙奶白色秀发', { swatch: '#f4efe6' }],
    ['e4_hair_c_champagne_rose', 'champagne rose-gold pastel hair', '香槟玫瑰金发', '玫瑰金发|香槟粉金', 'hair', '发色', 'hair_c_light', '浅金中揉进一丝浪漫玫瑰粉光晕的贵气发色，甜而不腻。', '贵族千金、甜点师、洛可可少女。', '配珍珠和象牙白礼服宛如仙女。', '浅金中透出柔和玫瑰粉光泽的浪漫香槟玫瑰金秀发', { swatch: '#e8c5b8' }],
    ['e4_hair_c_mint', 'soft pastel mint-green hair', '柔和薄荷浅绿发', '薄荷绿发|淡青绿发', 'hair', '发色', 'hair_c_light', '清新通透的低饱和淡薄荷绿，像夏日冰饮与森林嫩芽般治愈。', '草药师、森林精灵、清新水彩少女。', '千万压低饱和度，高饱和荧光绿会很刺眼。', '清新通透、低饱和治愈感的柔和薄荷浅绿色秀发', { swatch: '#b6e3c8' }],
    ['e4_hair_c_peach', 'warm soft peach-pink hair', '水蜜桃粉橘发', '蜜桃粉发|暖粉橘发', 'hair', '发色', 'hair_c_light', '像成熟水蜜桃般粉里透橘的温柔元气浅发色，极其显白提气色。', '元气见习店员、阳光甜美少女、粉彩插画。', '搭配暖米白或浅棕穿搭最和谐。', '粉嫩中透出柔和暖橘调的水蜜桃粉橘色秀发', { swatch: '#f7b89c' }],
    ['e4_hair_c_moon_silver', 'cool moonlight gray-silver hair', '月光冷灰银发', '月灰银发|冷银灰发', 'hair', '发色', 'hair_c_light', '带细腻月光冷灰调的沉静银发，比纯白发更有金属光泽与暗黑奇幻质感。', '黑潮餐馆午夜老板娘、冷峻骑士、月神祭司。', '在深靛蓝夜色背景中极具辨识度。', '泛着清冷月华光泽的冷调灰银色秀发', { swatch: '#cfd5e2' }],
    ['e4_hair_c_butter_blonde', 'soft creamy butter-yellow blonde hair', '奶油鹅黄浅金发', '奶油金发|鹅黄浅金', 'hair', '发色', 'hair_c_light', '柔和明媚如奶油鹅黄般的童话浅金色，温暖治愈充满阳光感。', '童话公主、田园少女、白天班温暖角色。', '避免过度饱和变成荧光柠檬黄。', '温暖明媚如柔滑奶油般的鹅黄浅金色秀发', { swatch: '#f3e09b' }],
    ['e4_hair_c_mist_blue', 'muted misty slate-blue pale hair', '雾霭浅灰蓝发', '雾霾浅蓝发|灰蓝发', 'hair', '发色', 'hair_c_light', '掺进高级灰调的朦胧浅蓝色，清冷文艺又完全不挑压色板。', '深海异客、忧郁学者、冷系美少年。', '与暗银饰品和深灰大衣绝配。', '掺入高级灰调、清冷朦胧的雾霭浅灰蓝色秀发', { swatch: '#a9bfd4' }],
    ['e4_hair_c_pearl_iridescent', 'pearlescent white hair with subtle opalescent sheen', '珍珠母贝虹彩白发', '虹彩白发|人鱼珠光白', 'hair', '发色', 'hair_c_light', '纯白发丝在受光转折处泛出极淡粉蓝珍珠母贝虹彩，梦幻神圣。', '深海塞壬、星灵神明、高阶幻术师。', '虹彩只放在高光边缘，保持整体干净白润。', '受光转折处泛起极淡粉蓝珍珠母贝虹彩的梦幻白发', { swatch: '#ebeef7' }],
    ['e4_hair_c_lilac', 'soft dusty lilac-purple hair', '浅香芋丁香紫发', '丁香紫发|香芋淡紫', 'hair', '发色', 'hair_c_light', '温柔如春日丁香花般的灰调浅紫，自带优雅神秘的童话氛围。', '占卜师、温柔女巫、午夜奇幻少女。', '和黑潮餐馆紫系色阶完美契合。', '温柔雅致、带着柔和雾感的浅香芋丁香紫色秀发', { swatch: '#cbb6df' }],
    ['e4_hair_c_milk_tea', 'soft creamy almond milk-tea light brown hair', '杏仁奶茶浅棕发', '奶茶棕发|浅咖发', 'hair', '发色', 'hair_c_light', '像热奶茶般温润低饱和的浅米棕色，自然耐看、亲和力满格。', '日系温柔女主、甜品师、日常学院风。', '几乎不挑任何衣服配色，超级百搭。', '温润柔和、自带亲和力的浅杏仁奶茶棕色秀发', { swatch: '#c9ae95' }],
    ['e4_hair_c_aurora_cyan', 'pale aurora translucent aqua-white hair', '极光淡青白发', '淡青白发|雪青发', 'hair', '发色', 'hair_c_light', '白中带一缕极清透淡青碧色的空灵发色，仙气缥缈。', '冰霜精灵、东方水系仙子、古风异族。', '配深海蓝或墨黑服饰反差感极绝。', '清透空灵、白中泛着一抹极光淡青色的秀发', { swatch: '#c3ecec' }],
    ['e4_hair_c_stardust_beige', 'muted warm stardust beige-gray hair', '星尘浅米灰发', '浅亚麻灰|米灰发', 'hair', '发色', 'hair_c_light', '介于浅灰与暖米色之间的高级莫兰迪亚麻灰，低调奢华。', '古典贵族、古董人偶、油画风人物。', '在暗调环境光下显得极有层次感。', '低调高级、介于暖米与柔灰之间的星尘米灰色秀发', { swatch: '#d8cfc4' }],

    // ===== 发色：深色与暖色系 (hair_c_dark, +8, with swatch) =====
    ['e4_hair_c_caramel', 'rich warm caramel-amber brown hair', '焦糖琥珀棕发', '焦糖棕发|琥珀棕', 'hair', '发色', 'hair_c_dark', '在阳光下如融化焦糖与琥珀般透亮温暖的浓郁棕发。', '元气猎人、温暖老板娘、秋日奇幻角色。', '用暖金逆光打亮发梢效果极其通透。', '温暖浓郁、在光线下泛着焦糖琥珀光泽的棕色秀发', { swatch: '#8c4a1c' }],
    ['e4_hair_c_dark_tea', 'cool dark roasted-tea brown hair', '黑茶冷棕发色', '黑茶发|深冷棕', 'hair', '发色', 'hair_c_dark', '远看近乎纯黑、细看带着优雅冷茶棕底调的高级深发色。', '知性执事、学院优等生、真实质感人像。', '比纯死黑更有呼吸感与层次细节。', '近黑而透出优雅冷茶棕底调的高级黑茶色秀发', { swatch: '#3b2c26' }],
    ['e4_hair_c_deep_violet', 'deep nocturnal violet-purple hair', '深紫罗兰夜幕发', '深紫发|暗夜紫发', 'hair', '发色', 'hair_c_dark', '如午夜丝绒般深沉华贵的暗紫罗兰发色，神秘而充满魅惑。', '暗夜魔女、高阶占卜师、午夜异族贵客。', '暗部压进蓝紫黑、亮部留一点紫红微光最美。', '如午夜天鹅绒般深邃华贵的暗紫罗兰色秀发', { swatch: '#361c54' }],
    ['e4_hair_c_moss_green', 'muted dark moss olive-green hair', '暗苔藓橄榄绿发', '苔藓绿发|暗橄榄绿', 'hair', '发色', 'hair_c_dark', '低饱和沉稳如雾葬橡林青苔般的暗灰绿发色，森系高级不扎眼。', '森林树灵、德鲁伊、低调草药师。', '配做旧棕皮和亚麻布料绝佳。', '沉稳低饱和、宛如古老森林苔藓般的暗橄榄绿色秀发', { swatch: '#3a4a2b' }],
    ['e4_hair_c_abyss_blue', 'inky abyssal blue-black hair', '深海蓝黑发色', '蓝黑发|深渊蓝黑', 'hair', '发色', 'hair_c_dark', '墨黑基底中透出冷冽深海蓝高光的酷飒发色，冷峻沉稳。', '深海船长、冷面剑士、精英执事。', '非常适合月光或冷色环境反光。', '墨黑中透出深海冷蓝高光的冷峻蓝黑色秀发', { swatch: '#132238' }],
    ['e4_hair_c_burgundy', 'deep rich burgundy plum-red hair', '勃艮第暗梅红发', '梅子暗红发|勃艮第红', 'hair', '发色', 'hair_c_dark', '如陈年红酒般深沉浓郁、带微紫调的暗红发色，成熟魅惑。', '血族贵族、调酒师、明艳御姐。', '远比刺眼大红发更耐看且显冷白皮。', '如陈年红酒般深沉浓郁的勃艮第暗梅红色秀发', { swatch: '#5c1628' }],
    ['e4_hair_c_charcoal', 'smoky muted charcoal-gray hair', '烟熏炭灰发色', '炭灰发|烟灰发', 'hair', '发色', 'hair_c_dark', '像炭笔画般沉静克制的深烟熏灰色，冷淡禁欲感满分。', '冷面刺客、战损硬汉、暗黑奇幻学者。', '配一双亮色瞳孔（如琥珀或绯红）极出彩。', '沉静克制、自带冷淡禁欲气质的深烟熏炭灰色秀发', { swatch: '#45484f' }],
    ['e4_hair_c_honey_brown', 'warm golden honey-brown hair', '蜂蜜暖金棕发', '蜂蜜棕发|暖金棕', 'hair', '发色', 'hair_c_dark', '像晨光洒在蜂蜜上般温润甜暖的金棕色，阳光柔和。', '面包师、温暖学徒、欧洲田园少女。', '在暖烛光下会呈现出迷人的金色反光。', '温润甜暖、泛着柔和金光的蜂蜜暖棕色秀发', { swatch: '#a6753b' }],

    // ===== 发色：渐变与挑染 (hair_c_multi, +10) =====
    ['e4_hair_m_aurora_grad', 'ethereal aurora multi-tone pastel gradient hair', '极光多层渐变发', '极光渐变发|梦幻多色发', 'hair', '发色', 'hair_c_multi', '从浅蓝过渡到淡紫与薄荷青的梦幻多层极光渐变，仙气爆棚。', '星灵、幻术精灵、节日限定华丽立绘。', '保持全员低饱和柔色，避免像廉价彩虹糖。', '从冰蓝柔和过渡至淡紫与微青的梦幻极光多层渐变秀发'],
    ['e4_hair_m_hem_dip', 'dark hair with bold contrasting hem-dyed tips', '裙摆染（发尾一截撞色）', '裙摆染|发尾撞色', 'hair', '发色', 'hair_c_multi', '上半截深色沉稳、唯独发尾最下缘一截染成鲜明撞色，时髦抓眼。', '潮酷少女、调酒师、暗黑系二次元主角。', '发尾亮色刚好可与瞳色形成上下呼应。', '主体深沉、仅发尾一截染成鲜明亮色的时髦裙摆染秀发'],
    ['e4_hair_m_shadow_root', 'dark natural roots melting smoothly into pale silver-blonde lengths', '发根深色过渡浅发尾雾染', '雾染渐变|深根浅尾', 'hair', '发色', 'hair_c_multi', '发根保留深棕或深黑、中段柔和过渡至浅金/银白的高级欧美雾染。', '成熟御姐、复古女巫、写实厚涂人物。', '比全头漂白更有立体层次与真实感。', '发根深沉并自然雾化过渡至浅银金发尾的高级渐变雾染秀发'],
    ['e4_hair_m_money_piece', 'symmetrical bright face-framing front bang streaks', '额前刘海对称双缕挑染', '刘海挑染|前额对称染', 'hair', '发色', 'hair_c_multi', '紧贴脸颊两侧的最前两缕刘海染成亮色，酷飒又极具现代二次元辨识度。', '街头酷妹、炼金怪才、潮流奇幻角色。', '正脸与胸像特写极其吸睛。', '脸侧前额对称挑染两缕鲜明亮色发束的酷飒双色刘海'],
    ['e4_hair_m_flame_grad', 'fiery gradient hair shifting from deep crimson to glowing amber-orange', '火焰红橘渐层发', '火焰渐变发|红金渐变', 'hair', '发色', 'hair_c_multi', '发根暗绯红一路向下过渡为炽热暖橘金，像燃烧的灶火或晚霞。', '火系法师、热情主厨、凤凰/龙族异客。', '暗部用深酒红压住避免过于刺眼。', '从深绯红向下炽热过渡为暖琥珀橘金的火焰渐层秀发'],
    ['e4_hair_m_starry_grad', 'midnight indigo hair fading into deep cosmic violet tips', '星空午夜蓝紫渐变发', '星空渐变发|夜幕蓝紫', 'hair', '发色', 'hair_c_multi', '午夜靛蓝柔和晕染至深邃紫罗兰发尾，像把一整片黑潮夜空披在肩上。', '占星师、午夜老板娘、黑潮主题主角。', '发间点缀零星细碎星光高光宛如绝景。', '由午夜靛蓝柔和晕染至深邃星云紫罗兰的梦幻夜空渐变秀发'],
    ['e4_hair_m_white_single_red', 'pure silver-white hair with one dramatic crimson streak', '白发单缕暗红/暗金挑染', '白毛挑染|单缕红挑染', 'hair', '发色', 'hair_c_multi', '满头清冷银白发中仅有一缕暗红或古金色长发丝，宿命感直接拉满！', '宿命感主角、古龙血脉、高冷剑客。', '克制到只有一缕，反而最有设计高级感。', '清冷银白长发间垂落一缕格外醒目的暗红挑染发丝'],
    ['e4_hair_m_glow_tips', 'dark hair with faintly bioluminescent glowing cyan tips', '发尾浸染魔法微光色', '发光发尾|荧光魔力发梢', 'hair', '发色', 'hair_c_multi', '深色发尾末端浸染着仿佛散发微弱生物荧光的魔法青紫光晕。', '深海异族、夜光草药精灵、午夜魔法师。', '在暗调夜色环境下发光效果尤其迷人。', '深色发梢末端浸染并泛出微弱青紫魔法荧光的奇幻秀发'],
    ['e4_hair_m_cruella_patch', 'bold high-contrast black and white patched hair', '黑白斑驳酷炫双色发', '熊猫斑驳发|黑白撞色发', 'hair', '发色', 'hair_c_multi', '大块黑与白不对称交错拼色的先锋造型，反派魅力与戏剧感爆棚。', '疯狂炼金师、马戏团魔术师、个性反派。', '黑白比例3:7比五五分更高级。', '黑白双色呈不对称大块交错撞色的先锋个性双色秀发'],
    ['e4_hair_m_sunset_grad', 'dreamy sunset gradient hair from rose-pink to twilight purple', '日落粉橘紫梦幻渐变发', '晚霞渐变发|落日渐层', 'hair', '发色', 'hair_c_multi', '从柔粉橘过渡到暮色薰衣草紫的浪漫晚霞发色，梦幻温柔。', '童话少女、梦幻水彩风、黄昏场景立绘。', '适合搭配柔焦逆光和浅米色裙装。', '从柔粉橘渐变为暮色薰衣草紫的浪漫晚霞渐变秀发'],
  ];

  for (const r of rows) {
    add(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11]);
  }

  window.PROMPT_CURATED_PARTS.push(items);
})();
