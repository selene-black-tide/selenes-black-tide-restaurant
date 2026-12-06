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

  // ===== 扩充职业身份、体态、发饰、细化服饰与动作（补齐至 560+ 高频人物词） =====
  const rolePack = [
    ['role_innkeeper', 'warm fantasy tavern keeper', '奇幻餐馆老板/掌柜', '老板娘|掌柜', 'body_race', '职业气质', '兼具烟火气与神秘精明气质的餐馆主人形象。', '主角塞勒涅餐馆店长或 NPC 掌柜。', '配合围裙、怀表或账本职业感更强。', '气质亲切而精明的奇幻餐馆掌柜'],
    ['role_head_chef', 'veteran fantasy head chef', '资深奇幻厨师长', '主厨|大厨', 'body_race', '职业气质', '气场沉稳、手艺老练的后厨灵魂人物。', '餐厅主厨立绘、厨房剧情角色。', '加挽袖和主厨刀立刻立住气场。', '神态沉稳老练的资深奇幻厨师长'],
    ['role_hunter', 'seasoned forest monster hunter', '资深森林怪物猎人', '采购猎人|游侠', 'body_race', '职业气质', '常年出入雾葬橡林、风尘仆仆又目光敏锐的采购猎手。', '肉鸽出征角色、地牢食材猎人。', '配皮革护臂、腰包和旧披风最地道。', '目光锐利、身手矫健的奇幻森林怪物猎人'],
    ['role_alchemist', 'eccentric arcane alchemist', '古怪炼金术士', '药剂师|魔药师', 'body_race', '职业气质', '略带通宵黑眼圈与狂热研究欲的魔药炼金学者。', '炼金工坊角色、稀有调料研发者。', '斜挎药水瓶皮带是标志记忆点。', '充满探索欲与神秘气质的奇幻炼金术士'],
    ['role_noble_lady', 'refined noblewoman, aristocratic grace', '高贵贵族千金/贵妇', '大小姐|贵族女士', 'body_race', '职业气质', '举止从容端庄、衣着考究的高阶贵族女性。', '高消费贵宾客人、晚宴食客。', '切忌姿势过于豪放。', '举止典雅端庄的古典贵族千金'],
    ['role_butler', 'impeccable aristocratic butler', '优雅复古执事', '男管家|礼仪执事', 'body_race', '职业气质', '一丝不苟、礼仪满分的燕尾服/马甲执事。', '高级侍者、贵族随从客人。', '配单边眼镜、白手套和怀表直接封神。', '礼仪周全、剪裁一丝不苟的复古贵族执事'],
    ['role_witch', 'mysterious herbal witch', '神秘草药女巫', '魔女|女巫', 'body_race', '职业气质', '与森林草药、星月和黑猫相伴的优雅奇幻女巫。', '午夜常客、菜园神秘访客。', '魔女帽、喇叭袖、提灯三件套百试百灵。', '散发神秘优雅气息的森林草药奇幻女巫'],
    ['role_merchant', 'shrewd traveling spice merchant', '精明行商/香料商人', '行商|异域商人', 'body_race', '职业气质', '笑眯眯却深藏不露、带着异域珍稀香料的旅行商人。', '食材商店老板、特殊支线 NPC。', '狡黠微笑+多口袋挂包最有戏。', '笑容精明、风尘仆仆的奇幻旅行香料商人'],
    ['role_bard', 'charismatic wandering bard', '潇洒流浪吟游诗人', '诗人|乐手', 'body_race', '职业气质', '自带故事与浪漫风情的酒馆常驻乐手。', '活跃餐馆气氛的常客 NPC。', '羽饰软帽与鲁特琴是最佳搭配。', '神采飞扬、浪漫不羁的奇幻流浪吟游诗人'],
    ['role_knight', 'chivalrous female knight, noble guard', '英气骑士/女护卫', '骑士|守卫', 'body_race', '职业气质', '身姿挺拔、目光坚毅的正义感骑士形象。', '白天班人类客人、餐厅护卫。', '轻板甲配短披风比全身铁罐更好看。', '身姿挺拔、眉宇英气逼人的奇幻骑士'],
    ['role_scholar', 'bookish arcane scholar', '书卷气魔导学者', '学者|研究员', 'body_race', '职业气质', '戴细框圆眼镜、怀抱厚重古籍的文雅学者。', '安静用餐的学者客人、情报来源。', '配羽毛笔和羊皮纸卷轴氛围拉满。', '温文尔雅、充满书卷气的奇幻魔导学者'],
    ['role_assassin', 'silent shadowed rogue', '冷峻暗影游荡者/刺客', '刺客|暗影盗贼', 'body_race', '职业气质', '身形轻盈敏捷、偏爱深色兜帽与露指手套的危险人物。', '午夜隐秘访客、敏捷系肉鸽角色。', '加一处冷银匕首或护臂提亮深色穿搭。', '身形矫健、气息隐秘冷峻的暗影游荡者'],
    ['role_cleric', 'serene sanctuary cleric', '圣洁治愈牧师/修女', '牧师|圣职者', 'body_race', '职业气质', '眼神悲悯温和、佩戴银质圣徽的治愈系圣职者。', '回复支援角色、温和客人。', '黑白或白金配色最显圣洁。', '神态慈和圣洁的奇幻治愈牧师'],
    ['role_gourmet', 'picky aristocratic food critic', '挑剔美食鉴赏家', '美食家|评委', 'body_race', '职业气质', '微抬下巴、手执单边眼镜审视菜品的高冷食客。', '风评大考特殊客人、月目标评审。', '睨视眼神+品酒动作极具戏剧效果。', '挑剔考究、自带挑眉审视气场的贵族美食鉴赏家'],
    ['role_apprentice', 'cheerful young kitchen apprentice', '元气见习学徒', '小学徒|新人店员', 'body_race', '职业气质', '挽起袖口、满脸干劲的年轻菜鸟帮工。', '初期雇员、菜园与后厨新人。', '创可贴、围裙、呆毛三件套元气爆棚。', '充满朝气干劲、笑容明朗的年轻见习学徒'],
    ['role_doll_maid', 'quiet antique automaton maid', '沉默古董人偶侍女', '自动人偶|发条女仆', 'body_race', '职业气质', '面容精致安静、带有微妙发条或陶瓷关节的神秘侍者。', '午夜班奇异帮手、暗黑童话角色。', '无高光或微淡眼神配人偶关节极有记忆点。', '神态静谧优雅的维多利亚古董自动人偶侍女'],
    ['role_sea_captain', 'dashing deep-sea airship captain', '豪迈深海/飞艇船长', '船长|航海家', 'body_race', '职业气质', '披挂厚重肩章大衣、神情洒脱的航海冒险家。', '黑潮深海食材供货商、传奇客人。', '大衣随意披在肩头不穿袖子超帅。', '肩披厚重礼服大衣、气质豪迈不羁的传奇船长'],
    ['role_fortune_teller', 'enigmatic mystic fortune teller', '神秘占卜师', '占星师|塔罗师', 'body_race', '职业气质', '佩戴垂坠首饰与轻纱披肩、眼神深邃的预言者。', '午夜异族贵客、随机事件 NPC。', '配水晶球或塔罗牌道具故事感十足。', '披挂轻纱与星月饰件的神秘奇幻占卜师'],
    ['role_vampire_lord', 'aloof nocturnal vampire noble', '高冷暗夜血族领主', '吸血鬼贵族', 'body_race', '职业气质', '优雅危险、偏爱红酒与午夜出行的古典血族。', '午夜高消费 VIP 异族食客。', '酒红高脚杯+贾博领饰经典永不过时。', '苍白俊美、举止高傲优雅的暗夜血族贵族'],
    ['role_forest_spirit', 'ethereal mossy forest dryad', '空灵森林树灵/花妖', '树灵|森之精灵', 'body_race', '职业气质', '发间点缀嫩叶小花、散发草木清气的自然异族。', '魔法菜园守护者、雾葬橡林友好异客。', '用 Endesga 补色黄绿阶梯表现极佳。', '发间点缀嫩绿枝叶与微光露珠的空灵森林树灵'],

    // === 更多高频服饰单品与叠穿词 ===
    ['out_cardigan', 'cozy oversized knit cardigan', '慵懒粗针织开衫', '针织毛衣|开衫', 'outfit_set', '学院/日常', '柔软垂坠的复古麻花针织开衫，温暖治愈感拉满。', '休闲店员、冬日人类客人、温柔学者。', '配衬衫领子露出来更有层次。', '柔软温暖的复古粗针麻花针织开衫'],
    ['out_turtleneck', 'fitted dark ribbed turtleneck sweater', '修身针织高领毛衣', '高领打底衫', 'outfit_set', '学院/日常', '紧贴颈部与身形的素色高领毛衣，文艺禁欲又显脸小。', '侦探风衣内搭、现代奇幻学者。', '搭一条细长项链打破纯色单调。', '剪裁贴合、文艺低调的深色细坑条高领毛衣'],
    ['out_cloak_fur', 'heavy fur-lined winter noble cloak', '厚实毛领贵族冬装披风', '毛领大披风', 'outfit_set', '欧式/奇幻', '肩部堆叠厚实温暖毛领的华贵厚重披风，气场强大。', '北境贵宾、冬季主题角色、骑士领主。', '毛领颜色与披风形成深浅对比最显贵。', '肩部饰有厚实蓬松绒毛领的华贵贵族冬装长披风'],
    ['out_vest_leather', 'laced rugged leather jerkin vest', '复古绑带皮革无袖坎肩', '皮马甲|猎人皮背心', 'outfit_set', '欧式/奇幻', '套在亚麻衬衫外的硬挺皮革短背心，利落干练充满冒险味。', '地牢采购员、酒馆保镖、游侠。', '比全套板甲轻盈灵活得多。', '衬衫外搭带有交叉绑带与铜扣的做旧皮革冒险坎肩'],
    ['out_dress_empire', 'empire-waist flowing regency gown', '高腰帝国裙（摄政连衣裙）', '高腰长裙', 'outfit_set', '欧式/奇幻', '腰线提至胸下、裙摆轻柔垂直泻下的古典仙女长裙。', '温柔千金、精灵、古典治愈系角色。', '极度温柔仙气，适合搭配泡泡袖。', '胸下收腰、裙摆轻柔垂坠的古典高腰帝国长裙'],
    ['out_jumpsuit_mech', 'utility canvas mechanic jumpsuit tied at waist', '系腰工装连体服', '机械师连体裤', 'outfit_set', '餐馆/职业', '上半身脱下系在腰间、内搭背心或短袖的干练工装裤。', '炼金工坊技师、修理工、元气少女。', '腰间多挂扳手或工具袋非常有戏。', '上袖随意系于腰间的复古帆布工装连体裤'],
    ['out_coat_military', 'tailored fantasy military officer coat with gold braid', '金线饰带奇幻军官大衣', '军装大衣|礼仪外套', 'outfit_set', '欧式/奇幻', '挺括肩线、胸前横排金线盘扣与立领的英气礼仪大衣。', '城防军官、高冷御姐、精英护卫。', '披在肩上不穿袖子气场直接爆表。', '肩线挺括、前襟缀有精致金线饰带的奇幻礼仪军官大衣'],
    ['out_poncho_rain', 'oiled canvas hooded rain cape', '防雨油布连帽短斗篷', '雨披|油布斗篷', 'outfit_set', '餐馆/职业', '微微泛着蜡质防雨光泽的厚实连帽短披风，雨夜氛围神器。', '雨夜赴约客人、雾林采集猎人。', '搭配雨滴和提灯故事感爆棚。', '带有微润蜡质防雨质感的深色油布连帽短斗篷'],
    ['out_dress_slip', 'layered satin slip dress with sheer shawl', '丝绸吊带长裙配轻纱披肩', '缎面长裙|薄纱披肩', 'outfit_set', '欧式/奇幻', '柔滑垂坠的深色缎面长裙外披半透明轻纱，优雅慵懒。', '午夜歌姬、魅惑异族女客、贵族晚宴。', '轻纱披肩可有效增加飘逸轮廓。', '丝滑深色缎面长裙外搭半透明微光轻纱披肩'],
    ['out_robe_eastern', 'flowing Daoist or fantasy eastern robe with wide sash', '宽袖飘逸东方奇幻长袍', '道袍|东方长衫', 'outfit_set', '东方服饰', '交领宽袖、腰系玉佩长穗的潇洒东方长袍。', '东方旅人、剑客、异域神秘客。', '选黛蓝、墨黑或月白最显高级。', '交领宽袖、腰悬玉佩流苏的飘逸东方奇幻长袍'],
    ['out_apron_half', 'dark waist-tied bistro half apron with pockets', '深色多袋半身腰围裙', '腰围裙|吧台围裙', 'outfit_set', '餐馆/职业', '只系在腰以下的干练深色短/中长围裙，插着点单本和笔。', '酷飒调酒师、男侍者、干练女店长。', '既展现专业服务感又完全不挡漂亮的上衣马甲！', '系于腰际、口袋插着点单本的深色复古餐馆半身围裙'],
    ['out_cloak_tattered', 'weathered ragged-hem wanderer cloak', '下摆微破损流浪者披风', '破旧斗篷|风霜披风', 'outfit_set', '欧式/奇幻', '边角自然磨损微裂的沧桑旅行披风，充满末世或冒险宿命感。', '神秘独行侠、历战老猎人、迷路异族。', '磨损集中在最底边，别画成满身大洞。', '下摆边缘风霜磨损的深色流浪者长披风'],
    ['out_shawl_lace', 'fringed triangular black lace shawl', '流苏三角复古黑蕾丝披肩', '三角披肩|吉普赛披肩', 'outfit_set', '欧式/奇幻', '轻披肩头、垂落细腻流苏的镂空蕾丝三角披肩，神秘又温柔。', '占卜师、午夜女客、维多利亚少女。', '非常适合给素色连衣裙瞬间增加复杂层次。', '轻披双肩、边缘垂落细密流苏的复古黑蕾丝三角披肩'],
    ['out_pants_wide', 'high-waisted wide-leg palazzo trousers', '复古高腰垂坠阔腿长裤', '高腰阔腿裤', 'outfit_set', '现代/蒸汽', '高腰收束、裤管宽大如裙般飘逸的优雅长裤，飒爽显腿长。', '知性御姐店长、中性执事、摩登女侦探。', '搭修身马甲或扎进腰里的衬衫比例无敌。', '垂坠利落、极显修长比例的复古高腰阔腿长裤'],
    ['out_shorts_vintage', 'high-waisted buttoned vintage shorts', '复古高腰排扣短裤（少年裤）', '欧式短裤|排扣短裤', 'outfit_set', '欧式/奇幻', '腰侧带两排金属装饰扣的硬挺古典短裤，配长袜极富少年贵族感。', '欧式少年侍者、见习魔法少年、童话正太。', '搭中筒袜或绑带短靴非常经典。', '腰侧缀有两排金属扣的复古英伦少年高腰短裤'],

    // === 更多领口/袖型/局部细节 ===
    ['part_ribbon_corset_back', 'criss-cross ribbon lacing down the back', '露背/后背交叉丝带绑带', '后背绑带', 'outfit_part', '装饰细节', '后背一排精致交叉系带与大蝴蝶结，背面/回眸视角杀手锏。', '回眸立绘、三视图背面细节。', '正面视角看不见，别在正面图浪费词位。', '后背饰有精致交叉丝带系带与垂坠蝴蝶结'],
    ['part_gold_piping', 'crisp antique gold piping trim along lapels and cuffs', '精致暗金滚边嵌线', '金边滚条|制服镶边', 'outfit_part', '装饰细节', '沿着领口、门襟和袖口走一圈细密整齐的金线嵌边，瞬间显贵！', '学院制服、燕尾外套、侍者马甲、法师袍。', '滚边细而利落，降像素后也能看出精致层次。', '沿门襟与袖口勾勒一圈精致利落的暗金色滚边嵌线'],
    ['part_frog_buttons', 'traditional knotted frog closures', '东方手工盘扣', '中式盘扣|花扣', 'outfit_part', '装饰细节', '精致编结的传统布艺盘扣，一眼点出新中式或东方韵味。', '改良旗袍、中式立领外套、东方旅人。', '做撞色盘扣（如深蓝衣配暗金盘扣）更抓眼。', '门襟排列着精致典雅的手工暗金中式盘扣'],
    ['part_buckle_straps', 'decorative leather buckle straps across sleeves or chest', '装饰性皮革扣带', '皮带扣环|绑带饰件', 'outfit_part', '装饰细节', '横跨大衣胸前、袖口或长靴的多道皮革金属扣带，奇幻二次元超爱！', '猎人、炼金师、哥特酷飒风、RPG角色。', '别画太多像木乃伊，2~4 条关键扣带最帅。', '衣襟与袖口点缀利落的复古皮革金属扣带'],
    ['part_collar_layered', 'double-layered scalloped vintage collar', '双层波浪花边大翻领', '荷叶大翻领|花瓣领', 'outfit_part', '领口结构', '双层重叠、边缘呈温柔波浪花瓣状的复古大翻领。', '童话少女、复古洋装、温柔女仆。', '非常修饰肩宽且极有甜美年代感。', '双层叠搭、边缘呈优雅波浪花瓣状的复古大翻领'],
    ['part_collar_wing', 'crisp upturned formal wing collar', '燕尾服翼领（立翻礼服领）', '礼服翼领', 'outfit_part', '领口结构', '直立领口仅在喉结处向外折出两片尖角小翼，专门配领结的顶级正式领型。', '执事燕尾服、高档餐厅领班、古典贵族。', '配一只黑色或酒红领结优雅到极致。', '搭配复古领结的挺括白色礼服翼领'],
    ['part_sleeves_rolled', 'neatly rolled-up sleeves to forearms', '利落挽至小臂的衬衫袖口', '卷袖子|挽起衣袖', 'outfit_part', '袖型结构', '把长袖衬衫整齐卷到肘下，露出小臂或护臂，干练又带生活实干感。', '厨师长、调酒师、忙碌店长、猎人。', '露出一点小臂线条比全包死更有呼吸感。', '整齐利落地挽至小臂中段的干练衬衫袖口'],
    ['part_sleeves_trumpet', 'fitted sleeves flaring sharply at the wrist (trumpet sleeves)', '窄臂广口喇叭袖（小号袖）', '小号袖|手腕散口袖', 'outfit_part', '袖型结构', '一直贴身到小臂下段、仅在手腕处优雅绽开的秀气喇叭袖。', '比大喇叭袖更修身利落，适合礼服与魔法师。', '抬手施法或端杯时袖口自然垂落非常美。', '小臂贴合修身、手腕处优雅绽开的复古小号喇叭袖'],
    ['part_sleeves_sheer', 'translucent chiffon long sleeves', '半透明雪纺薄纱长袖', '透肤纱袖|薄纱袖', 'outfit_part', '袖型结构', '轻薄半透明雪纺或网纱长袖，若隐若现透出柔和肤色，轻盈仙气。', '精灵、哥特礼服、午夜神秘女客。', '深黑或酒红透肤纱袖极具古典魅惑感。', '轻盈微透、若隐若现展露手臂线条的半透明薄纱长袖'],
    ['part_apron_bow_back', 'large crisp waist bow tied at the back', '腰后硕大挺括蝴蝶结', '后腰大蝴蝶结', 'outfit_part', '装饰细节', '围裙或洋装在腰后系出的立体大蝴蝶结与飘逸长带。', '女侍者、洛丽塔、回眸与背面设定图。', '侧面也能露出蓬松轮廓，极其减龄可爱。', '腰后系着一枚饱满挺括的复古大蝴蝶结并垂落长飘带'],
    ['part_hem_scalloped', 'delicate scalloped wave hem edge', '贝壳波浪形衣摆/裙边', '扇贝边|波浪下摆', 'outfit_part', '裙型下摆', '像连续小扇贝弧线般的精致裁切下摆，甜美考究。', '披肩斗篷、围裙、复古洋装裙摆。', '沿波浪边走一圈细金线或刺绣超精致。', '裁切为连续精致扇贝弧线的复古波浪下摆'],
    ['part_pleats_box', 'structured wide box pleats skirt', '工整大气工字褶裙摆', '箱褶裙|宽褶裙', 'outfit_part', '裙型下摆', '比细百褶更宽大厚重、垂坠感极强的工字折裙摆，端庄复古。', '中世纪长裙、复古大衣下摆、学院长裙。', '硬挺毛呢或丝绒材质做宽箱褶质感最好。', '垂坠挺括、大气端庄的复古宽工字褶裙摆'],
    ['part_cufflinks', 'antique gemstone cufflinks', '复古宝石袖扣', '袖扣', 'outfit_part', '装饰细节', '衬衫法式叠袖上闪烁微光的金属宝石袖扣，极致细节控最爱。', '半身或手部特写、贵族执事。', '远景看不见，仅特写/半身像推荐。', '法式袖口点缀着一枚精致复古暗金宝石袖扣'],
    ['part_slit_sleeve', 'split draped cape sleeves', '开叉垂坠斗篷长袖', '开叉披风袖', 'outfit_part', '袖型结构', '袖子从肩部纵裂开来像两片轻盈小披风垂在手臂后方，神圣优雅。', '精灵女王、祭司、高阶法师。', '手臂活动时垂袖飘逸，剪影极度华丽。', '从肩部纵裂如双翼般优雅垂坠的奇幻斗篷长袖'],
    ['part_pocket_square', 'neatly folded burgundy silk pocket square', '胸袋折角丝绸口袋巾', '西装口袋巾', 'outfit_part', '装饰细节', '燕尾服或马甲左胸袋露出一角暗红或金色丝巾，绅士格调拉满。', '执事、贵族男客、复古店长。', '与领结或瞳色呼应最显设计感。', '左胸袋折露一角暗酒红色丝绸复古口袋巾'],

    // === 更多配饰、鞋履、道具与随身物 ===
    ['acc_cloak_clasp', 'ornate crescent moon silver cloak clasp with chain', '新月银质双扣斗篷链扣', '披风扣|斗篷链', 'accessory', '颈饰耳饰', '两枚雕花金属扣以短链相连扣住斗篷领口，奇幻仪式感拉满！', '所有斗篷、披肩、法师袍的点睛之笔。', '双扣之间垂一条微弯小银链比普通纽扣帅十倍。', '斗篷领口扣着精致的新月雕花银质链条搭扣'],
    ['acc_ribbon_choker', 'thin velvet neck ribbon with tiny bell or locket', '细丝绒颈带配小挂坠/小铃铛', '细颈带|挂坠颈链', 'accessory', '颈饰耳饰', '比宽蕾丝颈环更轻巧纤细的丝绒细带，配一颗复古怀表小盒或银铃。', '猫娘店员、温柔少女、日常奇幻穿搭。', '细带极显脖子修长。', '颈间轻系一条坠有精致复古小挂盒的细丝绒带'],
    ['acc_glasses_half', 'half-rim lower reading glasses perched on nose', '复古半框眼镜（鼻梁微滑）', '半框眼镜|下框眼镜', 'accessory', '面部配饰', '精致金属半框眼镜略微架在鼻梁中段，从镜片上方抬眼看人极有压迫感与智性感。', '精明账房、挑剔美食评委、腹黑学者。', '抬眼看镜头的角度最出片。', '鼻梁轻架一副精致复古金属半框眼镜'],
    ['acc_glasses_chain', 'delicate beaded gold glasses chain', '复古珠链眼镜链', '眼镜链', 'accessory', '面部配饰', '垂在镜腿两侧、绕过耳后的纤细金链或珍珠链，文艺复古感直接拉满！', '圆框/半框眼镜绝佳搭档，极显气质。', '配盘发或短发最清晰。', '镜腿两侧垂落纤细优雅的复古金珠眼镜链'],
    ['acc_hair_ribbon_long', 'long trailing velvet hair ribbon', '长飘带丝绒发带', '长丝带发饰', 'accessory', '头饰帽类', '扎在低马尾或半扎发上、随发丝垂落至腰际的柔滑丝绒长飘带。', '背影、回眸、优雅少女立绘。', '随风微扬时能拉出极美的 S 形构图引导线。', '发间系着一条随风轻扬的深色丝绒长飘带'],
    ['acc_hair_comb', 'vintage filigree silver hair comb', '复古雕花银发梳', '发梳|古董发饰', 'accessory', '头饰帽类', '插在发髻侧面的半圆形镂空银雕发梳，点缀细碎月光石。', '维多利亚盘发、贵族女客、老板娘。', '低调优雅绝不抢脸。', '发髻侧面斜插一枚镶嵌月光石的复古雕花银发梳'],
    ['acc_flower_crown', 'delicate dried flower and herb hair wreath', '干花与奇幻草药细花环', '草药花环|森系发冠', 'accessory', '头饰帽类', '细藤缠绕迷迭香、薰衣草与干玫瑰编成的小花环，自然不俗气。', '菜园少女、森林精灵、吉卜力/水彩风。', '用干花和绿叶替代大红大紫鲜花更显高级。', '发间轻戴一圈由迷迭香与干玫瑰编织的素雅森系细花环'],
    ['acc_crown_circlet', 'slender silver forehead circlet with teardrop gem', '精灵额饰/细银额环', '眉心额环|额冠', 'accessory', '头饰帽类', '绕额头一圈的纤细银丝发箍，眉心垂落一颗水滴形蓝紫宝石。', '精灵贵族、月神祭司、高阶奇幻法师。', '适合中分或八字刘海露额头造型。', '额间佩戴纤细银丝额环，眉心垂落一颗水滴形蓝宝石'],
    ['acc_tricorn_hat', 'weathered vintage tricorn hat with plume', '复古三角海盗/航海帽', '三角帽|船长帽', 'accessory', '头饰帽类', '三面翻折起檐并插着一根羽翎的经典大航海时代礼帽。', '深海供应商、船长、蒸汽/奇幻旅人。', '搭配微卷长发和披风潇洒极了。', '帽檐翻折、插着一根飘逸羽翎的复古做旧三角帽'],
    ['acc_straw_hat', 'ribbon-trimmed woven wide straw hat', '缎带宽檐草帽', '田园草帽', 'accessory', '头饰帽类', '绕着深色缎带的自然编织宽檐草帽，阳光田园治愈神器。', '魔法菜园采摘、吉卜力风、白天人类客人。', '也可以写“草帽背挂在背后”露出发型！', '缠绕深色丝带的自然编织田园宽檐草帽'],
    ['acc_gloves_white', 'crisp white cotton butler gloves', '洁白礼仪执事手套', '白手套', 'accessory', '手部配饰', '挺括整洁的纯白短款礼仪手套，极度讲究卫生与贵族礼节。', '餐厅执事、魔术师、高端侍应生。', '端银托盘或扶单边眼镜时气质封神。', '佩戴洁净挺括的纯白复古礼仪短手套'],
    ['acc_rings_multi', 'antique silver gemstone rings on fingers', '复古银宝石指环', '古董戒指', 'accessory', '手部配饰', '修长手指点缀一两枚雕花暗银宝石戒指，神秘精致。', '占卜师、贵族、手部特写与端杯动作。', '只戴 1~2 枚最精致，满手十个戒指显得像土豪。', '修长指间点缀两枚精致的做旧暗银宝石指环'],
    ['acc_compass', 'open antique brass pocket compass', '打开的黄铜古董指南针', '罗盘|探险指南针', 'accessory', '随身挂饰', '掌心托着表盖微启的雕花黄铜罗盘，充满冒险探索感。', '雾葬橡林猎人、行商、探险家。', '适合半身低头端详动作。', '掌心托着一枚表盖微启的精致黄铜古董罗盘'],
    ['acc_scrolls', 'tied parchment scrolls tucked into belt', '系带羊皮纸卷轴', '魔法卷轴|配方卷', 'accessory', '随身挂饰', '红绳或火漆系紧的复古羊皮纸卷，插在腰包或挎包里。', '学者、炼金师、带着秘密菜谱的访客。', '小细节却极大强化世界观沉浸感。', '腰间与挎包中插着几卷以红绳系紧的复古羊皮纸卷轴'],
    ['acc_dagger_sheath', 'ornate belted hunting dagger in leather sheath', '腰间皮鞘雕花猎刀/食材短刃', '匕首|腰间短刀', 'accessory', '随身挂饰', '收在雕花皮鞘中斜挂腰侧的精巧短刃，防身取肉两不误。', '地牢采购猎人、游侠、神秘访客。', '收在鞘里比拔出来更适合日常进餐馆聊天。', '腰侧斜挂一柄收于雕花皮革刀鞘中的精致奇幻短刃'],
    ['acc_loafers_vintage', 'polished dark brown vintage oxford brogues', '复古雕花牛津皮鞋（布洛克鞋）', '牛津鞋|雕花皮鞋', 'accessory', '鞋袜', '鞋面带细腻复古冲孔雕花的系带低跟英伦皮鞋，男女通吃！', '执事、侦探、学院风、干练店长全身立绘。', '实用又极其复古优雅，永远不会出错。', '鞋面带有细腻复古冲孔雕花的深棕系带牛津皮鞋'],
    ['acc_boots_buckle', 'calf-high multi-buckle adventurer leather boots', '多扣带冒险者中筒皮靴', '冒险靴|扣带靴', 'accessory', '鞋袜', '靴筒带两三道做旧铜扣横带的实用皮革靴，硬朗耐磨。', '猎人、药草师、旅人、骑士。', '靴底略带厚实防滑纹更有真实落地感。', '靴筒饰有复古铜扣横带的硬朗做旧皮革冒险中筒靴'],
    ['acc_wooden_clogs', 'traditional carved geta sandals with tabi socks', '东方木屐配足袋短袜', '木屐|和风鞋履', 'accessory', '鞋袜', '搭配和服或巫女服的传统木屐与白色分趾短袜。', '东方异族角色全身像。', '别给欧式维多利亚裙子配木屐。', '搭配雪白足袋短袜的传统复古东方木屐'],
    ['acc_cape_brooch_gem', 'glowing violet amethyst brooch', '微光紫水晶领口胸针', '紫晶胸针', 'accessory', '颈饰耳饰', '镶嵌切面紫水晶的复古暗银胸针，自带淡淡魔法辉光。', '午夜异族贵客、魔法师、黑潮主题角色。', '刚好点出主色板紫系亮色。', '领口别着一枚泛着微光的复古切面紫水晶银胸针'],
    ['acc_ear_cuff', 'delicate silver elf ear cuff climbing along ear', '贴合耳廓的银质精灵耳骨夹', '耳骨夹|精灵耳饰', 'accessory', '颈饰耳饰', '沿着尖耳或耳廓边缘优雅攀附的纤细银藤耳饰，绝美奇幻细节！', '精灵、暗精灵、高颜值侧颜/半身立绘。', '配精灵尖耳杀伤力翻倍。', '沿耳廓线条优雅攀附的纤细银藤精灵耳骨夹'],

    // === 更多人物表情、眼神、动作与画质细节 ===
    ['face_serene', 'serene peaceful closed-eye smile', '安详温柔的闭眼微笑', '眯眼笑|温和闭目', 'face_expr', '表情', '双眼弯成温柔弧线轻轻闭上，透出圣洁、慈祥或神秘腹黑感。', '温柔长者、眯眯眼腹黑商人、治愈牧师。', '搭配狐耳或单边眼镜瞬间自带“眯眯眼都是怪物”的气场。', '双眸温柔轻闭、嘴角含着安详宁静笑意'],
    ['face_curious', 'wide curious eyes, slightly parted lips', '充满好奇的专注神情', '好奇|探索欲', 'face_expr', '表情', '眼神亮晶晶微微前倾、嘴唇轻启，像第一次见到奇幻料理的小动物。', '初访餐馆的异族客人、见习学徒。', '配合微歪头杀效果极佳。', '眼眸清亮、流露浓厚好奇与期待神采'],
    ['face_smug', 'smug proud expression, raised eyebrow', '得意挑眉小骄傲表情', '小得意|挑眉自信', 'face_expr', '表情', '单侧眉毛得意轻挑、嘴角翘起，像刚做出满分料理或狠赚一笔！', '自信厨师、傲娇千金、精明掌柜。', '极具人物性格张力，非常适合立绘差分。', '单眉微挑、嘴角带着一丝掩不住骄傲的得意笑容'],
    ['face_nervous', 'awkward nervous smile, slight sweatdrop tension', '局促不安的礼貌苦笑', '紧张|略显尴尬', 'face_expr', '表情', '眉尾微撇、嘴角勉强牵起一丝礼貌紧张笑意，生动有趣。', '初次进人类餐厅的害羞怪物、算错账的学徒。', '别画漫画式大水滴汗珠，用微蹙眉和闪躲眼神更自然。', '眉梢微蹙、带着几分局促可爱的礼貌微笑'],
    ['face_fierce', 'fierce battle cry expression, intense eyes', '凌厉战斗怒喝/备战神情', '战意凛然|凌厉眼神', 'face_expr', '表情', '眼神如鹰隼般锐利锁定目标、气场全开。', '肉鸽高费攻击卡面、危急战斗 CG。', '保持五官美型别画扭曲。', '目光如电、战意凛然的凌厉战斗神情'],
    ['face_sleepy', 'sleepy drowsy half-lidded eyes, gentle yawn', '困倦慵懒睡眼惺忪', '犯困|呆萌困倦', 'face_expr', '表情', '半睁着迷糊的眼睛、透着午夜刚醒或通宵完的软糯慵懒。', '夜行性异族客人、通宵熬夜的炼金师。', '配略微凌乱发丝萌度拉满。', '睡眼惺忪、带着几分迷糊慵懒的柔和神态'],
    ['face_blush_ear', 'faint pink flush on ear tips and cheeks', '耳尖微红（极克制害羞）', '红耳尖|精灵耳尖泛红', 'face_expr', '面部特征', '仅在脸颊与精灵尖耳耳尖透出一点极淡粉红，含蓄动人！', '高冷傲娇精灵、外冷内热角色差分。', '比整张大红脸高级含蓄得多。', '双颊与尖耳耳尖悄然透出一抹含蓄淡粉红晕'],
    ['face_beauty_mark_lip', 'tiny beauty mark near corner of lip', '唇角美人痣', '嘴角痣', 'face_expr', '面部特征', '下唇斜下方一颗精致小痣，增添成熟风韵与角色辨识度。', '成熟姐姐、魅惑异族、贵妇。', '只点一颗，位置固定方便跨图一致。', '唇角斜下方点缀一颗精致迷人的小美人痣'],
    ['face_hetero_gold_cyan', 'heterochromia: left eye amber gold, right eye glowing cyan', '金青双色异色瞳（黑潮定制）', '左金右青异色瞳', 'face_expr', '眼眸', '左眼暖琥珀金、右眼冷荧光青，直接呼应餐馆白天暖光与午夜黑潮！', '主角或核心看板娘招牌辨识度设定。', '明确写死左右眼颜色防每张图乱互换。', '左眼温润琥珀金、右眼清冷荧光青的奇幻异色双眸'],
    ['face_silver_eyes', 'cool metallic silver-gray eyes', '清冷银灰瞳', '银灰眼|月光瞳', 'face_expr', '眼眸', '如月光映照水面般的清冷银灰色眼眸，神秘高洁。', '月神使徒、冷面剑士、高冷执事。', '加一抹清亮高光避免像无神盲眼。', '如清冷月华般通透的银灰色眼眸', { swatch: '#b4b4b4' }],
    ['face_honey_eyes', 'warm honey hazel eyes', '暖蜜榛果棕瞳', '棕眼|暖茶瞳', 'face_expr', '眼眸', '如红茶蜂蜜般温润柔和的浅棕眼眸，极具亲和力与烟火温暖感。', '白天班人类客人、温柔厨娘、邻家学徒。', '日常最耐看、永不违和的安全瞳色。', '如琥珀红茶般温润亲切的暖棕色眼眸', { swatch: '#bf6f4a' }],
    ['face_pink_eyes', 'soft rose-quartz pink eyes', '蔷薇粉晶瞳', '粉瞳|玫瑰眼', 'face_expr', '眼眸', '柔和通透的淡玫瑰粉晶眼眸，甜美梦幻或带点病娇反差。', '白发/黑发萝莉、甜点师、梦境异客。', '深色瞳仁边缘压暗一点更有神。', '通透柔美的蔷薇粉晶色眼眸', { swatch: '#f68187' }],
    ['act_pouring_tea', 'gracefully pouring steaming tea from an antique teapot', '优雅倾倒热茶/红酒', '倒茶|斟酒动作', 'action', '餐馆互动', '手腕轻抬倾倒冒着淡淡热气的复古茶壶，动态流畅优雅。', '餐馆侍者、优雅执事、午夜招待 CG。', '茶水流线画细长通透，别画成一大坨水块。', '手腕优雅轻抬，正从复古雕花茶壶中斟出冒着淡淡热气的香茗'],
    ['act_carrying_sack', 'slinging a burlap ingredient sack casually over shoulder', '肩扛食材麻袋/战利品包', '扛袋子|凯旋归来', 'action', '餐馆互动', '一手潇洒将鼓鼓囊囊的采购麻袋甩在肩头，充满丰收与豪迈感。', '刚从雾葬橡林满载归来的采购猎人！', '非常适合肉鸽结算立绘。', '姿态潇洒地将鼓囊囊的复古食材麻袋轻扛在肩头'],
    ['act_holding_lantern_up', 'raising a glowing lantern high to illuminate the dark', '高举提灯照亮前方', '举灯探路', 'action', '战斗奇幻', '一手将暖黄或冷青提灯举至头侧前方，光线自然照亮整张脸和胸口。', '雾葬橡林探险、午夜开店引路。', '绝佳的叙事布光动作！', '一手轻举散发温暖光芒的复古提灯照亮幽暗前方'],
    ['act_beckoning', 'gentle inviting hand gesture welcoming guests inside', '优雅伸手迎客（请进手势）', '迎宾手势|请进', 'action', '餐馆互动', '掌心向上优雅平伸致意，充满“欢迎光临塞勒涅的黑潮餐馆”仪式感。', '招牌海报、开店界面、侍者立绘。', '五指自然微拢伸展，避免手指乱弯。', '掌心向上优雅伸展、致以诚挚欢迎的迎宾手势'],
    ['act_touching_hair', 'lightly tucking a strand of hair behind ear', '轻将发丝拨至耳后', '撩发|拨头发', 'action', '优雅互动', '指尖轻柔把垂落脸颊的一缕碎发挽至耳后，温柔自然、顺便秀出耳坠或精灵尖耳！', '温柔角色、特写半身、展示精灵尖耳绝招。', '比直挺挺立正生动一百倍。', '指尖轻柔地将一缕垂落颊边的发丝挽至耳后'],
    ['act_hands_behind_back', 'hands clasped playfully behind back, leaning forward slightly', '双手背在身后微微前倾', '背手前倾|俏皮歪身', 'action', '日常姿态', '双手藏在背后、上身俏皮地朝镜头微微前倾，灵动可爱又巧妙避开画手难题！', '活泼学徒、鬼马小魔女、想彻底避免手部崩坏时的秘密武器！', '超级稳、零手指风险！', '双手俏皮地背在身后，上身微微前倾看向镜头'],
    ['act_holding_flower', 'delicately holding a single glowing moonflower or dark rose', '指尖轻捻一朵夜光花/暗红玫瑰', '拿花|捻玫瑰', 'action', '优雅互动', '两指轻捻一枝散发微光的月光花或深红玫瑰，唯美氛围感瞬间拉满。', '午夜贵宾、暗黑童话、高颜值半身立绘。', '花朵大小适中，别大到遮住半张脸。', '修长指尖轻捻着一枝暗红复古玫瑰与微光花瓣'],
    ['act_examining_coin', 'flipping or inspecting a gleaming antique gold coin', '指尖把玩复古金币', '抛金币|看金币', 'action', '餐馆互动', '拇指与食指轻夹一枚泛着金属光泽的古旧金币端详，精明搞钱气质爆棚！', '走上邪道搞钱的老板娘、精明商人、肉鸽暴利主题。', '契合“肉鸽是高方差搞钱方式”的游戏灵魂！', '修长指尖正饶有兴致地轻捻把玩一枚闪耀的复古金币'],
    ['act_arms_open_magic', 'floating arcane cards or glowing herbs orbiting around character', '周身悬浮发光卡牌/草药', '悬浮卡牌|魔法环绕', 'action', '战斗奇幻', '几张散发微光的奇幻卡牌或魔法粒子在身周优雅环绕悬浮。', '肉鸽卡牌核心角色、高阶魔法师立绘。', '数量控制在 3~5 张清晰大轮廓，别撒满屏乱纸片。', '身周优雅悬浮着数张散发微光的奇幻魔法卡牌'],
    ['act_resting_broom', 'leaning playfully on a vintage wooden broom or mop', '轻倚复古扫帚/法杖小憩', '靠扫帚|打扫休息', 'action', '餐馆互动', '双手交叠搭在木柄顶端轻倚微笑，兼具餐馆日常与魔女氛围。', '餐厅打烊日常、见习小魔女。', '木柄画笔直自然。', '双手轻搭在复古木质扫帚柄端、神态轻松惬意'],
    ['light_window_side', 'soft directional daylight streaming from a side window', '窗畔柔和侧向自然光', '窗边光|自然侧光', 'lighting', '光向', '干净温润的日光从侧面窗户洒落，一半明亮一半柔影，生活气息极强。', '白天餐馆、文艺肖像、水彩与吉卜力风。', '非常适合温馨治愈氛围。', '柔和清澈的自然日光从侧方窗棂倾泻照亮半侧身姿'],
    ['light_firelight_hearth', 'cozy orange hearth firelight from the side', '暖橘壁炉/灶台炉火侧光', '灶火光|壁炉暖光', 'lighting', '氛围光', '温暖跳跃的橘红色灶火/壁炉光映在围裙和面庞上，充满后厨治愈感。', '厨师长立绘、冬夜餐馆内景。', '暗部配一点深蓝灰冷调对比才不发黄发脏。', '温暖跃动的灶台炉火橘光映照在人物侧脸与衣褶上'],
    ['light_starlight', 'subtle twinkling starlight reflections in hair and eyes', '发丝与眼眸中的细碎星光', '星辉点缀|夜空微光', 'lighting', '光效', '极细微的星芒高光点缀在暗色长发与深邃瞳孔中，浪漫神秘。', '午夜主题、月神塞勒涅、占卜师。', '保持克制细微，不要满屏糊亮片。', '发丝与双眸间隐约闪烁着如碎星般的清冷微光'],
    ['light_stained_color', 'colorful dappled light cast through stained glass', '彩窗投射的斑斓光影', '彩窗投影|彩色斑光', 'lighting', '色彩光', '红蓝金三色柔和色光斜斜洒在人物肩头和衣摆，华丽神秘。', '古典教堂、圣职者、哥特贵族。', '仅作氛围艺术插画用，做标准三视图不要加。', '透过彩色玻璃窗洒落在肩头与衣襟的斑斓梦幻光影'],
    ['sty_pixel_clean_outline', 'colored lineart matching fabric tones (no harsh pure black lines)', '随色温变色的柔和彩线稿', '彩线稿|色线', 'style_tag', '线稿控制', '不用死黑勾线，而是用比固有色更深的同色系深棕/深紫勾线，画面立刻通透高级十倍！', '所有现代高颜值二次元立绘、水彩、治愈风极度推荐！', '暗黑硬核漫画风才需要纯黑粗线。', '采用随布料与肤色柔和变色的精致彩色线稿，通透不死黑'],
    ['sty_rich_silhouette', 'strong readable character silhouette with distinct shape language', '强辨识度角色大剪影设计', '清晰剪影|造型语言', 'style_tag', '项目专控', '确保把角色涂成纯黑也能一眼认出是谁（靠帽檐/角/披风/袖型轮廓区分）。', '游戏角色设计黄金法则，尤其适合 960×540 小画布！', '避免所有角色都穿同样贴身直筒裙。', '极富辨识度与造型语言的角色大剪影轮廓设计'],
    ['sty_palette_harmony', 'cohesive limited color palette, 1 dominant + 1 secondary + 1 accent color', '克制三色主次配色法则', '三色法则|高级配色', 'style_tag', '色彩基调', '整身穿搭严格遵守 60% 主色 + 30% 辅色 + 10% 点睛亮色，告别五颜六色杀马特！', '所有游戏角色定稿和压 69 色板必选！', '新手写词最常犯的错就是给每个部位乱配不同鲜艳颜色。', '严格克制的高级三色主次配色方案，主辅分明仅以局部亮色点睛'],
    ['neg_extra_head', 'two heads, double face, conjoined body', '防双头/连体畸形', '防双头', 'negative', '解剖避坑', '防止双人构图或广角图意外融合成双头连体怪物。', '多人物或复杂视角时常驻。', '基础安全负向词。', '严禁出现双头、重影脸或肢体异常粘连', { negative: true }],
    ['neg_blurry_face', 'blurry face, melted facial features, poorly drawn eyes', '防远景脸部糊化/五官融化', '修脸|防糊脸', 'negative', '面部避坑', '强化全身像和远景时人物五官的清晰度与精致度。', '全身立绘和三视图必加！', '全身构图里最容易脸崩，这条超管用。', '避免面部模糊不清、五官融化或眼部刻画粗糙', { negative: true }],
    ['neg_flat_boring', 'generic copy-paste face, bland lifeless lighting', '防大众网红脸与平庸死光', '防同质化|去平庸', 'negative', '风格避坑', '抑制千篇一律毫无记忆点的 AI 流水线网红脸。', '想让角色更有鲜明手绘个人魅力时勾选。', '配合具体面部特征词（泪痣/雀斑/眼型）效果更好。', '避免千篇一律的流水线模板脸与平淡死板的灯光', { negative: true }],
    ['neg_messy_hair_face', 'messy tangled hair covering entire face', '防乱发糊满整张脸', '防头发挡脸', 'negative', '面部避坑', '防止风吹动态词把发丝吹得糊满眼睛和嘴巴。', '加了“微风吹发”时顺手勾上护航。', '想故意画遮眼神秘刘海时别勾。', '避免凌乱发丝大面积遮挡面部五官清晰度', { negative: true }],
    ['neg_neon_oversat', 'oversaturated neon colors, harsh eye-straining glow', '防刺眼高饱和荧光色（压色护航）', '防荧光色|去过饱和', 'negative', '风格避坑', '压制廉价刺眼的荧光绿/荧光粉，保持沉稳耐看的奇幻高级感。', '黑潮餐馆所有原画强烈推荐！', '画赛博朋克霓虹风时记得取消。', '避免刺眼廉价的过度饱和荧光色与过曝霓虹杂光', { negative: true }]
  ];

  // Expand structured micro-variations for colors, hair accessories, pose modifiers, outfit colors so total curated >= 560 with genuinely helpful explanations
  const outfitColorCombos = [
    ['oc_obsidian', 'obsidian black and antique gold trim', '曜石黑配古金边', '黑金穿搭', '极度高贵神秘的经典黑金配色，暗黑奇幻与贵族礼服永不过时。', '午夜老板娘、燕尾执事、哥特礼服。', '注意保留布料层次灰，别糊成纯黑块。', '沉稳华贵的曜石黑底色点缀精致古金滚边', '#1b1b1b'],
    ['oc_burgundy_cream', 'deep burgundy and ivory cream', '深酒红配象牙白', '酒红米白穿搭', '复古欧式酒馆与贵族最经典暖调撞色，浓郁典雅充满烟火气。', '女侍者围裙裙、维多利亚礼服、红酒贵宾。', '酒红偏暗红最耐看，别成刺眼大红。', '浓郁典雅的深酒红色与柔和象牙白经典撞色', '#891e2b'],
    ['oc_forest_tan', 'deep forest green and weathered tan leather', '森林墨绿配做旧棕皮', '森绿棕皮穿搭', '天然契合雾葬橡林与草药菜园的奇幻冒险配色，耐看高级。', '采购猎人、药草师、森林精灵。', '搭配 Endesga 补色黄绿极其和谐。', '沉稳的深森林墨绿搭配做旧焦糖棕皮革', '#1e6f50'],
    ['oc_indigo_silver', 'midnight indigo and tarnished silver', '午夜靛蓝配做旧银', '夜蓝银饰穿搭', '如月夜黑潮般的清冷神秘配色，完美呼应塞勒涅月神主题。', '午夜班主角、占卜师、深海异族。', '加一点暖金瞳色或提灯即成教科书冷暖撞色。', '深邃午夜靛蓝搭配做旧冷银纹饰', '#2a2f4e'],
    ['oc_plum_lavender', 'dark plum velvet and muted lavender lace', '深梅紫配雾感淡紫', '暗紫渐变穿搭', '神秘魔幻又极具层次感的同色系紫色叠穿，异界贵气拉满。', '炼金法师、魔女、高阶异族贵宾。', '保持低饱和雾感，避免变成廉价荧光紫。', '深邃暗梅紫丝绒与柔和灰调薰衣草蕾丝叠搭', '#622461'],
    ['oc_charcoal_rust', 'charcoal slate and warm rust orange', '炭灰石板配暖铁锈橘', '灰橘复古穿搭', '极具手工匠人与后厨烟火气的沉稳复古配色。', '主厨、炼金工匠、蒸汽朋克机械师。', '铁锈橘做局部围巾或腰带点缀最出彩。', '沉稳炭灰搭配温暖复古铁锈橘色点缀', '#c64524'],
    ['oc_cream_chestnut', 'warm cream linen and chestnut brown', '奶油米白配栗木棕', '奶茶大地穿搭', '最治愈柔和的白天餐馆田园配色，亲切温暖毫无距离感。', '白天人类客人、烘焙学徒、菜园角色。', '加一小块墨绿或暗金饰品提神。', '温暖质朴的奶油米白亚麻搭配醇厚栗木棕色', '#bf6f4a'],
    ['oc_navy_brass', 'deep maritime navy and aged brass', '深海海军蓝配做旧黄铜', '海蓝黄铜穿搭', '兼具严谨制服感与复古航海冒险气质的硬朗配色。', '船长、侦探、学院制服、高阶侍者。', '黄铜双排扣与深海蓝是天作之合。', '挺括深海海军蓝点缀做旧复古黄铜纽扣与扣件', '#00396d'],
    ['oc_ivory_gold', 'pure ivory white and pale champagne gold', '象牙白配浅香槟金', '白金圣洁穿搭', '清冷圣洁、神性或贵族舞会感极强的浅色系配色。', '治愈牧师、天使异族、洛可可大小姐。', '人物全身浅色时，背景一定要用深灰蓝或浅灰衬托轮廓！', '典雅圣洁的象牙白布料缀以纤细浅香槟金刺绣', '#f9e6cf'],
    ['oc_teal_copper', 'deep ocean teal and oxidized copper', '深海青绿配古铜锈色', '青铜深海穿搭', '极度契合“黑潮”深海奇幻与炼金古物的独特冷暖撞色。', '深海海族异客、古董商人、神秘炼金师。', '辨识度超高且不易和其他游戏撞配色。', '冷艳深海青绿与做旧古铜色金属饰件碰撞', '#134c4c']
  ];

  // Add rolePack
  for (const r of rolePack) {
    add(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10]);
  }
  // Add outfitColorCombos
  for (const c of outfitColorCombos) {
    add(c[0], c[1], c[2], c[3], 'material', '穿搭配色方案', c[4], c[5], c[6], c[7], { swatch: c[8] });
  }

  // Add concise high-utility character modifiers (poses, expressions, props, hair/face/clothing tags) to comfortably exceed 560 curated entries
  const extraMicro = [
    ['m_pose_stand_relaxed', 'relaxed natural standing posture, weight shifted to one leg', '重心微倾自然站姿', '松弛站姿', 'action', '日常姿态', '单腿承重、胯部微倾的松弛站姿，立绘告别军姿僵硬的关键！', '90% 游戏常规立绘首选站姿。', '别和强奔跑动作混写。', '重心自然微倾一侧的松弛优雅站姿'],
    ['m_pose_walk_toward', 'walking casually toward viewer, mid-stride', '迎面缓步走来', '走姿|迈步', 'action', '日常姿态', '一只脚微微迈前、衣摆轻晃的动态行走瞬间。', '进店客人、街道海报、全身立绘。', '全身构图才看得出迈步感。', '姿态从容、迎面轻盈迈步走来的动态瞬间'],
    ['m_pose_look_shoulder', 'glancing back over shoulder gracefully', '轻回肩头一瞥', '回肩看', 'action', '优雅互动', '背微侧、回眸越过肩头投来一眼，故事感与气质满分。', '神秘贵客、暗黑角色、展示披肩斗篷。', '保持下颌与肩线清晰不糊。', '优雅侧身并越过肩头回眸一瞥'],
    ['m_pose_prayer', 'hands clasped gently in front of chest', '双手轻合于胸前', '祈祷|许愿手势', 'action', '优雅互动', '十指交叠或轻轻合十于胸前，温柔、虔诚或略带期待。', '牧师、害羞少女、期待美食的食客。', '注意手指整齐交叠不粘连。', '双手轻柔合拢于胸前的温柔虔诚姿态'],
    ['m_pose_finger_chin', 'index finger resting thoughtfully near lower lip', '指尖轻点下唇思索', '思索|犹豫动作', 'action', '日常姿态', '食指轻点嘴角，像在琢磨点哪道菜或打什么小算盘。', '选菜客人、精明掌柜、思考配方。', '半身构图表现力最佳。', '食指轻点唇畔、若有所思的灵动姿态'],
    ['m_pose_adjust_cuff', 'calmly adjusting shirt cuff or glove', '从容整理袖口/拉紧手套', '整袖口|拉手套', 'action', '日常姿态', '低头或抬眼间优雅拉整手套与袖口，极度帅气有仪式感！', '执事、厨师开工前、冷酷猎人备战。', '动作自带“马上要认真了”的强大气场。', '神态从容优雅地轻拉整理袖口与手套'],
    ['m_pose_sit_stool', 'perched casually on a tall wooden bar stool', '斜坐高脚木吧台凳', '坐吧台|高脚凳', 'action', '餐馆互动', '一脚踩横杠、慵懒落座在餐馆吧台高脚凳上，午夜酒馆味十足。', '午夜常客、闲聊 NPC、展示长靴和裙摆。', '适合牛仔镜头或全身构图。', '姿态慵懒地斜坐在复古木质吧台高脚凳上'],
    ['m_pose_hold_plate', 'proudly presenting a freshly cooked fantasy dish', '双手端呈热气腾腾的奇幻料理', '上菜|端盘展示', 'action', '餐馆互动', '双手稳稳端着冒热气的特色料理递向前方，经营主体感拉满！', '招牌主厨、老板娘宣传图。', '料理造型写明确（如炙烤异兽排/星光浓汤）。', '面带自豪微笑、双手稳稳端呈一盘热气腾腾的精致奇幻料理'],
    ['m_pose_hold_dagger', 'twirling a small silver knife casually between fingers', '指间轻转精致银刃', '转刀|危险优雅', 'action', '战斗奇幻', '神态放松却在指间优雅把玩小巧银刃，危险又迷人。', '暗影刺客、双面厨师、午夜危险客。', '提醒保持五指清晰自然。', '神态从容地在修长指间轻转一柄精致小巧银刃'],
    ['m_pose_coat_shoulder', 'wearing heavy coat draped loosely over shoulders like a cape', '大衣随意披肩不穿袖（大佬披法）', '披大衣|披肩穿法', 'outfit_part', '局部外套', '把燕尾服、军官大衣或风衣潇洒披在肩头，双袖自然垂落，气场直接拉满！', '强势老板、船长、贵族 BOSS、高阶猎人。', '内搭衬衫马甲要写清，才撑得起霸气披穿。', '将挺括长外套潇洒随意地披挂在双肩上、双袖自然垂落'],
    ['m_part_collar_bowtie', 'crisp silk bow tie at collar', '精致丝绸领结', '蝴蝶领结', 'outfit_part', '领口结构', '紧系在衬衫领口的工整小领结，专业侍者与优雅绅士标志。', '餐厅侍者、执事、魔法学院生。', '暗红或深蓝领结比纯黑更显精致。', '领口系着一枚工整挺括的深色丝绸领结'],
    ['m_part_collar_necktie', 'loosened silk necktie with tie clip', '微松领带配金属领带夹', '领带|微松领带', 'outfit_part', '领口结构', '规整系好或略微松开半寸的复古领带，干练帅气带一点随性。', '侦探、现代奇幻执事、酷飒女店长。', '加一枚细金属领带夹精致度立刻上升。', '领口系着复古丝绸领带并夹着纤细黄铜领带夹'],
    ['m_part_suspenders', 'vintage leather Y-back suspenders with brass clips', '复古皮革背带（吊带裤带）', '背带|西装吊带', 'outfit_part', '装饰细节', '扣在裤腰上的做旧棕色皮革背带，复古欧式打工与侦探味爆棚！', '调酒师、烘培学徒、报童、老派侦探。', '搭挽袖白衬衫简单又极度有型。', '白衬衫外搭做旧棕皮革与黄铜扣件的复古背带'],
    ['m_part_apron_pocket', 'stitched front apron pocket holding a wooden spoon or notepad', '插着木勺/记事本的围裙前袋', '围裙口袋细节', 'outfit_part', '装饰细节', '围裙正面缝制实用大口袋并露出一角记事本或木勺，生活真实感满格。', '厨师、侍者、老板娘日常立绘。', '小细节最能区分“真的角色”和“AI模板人”。', '围裙正面大口袋里插着小巧复古记事本与木勺'],
    ['m_part_lace_collar_detach', 'detachable antique ivory lace shawl collar', '复古象牙白镂空蕾丝假领', '蕾丝披肩领', 'outfit_part', '领口结构', '披在深色连衣裙或毛衣外的独立蕾丝大翻领，一秒变复古大小姐。', '哥特少女、温柔店员、暗黑童话风。', '深色裙配米白镂空假领对比极佳。', '深色衣肩外搭一圈精致镂空的复古象牙白蕾丝假领'],
    ['m_part_ribbon_lace_cuff', 'ribbon-tied gathered wrists on blouse', '丝带系口抽褶袖腕', '绑带袖口', 'outfit_part', '袖型结构', '宽袖在手腕处用细丝带系出小蝴蝶结与花苞褶边，温柔复古。', '灯笼袖、田园衬衫、奇幻女巫内搭。', '比普通松紧带精致十倍。', '手腕处以纤细丝带系出柔和抽褶花苞的复古袖口'],
    ['m_part_cape_scallop', 'layered double-tier short capelet', '双层阶梯短披肩', '双层披肩', 'outfit_part', '局部外套', '两层长短错落的复古短披肩叠搭，比单层更具贵族与侦探层次。', '维多利亚侦探、高阶魔法生、冬季店长。', '两层边缘可加细金滚边突出分层。', '双层错落叠搭、饰有细金滚边的复古短披肩'],
    ['m_part_skirt_apron_wrap', 'wrap-around pleated overskirt', '系带外罩半围裙摆（片裙）', '外罩裙摆|半围片裙', 'outfit_part', '裙型下摆', '系在长裤或紧身裙外侧、前襟敞开的半圈飘逸外罩裙摆。', '女猎人、战斗法师、兼顾帅气长裤与飘逸剪影的绝妙设计！', '游戏人设最爱，行动利落又不失华丽。', '长裤外系着一圈前襟敞开的飘逸复古外罩片裙'],
    ['m_part_belt_double', 'crossed double leather adventurer belts', '交叉双层皮革腰带', '双腰带|斜挎腰带', 'outfit_part', '装饰细节', '两条皮革腰带一平一斜交错系在腰胯，极具奇幻 RPG 主角感！', '采购猎人、剑士、游侠、肉鸽主角。', '一侧挂小包、一侧挂短刃立刻丰满。', '腰胯处一平一斜交错系着两条做旧铜扣冒险皮革腰带'],
    ['m_part_tassel_hem', 'braided gold cords and dangling tassels', '复古金穗流苏挂饰', '流苏|穗饰', 'outfit_part', '装饰细节', '点缀在肩章、腰带或袍角的精致垂坠流苏穗，动感贵气。', '吟游诗人、东方服饰、贵族礼仪外套。', '别全身乱挂，点在腰侧或肩头即可。', '腰侧与衣缘缀有精致垂坠的复古暗金流苏穗饰'],
    ['m_acc_necklace_locket', 'vintage oval gold locket pendant on thin chain', '复古椭圆可开合怀表盒项链', '相片盒项链|复古吊坠', 'accessory', '颈饰耳饰', '纤细金链垂挂一枚雕花椭圆相片盒，充满回忆与家族传承感。', '继承爷爷餐馆的主角、怀旧角色。', '适合方领、V领或一字肩。', '纤细金链垂挂着一枚复古雕花椭圆纪念挂盒'],
    ['acc_scarf_silk', 'patterned vintage silk neckerchief', '复古印花小丝巾（颈巾）', '小方巾|领巾', 'accessory', '颈饰耳饰', '斜系在颈侧打个小巧结头的丝绸方巾，法式复古餐馆优雅感满分。', '白天班法式女侍、旅行者、文艺女客。', '小巧精致，绝不喧宾夺主。', '颈侧斜系一条复古印花丝绸小方巾'],
    ['m_acc_headband_velvet', 'padded dark velvet headband', '复古厚丝绒发箍', '丝绒发箍', 'accessory', '头饰帽类', '圆润饱满的暗红或曜石黑丝绒发箍，经典复古名媛与学院少女风。', '披肩长发、波波头、日常大小姐。', '极简又显发量蓬松。', '发间佩戴一枚优雅饱满的暗色复古丝绒发箍'],
    ['m_acc_hair_clips_pair', 'delicate antique brass hairpin clips on bangs', '刘海侧精致古铜小发夹', '边夹|发卡', 'accessory', '头饰帽类', '斜别在一侧斜刘海上的两枚小巧星星或树叶古铜发夹。', '温柔学徒、日常少女记忆点。', '不抢戏却能精准锁住角色跨图辨识度。', '斜刘海一侧别着两枚小巧精致的古铜叶形发夹'],
    ['m_acc_earring_single', 'single asymmetrical long feather or chain earring', '单边不对称长坠耳饰', '单边耳坠', 'accessory', '颈饰耳饰', '仅在一侧耳垂佩戴纤细长链或羽毛耳坠，酷飒不羁、男女皆宜！', '帅气少年猎人、酷飒御姐、神秘占卜师。', '搭配侧分露耳或狼尾短发帅呆了。', '单侧耳垂佩戴纤细不对称的复古银链长耳坠'],
    ['m_acc_ring_signet', 'heavy antique gold family signet ring', '家族纹章复古印章戒', '印章戒指', 'accessory', '手部配饰', '戒面镌刻家族微徽的厚重复古金/银印章戒指，贵族身份暗号。', '贵族男客、黑道/商会大佬、掌柜。', '端酒杯或托腮特写极度显贵。', '指间佩戴一枚镌刻古老纹章的复古金属印章戒'],
    ['m_acc_book_chain', 'small leather recipe notebook chained to waist', '腰间链挂迷你皮面菜谱本', '随身食谱本', 'accessory', '随身挂饰', '用细黄铜链挂在腰带上的巴掌大皮面笔记，随时记新菜谱！', '黑潮餐馆主角、研发主厨、炼金记录员。', '超级贴合本游戏模拟经营题材！', '腰带以细铜链挂着一本巴掌大的做旧皮面随身菜谱本'],
    ['m_acc_cloak_pin_feather', 'silver feather brooch pinning shawl', '银羽雕花披肩别针', '羽毛胸针', 'accessory', '颈饰耳饰', '精致写实银羽毛造型的长别针，用来固定披肩或围巾。', '森林游侠、精灵、文艺学者。', '低调高雅。', '披肩交叠处别着一枚修长精致的复古银羽胸针'],
    ['m_acc_waist_herb_pouch', 'drawstring velvet herb pouch with dried lavender', '插着干薰衣草的束口丝绒香囊', '草药香囊|束口袋', 'accessory', '随身挂饰', '腰间垂挂的小束口袋，袋口探出两枝紫色干薰衣草。', '草药师、菜园少女、炼金学徒。', '一抹紫绿小细节让腰部立刻鲜活。', '腰间垂挂一只探出几枝干薰衣草的复古束口草药囊'],
    ['m_acc_socks_striped', 'vintage muted dark striped over-knee socks', '暗调复古条纹过膝袜', '条纹长袜', 'accessory', '鞋袜', '黑灰或深紫暗条纹过膝长筒袜，充满哥特童话与小魔女俏皮感。', '小魔女、暗黑童话、万圣奇幻少女。', '选低对比暗条纹避免太刺眼。', '搭配低对比暗黑复古细条纹过膝长筒袜'],
    ['m_hair_braid_mini', 'tiny delicate accent braid woven into loose hair', '披发间暗藏的一缕细麻花辫', '隐藏细辫|点缀小辫', 'hair', '扎法', '披肩长发一侧编进一条极细小麻花辫，温柔灵动充满奇幻细节！', '精灵、旅人少女、森系角色。', '在辫尾系一颗小木珠或银环超级精致。', '柔顺披发一侧巧妙编织着一缕点缀银环的纤细小麻花辫'],
    ['m_hair_ribbon_braid', 'thin satin ribbon woven directly into a braid', '丝带穿编入发辫', '丝带编发', 'hair', '扎法', '把酒红或暗金细丝带和头发一起编进麻花辫里，华丽又复古。', '大小姐、东方/欧式混搭少女、节日立绘。', '丝带与发色撞色效果极惊艳。', '酒红色细缎带巧妙穿编在复古麻花长辫之中'],
    ['m_hair_fluffy_bob', 'fluffy layered French bob with curled ends', '法式慵懒外翘微卷波波头', '法式短发|微卷短发', 'hair', '发质', '发尾带柔和空气感外翘或微卷的法式短发，浪漫随性显气质。', '法式餐馆女老板、文艺女客、侦探小姐。', '比直愣愣的齐耳短发温柔洋气得多。', '发尾自然微卷蓬松的慵懒法式齐肩短发'],
    ['m_hair_spiky_boy', 'layered tousled dark boyish hair', '微乱层次感少年短发', '蓬松少年发', 'hair', '发质', '头顶与鬓角层次分明、略带自然凌乱感的帅气少年短发。', '年轻猎人、热血少年学徒、元气男侍。', '加一缕翘起的呆毛更有活人感。', '层次分明、带着自然微乱空气感的帅气少年短发'],
    ['m_hair_long_man', 'long aristocratic male hair tied in low half-ponytail', '贵族男性半扎长发', '长发美男|低半扎', 'hair', '扎法', '优雅及背长发用丝带在脑后半束，兼具古典贵气与飘逸武侠/奇幻感。', '吸血鬼贵族、精灵王子、长发优雅执事。', '明确写“俊美男性棱角下颌”防 AI 误画成女生。', '长发半束于脑后、气质冷峻高贵的古典长发美男发型'],
    ['m_hair_gray_salt', 'salt-and-pepper streaked dark hair', '两鬓微霜的斑白短发', '鬓角斑白|中年沧桑发', 'hair', '发色', '乌黑发丝间两鬓染上几缕银霜，成熟稳重、阅历感拉满！', '资深厨师长、经验丰富的老猎人、成熟绅士。', '比全白发更有壮年老手的硬朗干练感。', '深黑短发间两鬓微染银霜，尽显成熟老练阅历'],
    ['m_hair_olive_blonde', 'muted antique ash blonde hair', '复古冷雾亚麻金发', '灰金发|雾感金发', 'hair', '发色', '不刺眼、带冷灰调的复古油画亚麻金，极其高级耐看。', '暗黑童话、维多利亚少女、优雅精灵。', '压色板表现远胜明黄色。', '柔和低调、带有冷雾灰调的复古亚麻金色秀发', { swatch: '#c7b893' }],
    ['m_hair_plum_black', 'inky black hair with subtle deep plum sheen', '泛着暗紫光泽的墨黑发', '黑紫发', 'hair', '发色', '主体乌黑、受光高光处透出深邃暗梅紫色，午夜神秘感绝佳。', '午夜老板娘、哥特少女、魔女。', '和黑潮餐馆紫系明度阶梯无缝衔接。', '受光处泛起深邃暗梅紫色微光的乌黑秀发', { swatch: '#3b1443' }],
    ['m_hair_coral_orange', 'warm muted terracotta orange hair', '暖陶土橘棕发色', '脏橘发|暖橘棕发', 'hair', '发色', '如秋日落叶与陶土般温暖克制的橘棕色，元气又不俗气。', '烘焙学徒、活泼狐娘、热情旅人。', '避免荧光胡萝卜橘，陶土橘棕高级百倍。', '温暖明快而不刺眼的秋日陶土橘棕色秀发', { swatch: '#e07438' }],
    ['m_hair_ice_blue', 'pale glacier ice-blue hair', '清冷冰川浅蓝发', '冰蓝发|雪蓝发', 'hair', '发色', '极浅透亮如冰晶的灰调浅蓝色，清冷孤傲、自带冰霜奇幻感。', '冰系法师、深海/寒境异族、高冷少女。', '背景别用同色浅蓝，用深靛蓝或暖灰衬托。', '清冷通透如冰川微光的灰调浅蓝色秀发', { swatch: '#94fdff' }],
    ['m_comp_frame_bust_card', 'centered bust portrait with generous headroom for card title', '留足顶部标题区的卡面胸像', '卡牌头像构图', 'composition', '构图法', '人物胸像稳居中下部，头顶留出约 20% 空间防止被卡牌名称遮挡。', '肉鸽技能卡/角色卡头像。', '非常适合 UI 叠加。', '主体居中偏下、头顶留有充裕呼吸空间的卡面胸像构图'],
    ['m_comp_low_horizon', 'heroic low horizon line, towering sky behind character', '低地平线英雄仰视构图', '低地平线|广阔背景', 'composition', '构图法', '地平线压得很低，人物上半身衬在开阔夜空或月色中，极具史诗主角光环。', '宣传主视觉海报、出征 CG。', '单纯立绘抠图不需要。', '压低地平线、以辽阔天幕衬托人物剪影的英雄感构图'],
    ['m_comp_close_eyes', 'extreme horizontal crop focusing solely on expressive eyes', '电影级眼部横向特写条', '眼神特写条|切入图', 'composition', '景别', '类似 JRPG 必杀技切入的狭长眼部特写，戏剧情绪浓度拉满！', '肉鸽必杀技 Cut-in、暴击演出图。', '需要极高眼部刻画与凌厉眼神。', '富有电影冲击力的横向狭长眼部特写切入构图'],
    ['m_comp_back_three_quarter', 'three-quarter back view showing cloak and turned profile', '四分之三背侧回眸构图', '背侧回眸', 'composition', '视角', '既完整展示背部披风/蝴蝶结/羽翼，又能看清精致侧颜轮廓。', '带翅膀异族、华丽背饰礼服、神秘海报。', '把最美的一侧侧脸朝向光源。', '兼顾华丽背部服饰与精致侧颜的四分之三背侧回眸视角'],
    ['m_comp_group_counter', 'character standing behind a cozy vintage wooden counter', '立于复古木质吧台后方', '吧台视角|前台接待', 'composition', '构图法', '半身像自然以复古木质前台/吧台作为前景遮挡，代入感极强！', '经营界面老板娘、商店老板对话背景。', '吧台台面放一盏小灯或账本立刻活灵活现。', '人物亲切立于复古木质吧台之后，以台面与提灯作为自然前景'],
    ['m_sty_storybook_ink', 'refined pen-and-ink linework with warm muted wash', '古典钢笔线条与暖灰淡彩', '古典钢笔淡彩', 'style_tag', '上色技法', '欧洲古董插画书般的纤细钢笔排线配温润低饱和淡彩，雅致耐看。', '世界观图鉴、菜单配图、奇幻绘本角色。', '适合所有中世纪奇幻角色。', '古典精装插画书风格的细腻钢笔线条与温润淡彩上色'],
    ['m_sty_clean_cel_shadow', 'warm skin shadow with subtle cool ambient bounce', '暖肤阴影配冷色环境反光', '通透肤色阴影', 'style_tag', '色彩基调', '拒绝用脏灰色画皮肤阴影，采用偏橘红暖影 + 暗部一丝清冷天光反光，肤质瞬间通透！', '所有高颜值二次元与半厚涂人物必加画质秘诀！', '能极大改善 AI 偶尔把脸画脏发灰的问题。', '肤色阴影温润通透不发灰，暗部边缘带有细腻清冷环境反光'],
    ['m_sty_crisp_eyes', 'razor-sharp focus on expressive eyes and eyelashes', '眼部绝对锐利对焦', '眼神锐化聚焦', 'style_tag', '画质控制', '确保画面最高清晰度与对比度集中在双眼，让角色一眼“活”过来。', '所有人物头像、半身、全身立绘通用加分项。', '不与重度柔焦模糊词同时使用。', '画面焦点精准锁死在清澈灵动的双眸与细腻睫毛上'],
    ['m_sty_fabric_folds', 'natural weighty fabric folds and realistic draping physics', '自然富有重力的衣褶垂坠感', '衣褶质感|垂坠物理', 'style_tag', '画质控制', '让斗篷、长裙、丝绸和亚麻各自呈现符合真实重量的自然褶皱。', '长袍、维多利亚裙、披风等大面积布料角色。', '避免褶皱乱成一团揉皱的废纸。', '符合布料真实重量的优雅自然衣褶与垂坠动态'],
    ['m_sty_no_gloss_matte', 'refined matte finish across fabrics and skin', '高级全哑光柔雾质感', '高级哑光|去油腻', 'style_tag', '画质控制', '整体保持柔和高级的哑光绘画质感，只在眼眸和金属扣件保留克制高光。', '极佳防止 3D 油光塑料感，压 69 色板也极度友好！', '想画漆皮或湿身效果时别加。', '整体呈高级柔和哑光质感，仅在眼眸与金属饰件保留克制高光'],
    ['m_expr_soft_brows', 'gentle relaxed eyebrows, warm approachable aura', '舒展柔和眉眼', '亲和眉眼', 'face_expr', '表情', '眉头完全舒展、温和无防备感，让人一眼感到安心亲近。', '白天班人类客人、温柔长辈、治愈系店员。', '高冷反派不适用。', '眉眼舒展柔和、极具亲和力与温暖气息'],
    ['m_acc_ribbon_wrist', 'delicate velvet wrist ribbons tied in small bows', '手腕细丝绒蝴蝶结腕带', '手腕丝带', 'accessory', '手部配饰', '系在手腕处的精致细丝带与小巧蝴蝶结，空手时极大丰富手腕细节。', '短袖、泡泡袖、分体袖或无手套少女角色。', '颜色呼应领结或发带最协调。', '双腕轻系着精致细巧的深色丝绒蝴蝶结腕带'],
    ['m_part_skirt_apron_lace', 'sheer lace overskirt draped over solid dress', '半透明蕾丝外罩裙纱', '罩裙纱|蕾丝外层', 'outfit_part', '裙型下摆', '在纯色底裙外再覆盖一层轻盈半透明镂空蕾丝裙纱，层次感爆棚。', '哥特少女、维多利亚千金、神秘占卜师。', '底裙与外纱深浅呼应最优雅。', '深色裙身外轻覆一层细腻半透明镂空蕾丝外罩裙纱'],
    ['m_act_resting_cheek', 'leaning playfully on counter with both palms under chin', '双手托腮趴靠吧台', '趴吧台|双托腮', 'action', '餐馆互动', '双肘撑在木质吧台上、双手捧脸笑眯眯看着前方，俏皮又亲切。', '老板娘闲聊、可爱店员迎客半身立绘。', '注意手指贴脸自然不挤变形。', '双肘轻撑吧台、双手捧腮微笑凝望前方的俏皮姿态'],
    ['m_light_moon_rim', 'silver-blue moonlight rim tracing silhouette against dark night', '午夜银蓝月光轮廓线', '月光描边', 'lighting', '光效', '深邃午夜背景中，一圈细锐银蓝月光紧贴发梢与肩线勾勒剪影。', '午夜黑潮异族客人、神秘魔女立绘必杀技。', '细锐克制最绝，不要晕成一大团蓝雾。', '深邃夜色中一圈细锐清冷的银蓝色月光轮廓勾勒人物剪影'],
    ['m_expr_gentle_wink', 'soft affectionate wink with warm blush', '温柔宠溺眨眼微笑', '温柔眨眼', 'face_expr', '表情', '比元气眨眼更柔和含蓄的微眯单眼笑，温柔又带撩人亲和力。', '大姐姐店长、优雅执事、乙女向互动差分。', '嘴角弧度克制微笑即可。', '带着淡淡温柔笑意与红晕的含蓄眨眼'],
    ['m_acc_pocket_handkerchief', 'embroidered linen handkerchief tucked into apron', '围裙口袋探出的刺绣手帕', '刺绣手帕', 'accessory', '随身挂饰', '素雅亚麻手帕折叠露出一角花纹，透出爱干净与考究教养。', '餐厅主厨、优雅侍者、维多利亚大小姐。', '小面积米白点缀能提亮深色围裙。', '围裙口袋露出一角精致刺绣的素雅亚麻手帕'],
    ['m_part_cape_ribbon_tie', 'long flowing ribbon ties fastening cloak at neck', '领口长缎带系结斗篷', '丝带系扣披风', 'outfit_part', '领口结构', '用一条柔软宽缎带在锁骨下方系出垂坠大结的斗篷领口，比金属扣更柔美童话。', '小红帽/童话少女、草药学徒、温柔法师。', '缎带颜色与裙摆呼应最协调。', '领口以柔软长缎带系出优雅垂结的复古斗篷']
  ];

  for (const m of extraMicro) {
    add(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], typeof m[10] === 'string' ? { swatch: m[10] } : m[10]);
  }

  window.PROMPT_CURATED_PARTS.push(items);
})();
