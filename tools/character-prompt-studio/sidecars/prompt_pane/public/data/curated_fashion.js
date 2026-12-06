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

  // ===== 5. 陌生服饰 · 套装与廓形 (outfit_set) =====
  add('out_corset', 'corset, lace-up corset', '紧身胸衣（束腰马甲）', '束胸|束腰|维多利亚束腰', 'outfit_set', '欧式/奇幻',
    '带硬质鱼骨撑条和抽绳绑带的收腰马甲，常叠穿在衬衫外勾勒沙漏腰线。', '维多利亚、哥特、奇幻女侍者或女老板穿搭灵魂单品。', '单独写容易穿成内衣，叠穿白衬衫或连衣裙外最优雅。', '外搭带有精致鱼骨压线与交叉绑带的复古紧身胸衣', { outfitImg: 'corset.webp' });
  add('out_gothic_lolita', 'gothic lolita dress', '哥特洛丽塔连衣裙', '哥特萝莉|暗黑洋装', 'outfit_set', '欧式/奇幻',
    '以黑、深紫、酒红为主，配蓬松撑裙、多层蕾丝花边、十字架与缎带蝴蝶结的华丽洋装。', '暗黑奇幻大小姐、午夜神秘女客、人偶系角色。', '元素极多，写清主色+点缀色（如黑配酒红）避免花哨杂乱。', '华丽的暗黑哥特洛丽塔蓬松连衣裙，饰有多层蕾丝花边与缎带', { outfitImg: 'gothic_lolita.webp' });
  add('out_tailcoat', 'tailcoat, swallowtail coat', '燕尾礼服外套', '燕尾服|执事外套', 'outfit_set', '欧式/奇幻',
    '前摆短裁齐腰、后摆拉长并开叉如燕尾的正式外套，帅气修身。', '餐厅执事、魔术师、贵族男客或飒爽女老板。', '正面视角看不到后摆，配四分之三侧身或飘动衣摆更显形。', '剪裁利落的深色双排扣燕尾礼服外套，后摆修长微扬', { outfitImg: 'tailcoat.webp' });
  add('out_frilled_apron', 'frilled apron, lace-trimmed apron', '荷叶边围裙', '花边围裙|女仆围裙', 'outfit_set', '餐馆/职业',
    '肩带与裙摆镶有波浪褶皱花边的精致围裙，比普通工作围裙更复古华丽。', '奇幻餐馆女侍者、烘焙师、维多利亚女仆风角色。', '想要干练厨师感别用荷叶边，改用素面帆布围裙。', '饰有精致波浪荷叶边与蕾丝花边的白色复古围裙', { outfitImg: 'frilled_apron.webp' });
  add('out_medieval_tunic', 'medieval tunic, belted tunic', '中世纪束腰外衣', '束腰短袍|冒险者上衣', 'outfit_set', '欧式/奇幻',
    '套头式及臀布衣，腰间系一条宽皮革腰带和挂包，经典奇幻 RPG 基础款。', '地牢采购猎人、游侠、菜园工或普通人类镇民。', '纯布衣太素，加宽皮带、肩披和护臂立刻有冒险味。', '带有粗犷皮革腰带与挂包的中世纪奇幻束腰外衣', { outfitImg: 'medieval_tunic.webp' });
  add('out_victorian_dress', 'victorian dress, bustle dress', '维多利亚长裙', '维多利亚洋装|宫廷长裙', 'outfit_set', '欧式/奇幻',
    '高领、收腰、长拖地大裙摆配繁复褶皱与蕾丝，端庄复古气息极浓。', '贵族女客、古老庄园主人、蒸汽朋克背景。', '裙摆很占画幅，全身立绘建议留足底部空间。', '端庄典雅的维多利亚复古高领长裙，裙摆层叠垂坠');
  add('out_mage_robe', 'fantasy mage robe, arcane cloak', '奇幻法师长袍', '魔法袍|巫师袍', 'outfit_set', '欧式/奇幻',
    '宽大垂坠的连帽或立领长袍，衣缘常有金色星象或符文滚边。', '炼金术士、魔法师客人、神秘学者。', '长袍容易把身材包成麻袋，加束腰带和开叉露内搭更帅。', '衣缘绣有暗金符文滚边的宽大奇幻法师长袍');
  add('out_chef_double', 'double-breasted chef coat, culinary apron', '双排扣厨师服', '厨师外套|主厨装', 'outfit_set', '餐馆/职业',
    '经典立领双排扣主厨外套配深色半身腰围裙，专业利落。', '塞勒涅餐馆厨师长、后厨雇员。', '加上卷起袖口和奇幻皮质调料带，能避免太像现代酒店。', '经典立领双排扣主厨服，挽起袖口并系着深色半身厨师围裙');
  add('out_ranger_cloak', 'ranger outfit, weathered hooded cloak, leather armor', '猎人轻皮甲与连帽斗篷', '游侠装|采购猎人装', 'outfit_set', '欧式/奇幻',
    '做旧皮革胸甲搭配防风带帽旅行斗篷与多口袋腰带，实用感拉满。', '后山雾葬橡林采购猎人、地牢探索角色。', '避免写 heavy steel armor 变成铁罐头骑士。', '身着做旧轻皮甲、外披防风旅行斗篷的奇幻猎人装束');
  add('out_waistcoat', 'fitted waistcoat, vest over dress shirt', '修身礼服马甲', '西装背心|执事马甲', 'outfit_set', '餐馆/职业',
    '贴合身形的单/双排扣无袖马甲，内搭卷袖白衬衫，干练又禁欲。', '调酒师、账房、优雅男侍者、中性风女店长。', '配一条怀表金链挂在马甲口袋上质感直接起飞。', '白衬衫外搭剪裁合身的深色修身马甲，口袋垂落金色怀表链');
  add('out_sailor_uniform', 'sailor uniform, serafuku', '日式水手服', '水手校服|JK水手服', 'outfit_set', '学院/日常',
    '招牌方形披肩领、胸前丝巾/领结配百褶短裙的经典日系校服。', '青春学生客人、元气少女角色。', '奇幻世界观慎用，容易出戏到现代日本校园。', '经典日系水手领校服配百褶短裙与胸前领结');
  add('out_blazer_academy', 'magic academy blazer, pleated skirt, emblem', '奇幻学院西装制服', '魔法学院服|西装制服', 'outfit_set', '学院/日常',
    '带金线滚边与学院纹章的修身西装外套，配领带与格纹裙或长裤。', '见习法师、学院派客人、年轻贵族。', '加小披肩或魔法怀表更有奇幻感。', '缀有金线滚边与徽章的奇幻魔法学院西装制服');
  add('out_nun_habit', 'nun habit, gothic veil', '修女长袍与头纱', '修女服|圣职黑袍', 'outfit_set', '欧式/奇幻',
    '黑白撞色高领长袍配垂坠头纱与圣徽吊坠，禁欲圣洁或反差暗黑。', '圣职客人、暗黑奇幻治愈师、神秘修女。', '注意保持神圣优雅感，避免被模型画成奇怪暴露改款。', '黑白撞色的庄重修女长袍与垂坠头纱，胸前悬着银质圣徽');
  add('out_bard_outfit', 'bard outfit, feathered hat, ruffled shirt', '吟游诗人华服', '诗人装|流浪乐手装', 'outfit_set', '欧式/奇幻',
    '荷叶领白衬衫、拼色短披风、收脚裤与插羽毛软帽，潇洒浪漫。', '酒馆驻唱客人、情报贩子、风流旅人。', '配色控制在 2~3 色内，别变马戏团小丑。', '浪漫潇洒的奇幻吟游诗人装束，配短披风与羽饰软帽');
  add('out_trench_coat', 'long trench coat, belted detective coat', '长款风衣/侦探大衣', '双排扣风衣|侦探大衣', 'outfit_set', '现代/蒸汽',
    '带肩章、防风片和腰带的长款过膝大衣，干练神秘自带气场。', '神秘访客、炼金调查员、蒸汽朋克侦探。', '走路或转身时让下摆微扬比死板垂下帅得多。', '带有肩章与腰带的深色长款侦探风衣，下摆随风微扬');
  add('out_qipao_modern', 'modernized qipao, mandarin dress', '改良立领旗袍', '新中式旗袍|改良中装', 'outfit_set', '东方服饰',
    '保留中式立领盘扣和修身剪裁，结合蓬裙、披帛或暗纹印花。', '东方异域贵宾、茶馆/药铺女掌柜。', '注明是改良款且写清下摆长度（短款/长开叉）。', '融合传统盘扣立领与优雅暗纹的改良新中式旗袍');
  add('out_hanfu_ruqun', 'hanfu, flowing ruqun, wide sleeves', '传统汉服襦裙', '古风汉服|齐胸/交领襦裙', 'outfit_set', '东方服饰',
    '交领右衽上襦配高腰垂坠大摆长裙与飘逸披帛，仙气典雅。', '东方古风角色、仙侠/国潮风格。', '别和日式和服词混写，AI 容易缝合成四不像。', '交领右衽、衣袂飘逸的典雅汉服襦裙与轻纱披帛');
  add('out_kimono_furisode', 'furisode kimono, ornate obi', '华丽振袖和服', '和服|长袖振袖', 'outfit_set', '东方服饰',
    '袖摆极长垂落如翼的正式和服，腰间系宽大华丽腰封（带）。', '狐妖、日式奇幻贵客、祭典角色。', '记得写“左襟压右襟”（传统穿法）避免画反。', '袖摆垂坠华丽的印花振袖和服，腰间系精致宽腰封');
  add('out_armor_knight', 'ornate plate armor over tunic, cape', '精致奇幻骑士甲', '半身板甲|女骑士盔甲', 'outfit_set', '欧式/奇幻',
    '带雕花肩甲、胸甲与护裙的实战感盔甲，内衬布衣与披风。', '护卫骑士、高阶冒险者、肉鸽防御角色。', '加“做旧金属光泽”防止像塑料玩具。', '带有细腻雕花与做旧金属质感的奇幻骑士轻板甲');
  add('out_alchemist_coat', 'alchemist coat, potion bandolier, leather pouches', '炼金术士工作袍', '药剂师外套|炼金大衣', 'outfit_set', '餐馆/职业',
    '耐脏深色长外套，斜挎一排装满彩色药水的小玻璃瓶皮带与工具包。', '黑潮餐馆炼金工坊角色、神秘药剂商人。', '斜挎药瓶皮带是最强职业记忆点，一定要写清楚。', '斜挎多支彩色玻璃药水瓶皮带与工具包的炼金术士长外套');
  add('out_overalls_farm', 'work overalls, rolled sleeves, straw hat', '田园背带工装裤', '菜园工装|背带裤', 'outfit_set', '餐馆/职业',
    '粗布背带裤配挽袖格纹或棉麻衬衫，朴实接地气充满田园活力。', '魔法菜园种植角色、元气学徒。', '可以加一条挂着小剪刀和草药袋的腰包增加奇幻味。', '挽起袖口的棉麻衬衫外搭复古做旧背带工装裤');
  add('out_evening_gown', 'off-shoulder evening gown, slit skirt', '露肩华丽晚礼服', '晚宴长裙|舞会礼服', 'outfit_set', '欧式/奇幻',
    '剪裁修身、垂坠丝绸或天鹅绒材质的高贵晚礼服。', '顶级 VIP 贵宾客人、月夜舞会 CG。', '搭配歌剧长手套和项链立刻变身贵族名媛。', '垂坠丝绒质感的露肩华丽晚宴长礼服');
  add('out_streetwear', 'oversized techwear jacket, cargo pants', '机能风街头外套', '赛博机能风|多袋夹克', 'outfit_set', '现代/蒸汽',
    '多飘带、防风立领、拼接撞色与立体口袋的未来街头潮流穿搭。', '赛博朋克、现代都市奇幻角色。', '中世纪纯奇幻世界观不要混入机能风。', '带有多口袋与机能织带细节的现代街头防风外套');
  add('out_steampunk_set', 'steampunk outfit, brass goggles, leather corset, striped skirt', '蒸汽朋克混搭装', '维多利亚机械装', 'outfit_set', '现代/蒸汽',
    '维多利亚束腰、条纹衬裙配黄铜护目镜、齿轮装饰与厚重皮靴。', '机械师、飞艇商人、炼金发明家。', '色调锁定焦糖棕、奶白、做旧黄铜最稳。', '融合皮革束腰、黄铜齿轮饰件与条纹裙的蒸汽朋克装束');
  add('out_shrine_maiden', 'miko outfit, red hakama, white haori', '日式巫女服', '巫女装|红白袴', 'outfit_set', '东方服饰',
    '雪白宽袖上衣配绯红宽褶长袴，干净圣洁极具东方奇幻辨识度。', '东方异族客人、神官/驱魔角色。', '红白配色极简，靠袖口垂坠和发饰拉细节。', '雪白宽袖上衣搭配绯红宽褶长袴的传统巫女装束');

  // ===== 6. 陌生服饰 · 领口/袖型/裙型结构 (outfit_part) =====
  add('part_ruff_collar', 'ruff collar, pleated neck ruff', '拉夫领（轮状褶皱领）', '伊丽莎白领|花瓣褶领|丑角领', 'outfit_part', '领口结构',
    '一圈像折扇一样密密匝匝围绕脖颈的立体褶皱圆领，欧洲文艺复兴与哥特宫廷标志。', '贵族人偶、暗黑马戏团、华丽吸血鬼或维多利亚角色。', '体积很大，别和长披发或围巾挤在一起，盘发/短发最显领型。', '围绕颈部、褶皱细密立体的复古白色拉夫领', { outfitImg: 'ruff_collar.webp' });
  add('part_leg_of_mutton', 'leg-of-mutton sleeves, gigot sleeves', '羊腿袖', '泡泡紧腕袖|维多利亚大肩袖', 'outfit_part', '袖型结构',
    '肩部到上臂极其蓬松夸张、手肘以下骤然收紧贴合小臂，外形像羊腿的古典袖型。', '19世纪维多利亚千金、古典魔女、复古宫廷女装。', '视觉会显著加宽肩部，适合细腰收束形成强烈对比。', '肩部饱满蓬松、小臂修身收紧的复古羊腿袖', { outfitImg: 'leg_of_mutton_sleeves.webp' });
  add('part_bell_sleeves', 'bell sleeves, flared cuffs', '喇叭袖', '钟形宽袖|广口袖', 'outfit_part', '袖型结构',
    '上臂贴身、到手肘以下向外张开如钟形喇叭的优雅袖口，抬手时飘逸感极佳。', '奇幻女巫、精灵法师、哥特礼服、吉普赛占卜师。', '端重物或做饭时显拖沓，更适合法系与优雅角色。', '袖口自然向外宽阔散开、饰有滚边的飘逸喇叭袖', { outfitImg: 'bell_sleeves.webp' });
  add('part_puff_sleeves', 'puff sleeves, short puffy sleeves', '泡泡袖', '灯笼短袖|蓬松肩袖', 'outfit_part', '袖型结构',
    '肩部与上臂处抽褶鼓起圆润如泡泡的短袖，甜美可爱又修饰头肩比。', '田园少女、洛丽塔、复古女仆、活泼店员。', '想走冷酷御姐路线慎用，容易显甜美幼态。', '肩部圆润抽褶、甜美复古的短款泡泡袖', { outfitImg: 'puff_sleeves.webp' });
  add('part_capelet', 'capelet, short shoulder cape', '披肩斗篷（短披肩）', '短斗篷|肩部披肩', 'outfit_part', '局部外套',
    '长度只盖住肩膀与胸口的精致短斗篷，领口常用金属搭扣或缎带系紧，利落不累赘。', '侦探、魔法学院生、餐厅冬装侍者、旅人。', '既能拉出奇幻轮廓又完全不遮挡腰部和裙子细节，性价比极高。', '覆盖肩头、领口缀有复古金属搭扣的精致短款披肩斗篷', { outfitImg: 'capelet.webp' });
  add('part_mandarin_collar', 'mandarin collar, high standing collar', '中式立领/小高领', '直立领|禁欲立领', 'outfit_part', '领口结构',
    '紧贴颈部的直立短领，干练禁欲、自带东方韵味或军装制服感。', '厨师服、执事、军装风、改良旗袍。', '脖子画太短会显得勒，适合修长颈部角色。', '贴合颈部的利落直立高领设计');
  add('part_sailor_collar', 'sailor collar', '水手翻领', '海军领|方形后披领', 'outfit_part', '领口结构',
    '胸前呈深 V、背后垂落一大块方形镶边翻领，少年感与海港风拉满。', '海港餐馆店员、复古童装、少年水手风。', '背面视角那块方形领子特别好看。', '饰有双道滚边的经典方形水手翻领');
  add('part_square_neckline', 'square neckline', '复古方领', '法式方领', 'outfit_part', '领口结构',
    '领口剪裁成利落直角方形，大方露出锁骨线条，充满中世纪田园与法式古典韵味。', '乡村奇幻少女、维多利亚内搭衬衫、古典油画肖像。', '搭配细项链或挂坠刚刚好落在留白处。', '优雅露出锁骨线条的古典法式方领');
  add('part_off_shoulder', 'off-shoulder neckline, bardot neckline', '一字肩/露肩领', '落肩领|露肩设计', 'outfit_part', '领口结构',
    '领口水平滑落至双肩下方，露出完整肩颈与锁骨，柔美浪漫。', '晚礼服、精灵法师、魅惑异族女客。', '不适合硬朗战斗角色，易显柔弱。', '优雅展露肩颈线条的一字露肩领口');
  add('part_jabot', 'lace jabot, ruffled cravat', '贾博领饰（胸前层叠蕾丝领结）', '宫廷褶皱领巾|吸血鬼领饰', 'outfit_part', '领口结构',
    '系在领口并沿胸前垂直层叠垂落的白色蕾丝褶皱领饰，经典贵族/吸血鬼标配。', '复古贵族男/女、优雅执事、哥特吸血鬼。', '非常冷门但一加上去欧式宫廷贵气瞬间翻倍！', '领口垂落多层雪白蕾丝褶皱的复古宫廷贾博领饰');
  add('part_lantern_sleeves', 'bishop sleeves, lantern sleeves', '灯笼袖/主教袖', '收口宽长袖', 'outfit_part', '袖型结构',
    '长袖主体宽松飘逸，但在手腕处突然收紧成细袖口，像挂着饱满灯笼。', '奇幻衬衫、炼金术士、温柔中世纪少女。', '比喇叭袖更方便手部干活，同时保留复古浪漫廓形。', '袖身宽松垂坠、手腕利落收紧的复古灯笼长袖');
  add('part_detached_sleeves', 'detached sleeves', '分体袖（露肩袖套）', '分离袖|二次元露肩袖', 'outfit_part', '袖型结构',
    '袖子和衣服主体断开，露出上臂皮肤或肩膀，二次元游戏人设超高频设计！', '手游立绘、奇幻舞者、法师、元气角色。', '写清上臂是否有绑带或松紧箍固定，避免像袖子滑掉。', '露出双肩、富有二次元人设感的分体式长袖');
  add('part_pleated_skirt', 'pleated skirt', '百褶裙', '工整褶裙', 'outfit_part', '裙型下摆',
    '围绕腰部压出均匀整齐竖向折痕的裙子，动感轻盈。', '学院风、女侍者、活泼短裙角色。', '格纹百褶裙比纯色更有层次。', '褶皱均匀利落的齐膝百褶裙');
  add('part_tiered_skirt', 'tiered ruffle skirt, layered skirt', '蛋糕层叠裙', '多层褶边裙', 'outfit_part', '裙型下摆',
    '由三四层波浪荷叶边自上而下叠起来的蓬松裙摆，华丽甜美。', '洛丽塔、奇幻童话、庆典礼服。', '下半身视觉很重，上衣保持修身才不显胖。', '多层波浪褶边层叠的华丽蛋糕裙摆');
  add('part_high_low_hem', 'asymmetrical skirt, high-low hem', '前短后长不对称裙摆', '燕尾裙摆|不对称下摆', 'outfit_part', '裙型下摆',
    '裙摆前面短至膝上露腿、后面拖长飘逸，兼具灵动与华丽气场。', '奇幻法师、卡牌立绘、冒险女剑士。', '二次元立绘极出片，既能秀过膝靴又有大裙摆气势。', '前短后长、兼具灵动与华丽感的不对称飘逸裙摆');
  add('part_mermaid_skirt', 'mermaid skirt, fishtail hem', '鱼尾裙', '修身鱼尾摆', 'outfit_part', '裙型下摆',
    '腰臀至膝盖贴身包覆，膝下如鱼尾般优雅散开，极尽妩媚高贵。', '深海异族女客、贵族名媛、神秘歌姬。', '不适合奔跑打斗动作。', '贴合曲线、膝下优雅散开的修身鱼尾长裙');
  add('part_frills', 'delicate frills, lace trim', '荷叶边/蕾丝滚边', '花边|褶边装饰', 'outfit_part', '装饰细节',
    '沿领口、袖口或裙边缝制的细密波浪褶边，瞬间增加精致度。', '女仆围裙、复古衬衫、哥特洋装。', '别全身每个边都堆满，留白 60% 才高级。', '衣缘点缀着细腻精致的波浪荷叶边与蕾丝滚边');
  add('part_corset_lacing', 'ribbon lacing, eyelet corset detail', '交叉抽绳绑带细节', '绑带装饰|系带', 'outfit_part', '装饰细节',
    '金属气眼穿织丝带或皮绳做交叉系带，复古手工感拉满。', '胸衣侧面、袖口、靴筒或马甲前襟。', '可指定金色/酒红丝带提亮深色衣服。', '带有金属气眼与交叉抽绳系带的复古细节');
  add('part_epaulettes', 'ornate epaulettes, shoulder tassels', '华丽肩章/流苏肩饰', '礼服肩章|流苏肩饰', 'outfit_part', '装饰细节',
    '双肩缝制的金线硬质肩章或垂坠穗状流苏，瞬间拉出礼仪官与骑士威严。', '燕尾外套、指挥官、贵族护卫。', '加在软塌塌的T恤上会很违和，配挺括外套才帅。', '双肩缀有精致金线与流苏的礼服肩章');
  add('part_obi_sash', 'wide waist sash, corset belt', '宽腰封/束腰带', '宽皮带|束腰', 'outfit_part', '装饰细节',
    '系在腰间用来收束宽大长袍或长裙的宽幅布带或皮革腰封。', '修饰比例、避免宽袍显得臃肿、挂放药水袋和怀表。', '高腰位置能显著拉长腿部视觉比例。', '勾勒腰线并固定随身挂饰的复古宽皮革腰封');
  add('part_double_breasted', 'double-breasted buttons, brass buttons', '双排金属纽扣', '双排扣|黄铜扣', 'outfit_part', '装饰细节',
    '前襟对称排列两排做旧黄铜或银色扣子，严谨制服感与复古味兼备。', '厨师服、风衣、燕尾服、学院大衣。', '纽扣反光能打破深色大衣的沉闷感。', '前襟点缀两排精致做旧黄铜纽扣的双排扣剪裁');
  add('part_slit_skirt', 'high side slit skirt', '侧边高开叉下摆', '开叉裙|侧开叉', 'outfit_part', '裙型下摆',
    '长裙一侧沿大腿向上开叉，走动时若隐若现露出腿部或过膝靴。', '改良旗袍、战斗法师长袍、成熟御姐。', '方便展示腿环或长靴，动作动态感更强。', '一侧带有优雅高开叉的长裙下摆');
  add('part_hood_down', 'hood down, loose draped hood', '自然垂落脑后的兜帽', '放下兜帽', 'outfit_part', '领口结构',
    '斗篷或外套自带兜帽但自然垂在肩后，既保留旅人特征又不遮发型五官。', '冒险猎人、法师、旅行商人日常立绘。', '想露脸就写 hood down，戴上兜帽（hood up）容易遮暗整张脸。', '自然垂落在双肩后方的斗篷兜帽');
  add('part_hood_up', 'hood up, shadowed eyes', '戴上兜帽（神秘遮颜）', '兜帽遮面', 'outfit_part', '领口结构',
    '把深色兜帽拉到额前投下阴影，神秘感与危险感瞬间拉满。', '午夜神秘访客、刺客、隐藏身份的贵客。', '提醒保留下巴与微光眼眸，免得兜帽里一团黑。', '戴着深色兜帽、帽檐在眉宇间投下神秘阴影');
  add('part_bow_ribbon', 'oversized satin bow, ribbon tie', '缎面大蝴蝶结', '领口蝴蝶结|腰后蝴蝶结', 'outfit_part', '装饰细节',
    '光滑缎带打出的饱满蝴蝶结，常置于领口、发间或围裙腰后。', '维多利亚衬衫、洛丽塔、复古女侍者。', '写清位置和颜色，否则 AI 可能满身乱贴蝴蝶结。', '领口系着一枚饱满垂坠的丝滑缎面蝴蝶结');

  // ===== 7. 鞋袜与配饰 (accessory) =====
  add('acc_garter_thighhighs', 'garter belt, thighhighs, over-the-knee socks', '吊袜带与过膝袜', '绝对领域|吊带袜|长筒袜', 'accessory', '鞋袜',
    '大腿中部饰有系带扣环连接过膝长筒袜的复古穿法，二次元与哥特穿搭经典细节。', '哥特洛丽塔、维多利亚女仆、高开叉长裙内搭。', '只在全身或牛仔镜头可见；写清袜子颜色（如哑光黑/象牙白）。', '复古精致的吊袜带搭配哑光过膝长筒袜', { outfitImg: 'garter_thighhighs.webp' });
  add('acc_opera_gloves', 'opera gloves, elbow-length satin gloves', '歌剧长手套（过肘手套）', '丝绸长手套|礼服手套', 'accessory', '手部配饰',
    '长度超过手肘、贴合手臂曲线的丝绸或丝绒长手套，高贵优雅感瞬间拉满。', '晚礼服、贵族大小姐、无袖/分体袖搭配、神秘魔术师。', '配长袖衣服会互相盖住，搭无袖、泡泡袖或露肩装最绝。', '贴合手臂、长度过肘的优雅深色丝绸歌剧长手套', { outfitImg: 'opera_gloves.webp' });
  add('acc_bracer', 'leather arm bracer, metal vambrace', '护臂 / 臂甲', '皮革护腕|冒险者护臂', 'accessory', '手部配饰',
    '绑在小臂上的做旧皮革或雕花金属护具，实用帅气、充满冒险战斗感。', '地牢采购猎人、弓箭手、女骑士、肉鸽战力雇员。', '配合挽起的衬衫袖口一起画，层次感特别帅。', '绑缚在小臂上的做旧皮革与金属铆钉奇幻护臂', { outfitImg: 'bracer.webp' });
  add('acc_mary_janes', 'mary janes, strapped vintage shoes', '玛丽珍鞋', '搭扣圆头鞋|复古娃娃鞋', 'accessory', '鞋袜',
    '圆润包头、脚背横跨一条或多条金属扣绊带的复古低跟/粗跟皮鞋。', '洛丽塔、复古女仆、学院风、田园少女全身立绘。', '配白色蕾丝短袜或过膝袜是教科书级搭配。', '带有金属搭扣绊带的复古亮面圆头玛丽珍鞋', { outfitImg: 'mary_janes.webp' });
  add('acc_witch_hat', 'witch hat, wide-brimmed pointed hat', '宽檐尖顶魔女帽', '巫师帽|女巫帽', 'accessory', '头饰帽类',
    '标志性宽大波浪帽檐配微弯尖顶，帽身常绕缎带、扣环或干花药草。', '奇幻魔女、炼金店长、神秘占卜师。', '帽檐很宽很占画面上方空间，记得留足头顶构图余量。', '帽身缠绕缎带与银扣的经典宽檐尖顶魔女帽', { outfitImg: 'witch_hat.webp' });
  add('acc_choker', 'lace choker, velvet neck ribbon with pendant', '颈环（Choker）', '项圈|蕾丝颈带', 'accessory', '颈饰耳饰',
    '紧贴脖颈的丝绒或蕾丝细带，正中常缀一颗宝石、银环或小十字架。', '方领、一字肩等露锁骨衣服的点睛之笔，哥特风最常用。', '高领或拉夫领衣服别再叠加颈环，会完全挡住。', '紧贴颈部、中央镶嵌暗红宝石的复古丝绒蕾丝颈环', { outfitImg: 'choker_monocle.webp' });
  add('acc_monocle', 'gold monocle with chain', '带链金色单边眼镜', '单片眼镜|贵族眼镜', 'accessory', '面部配饰',
    '夹在单侧眼眶上的复古金属圆镜片，垂落一条纤细金链连至衣领，优雅腹黑感爆棚。', '贵族绅士、精明账房、蒸汽朋克炼金学者。', '一定写清只戴单边且带细链，避免被画成普通双框眼镜。', '右眼佩戴复古金色单边眼镜，垂落纤细金属镜链', { outfitImg: 'choker_monocle.webp' });
  add('acc_leg_garter', 'single leg garter, thigh strap', '单侧腿环', '大腿环|皮质腿带', 'accessory', '鞋袜',
    '单独系在一侧大腿上的皮革或蕾丝细环，有时挂小药瓶或匕首。', '冒险女猎人、高开叉裙、酷飒二次元角色。', '单边不对称比两边都戴更时髦有设计感。', '单侧大腿系着带金属扣环的复古皮革腿环');
  add('acc_laceup_boots', 'knee-high lace-up leather boots', '绑带过膝/及膝皮靴', '长筒绑带靴|骑士靴', 'accessory', '鞋袜',
    '前侧一整排交叉绑带的硬挺皮革长靴，飒爽帅气且拉长腿线。', '猎人、骑士、蒸汽朋克、奇幻冒险者全身像。', '写清“做旧深棕或哑光黑皮革”更有质感。', '前排交叉绑带的硬挺做旧皮革及膝长靴');
  add('acc_fingerless_gloves', 'fingerless leather gloves', '露指皮革手套', '半指手套', 'accessory', '手部配饰',
    '遮住手掌与手背但露出手指关节的干练手套，方便握武器或做精细操作。', '猎人、刺客、炼金学徒、酷飒厨师。', '画手部细节时能有效让手看起来更帅更有层次。', '利落干练的深色做旧露指皮革手套');
  add('acc_beret', 'wool beret, tilted artist beret', '斜戴贝雷帽', '画家帽|复古软帽', 'accessory', '头饰帽类',
    '柔软无檐圆顶毛呢帽，微微斜扣在一侧头顶，文艺复古又俏皮。', '温柔店员、文艺少女、烘焙师、旅人。', '帽边别一枚小徽章或胸针立刻提升精致度。', '微微斜戴在一侧、别着小金属徽章的复古毛呢贝雷帽');
  add('acc_veil_mini', 'black lace mini veil, fascinator hat', '蕾丝小礼帽与半透面纱', '哥特头纱|网纱礼帽', 'accessory', '头饰帽类',
    '迷你礼帽斜扣发间并垂落半透明黑网纱轻遮眉眼，神秘贵气拉满。', '维多利亚贵妇、午夜神秘女客、哥特风格。', '注明半透明网纱不遮挡五官清晰度。', '斜戴精致蕾丝迷你礼帽，半透明黑网纱轻拂眉梢');
  add('acc_pocket_watch', 'antique brass pocket watch on chain', '复古黄铜怀表', '挂链怀表', 'accessory', '随身挂饰',
    '垂挂在马甲口袋或腰带上的雕花金属怀表，时间与古典仪式感极强。', '餐厅执事、蒸汽朋克、精密学者。', '很小但极显品位，适合半身/牛仔镜头。', '腰间垂挂着一枚雕花复古黄铜链条怀表');
  add('acc_belt_pouches', 'leather utility belt with pouches and vials', '多口袋皮革腰包与药瓶挂带', '工具腰带|冒险腰包', 'accessory', '随身挂饰',
    '挂着皮质小包、绳索、小刀或草药瓶的功能性腰带，生活感与冒险感神器。', '采购猎人、炼金师、采摘食材角色。', '写具体挂 2~3 样东西，避免变成一堆辨认不清的杂物。', '腰间系着挂有皮革小包与小玻璃瓶的实用冒险腰带');
  add('acc_bandages', 'wrapped arm bandages, gauze', '缠绕绷带', '战损绷带|缠手布', 'accessory', '手部配饰',
    '整齐或略显凌乱缠绕在小臂、手掌或颈侧的布质绷带，战损与神秘感十足。', '刚从地牢归来的猎人、暗黑病娇、神秘异客。', '配一两处轻微旧血迹或灰尘更有故事感。', '小臂缠绕着略带磨损质感的复古亚麻绷带');
  add('acc_lantern_prop', 'holding glowing vintage brass lantern', '手提发光复古提灯', '马灯|魔法提灯', 'accessory', '随身挂饰',
    '复古金属玻璃提灯，内含暖黄烛火或冷青魔法萤火，既是道具又是绝佳光源。', '午夜黑潮引路人、雾葬橡林探险者。', '灯火颜色可直接照亮人物脸侧和衣襟，光影氛围秒杀平光！', '手中提着一盏散发温暖微光的复古黄铜玻璃提灯');
  add('acc_earrings_drop', 'ornate drop earrings, crescent moon earrings', '弯月/宝石垂坠耳饰', '长耳坠|新月耳环', 'accessory', '颈饰耳饰',
    '细长垂坠的新月或水滴宝石耳环，契合塞勒涅月神主题且修饰下颌线。', '短发、盘发或侧分露耳角色特写/半身像。', '长发全遮耳时看不到，要写明发丝拨至耳后。', '耳畔摇曳着精致的银质新月宝石垂坠耳饰');
  add('acc_goggles_head', 'brass goggles resting on forehead or hat', '额前复古护目镜', '蒸汽护目镜|防风镜', 'accessory', '头饰帽类',
    '金属圆框配皮革绑带的护目镜，推在额头或帽檐上，元气工匠味十足。', '炼金工坊学徒、机械师、蒸汽朋克冒险者。', '推在额头上不遮眼睛，比直接戴眼里好看得多。', '额前推戴着一副皮革绑带复古黄铜护目镜');
  add('acc_fishnet', 'subtle fishnet stockings', '细网格丝袜', '渔网袜', 'accessory', '鞋袜',
    '菱形细网眼袜，叠穿在暗黑哥特裙或长靴内侧极具层次感。', '暗黑摇滚、魅惑异族、哥特穿搭。', '写细密小网眼更精致，粗网眼容易显俗气。', '搭配细密低调的黑色网格袜');
  add('acc_scarf_cozy', 'thick knitted scarf, draped shawl', '厚实流苏围巾/披帛', '粗针围巾|长披肩', 'accessory', '领口配饰',
    '松软绕颈并垂落长流苏的针织围巾或轻柔披帛，增加温暖感与飘逸动态。', '冬日旅人、温柔角色、平衡单薄上衣。', '围巾会完全遮住衣领设计，有漂亮领口时慎用。', '颈间松软缠绕着带有流苏的温暖复古长围巾');

  // ===== 8. 服装材质与纹样 (material) =====
  add('mat_velvet', 'rich matte velvet fabric', '丝绒 / 天鹅绒质感', '天鹅绒|绒面布料', 'material', '布料材质',
    '带有细腻柔光绒毛与深沉阴影过渡的奢华布料，暗红、墨绿、深紫表现力极强。', '维多利亚礼服、哥特外套、贵宾斗篷。', '不要加 glossy 亮面词，丝绒高级感在于柔光哑面。', '触感细腻、泛着柔和绒光的深色天鹅绒布料');
  add('mat_linen', 'matte woven linen, rough cotton', '哑光粗纺棉麻', '亚麻布|朴实布料', 'material', '布料材质',
    '纹理清晰、毫无塑料反光的自然亚麻布料，充满中世纪生活与烟火气息。', '厨师围裙、中世纪束腰外衣、田园少女衬衫。', '非常适合降像素压色，色彩干净不脏。', '纹理质朴、柔和哑光的天然棉麻织物');
  add('mat_leather', 'weathered distressed leather, stitched leather', '做旧缝线皮革', '复古皮质|磨砂皮', 'material', '布料材质',
    '边缘略有磨白、带明线针脚的哑光旧皮革，硬朗耐看绝不廉价。', '猎人护臂、腰带、长靴、炼金挂包。', '避免写 shiny latex 变成紧身反光橡胶衣。', '带有细密车缝线与岁月磨损痕迹的做旧哑光皮革');
  add('mat_lace', 'intricate sheer lace, delicate eyelet lace', '镂空精致蕾丝', '花边蕾丝|透肤蕾丝', 'material', '布料材质',
    '如蛛网花卉般细腻镂空的织物，常用于领口、袖边、手套或头纱。', '哥特洛丽塔、维多利亚衬衫、优雅女客。', '远景会糊成杂点，半身或特写最出彩。', '花纹细腻精致的半透明镂空蕾丝材质');
  add('mat_silk', 'lustrous flowing silk satin', '流光丝绸缎面', '真丝|缎面布料', 'material', '布料材质',
    '轻盈垂坠、随褶皱泛起细腻柔滑光泽的高级丝织品。', '歌剧长手套、晚礼服、改良旗袍、贵族领结。', '高光柔和即可，别画成金属锡纸。', '轻盈垂坠、泛着细腻珍珠光泽的丝绸缎面');
  add('mat_jacquard', 'subtle jacquard floral brocade pattern', '同色暗纹提花织锦', '暗纹提花|复古花纹', 'material', '纹样工艺',
    '在深色布料上织出同色系微光暗花，近看极尽华贵、远看干净不乱。', '贵族燕尾服、马甲、法师长袍、旗袍。', '比大红大绿印花高级十倍，且压进 69 色板极其友好！', '布料表面织有低调奢华的同色系复古花卉暗纹提花');
  add('mat_gold_embroidery', 'delicate gold thread embroidery along hems', '金线刺绣滚边', '刺绣金边|符文刺绣', 'material', '纹样工艺',
    '沿袖口、衣领、裙摆走一圈纤细复古金线刺绣，瞬间拉高角色阶层。', '法师袍、贵族礼服、月神餐馆高阶服装。', '只绣在边缘滚边处最耐看，别糊满全身。', '衣缘与袖口缀有精致典雅的暗金丝线刺绣滚边');
  add('mat_tartan', 'classic dark tartan plaid pattern', '复古暗格纹（苏格兰格）', '格纹|格子布', 'material', '纹样工艺',
    '沉稳的深红/墨绿/藏青交叉格纹，学院感与复古英伦味十足。', '百褶裙、马甲、围巾、侦探斗篷内衬。', '格纹线条别太细密，方便后续降像素不产生摩尔纹。', '沉稳复古的暗色调经典苏格兰格纹布料');
  add('mat_brass', 'aged antique brass hardware', '做旧古铜/黄铜五金', '古铜金属|做旧金扣', 'material', '金属装饰',
    '带温润岁月包浆的哑光暗黄铜，比亮闪闪土豪金耐看得多。', '搭扣、纽扣、怀表、护目镜、提灯。', '奇幻与蒸汽朋克百搭金属质感。', '带有温润复古包浆的做旧古铜色金属配件');
  add('mat_weathered', 'battle-worn frayed hems, subtle dirt smudges', '战损磨损与做旧边缘', '微破损|风尘仆仆', 'material', '纹样工艺',
    '衣角轻微磨毛、皮具划痕与点点泥尘，瞬间赋予角色刚出完任务的故事感。', '地牢采购归来的猎人、历经沧桑的老厨师。', '适度点缀即可，写太重会像乞丐装。', '衣摆边缘略带风尘磨损与实战划痕的做旧质感');

  window.PROMPT_CURATED_PARTS.push(items);
})();
