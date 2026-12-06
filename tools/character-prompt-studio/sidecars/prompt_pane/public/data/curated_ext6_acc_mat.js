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
    // ===== 鞋履与过膝袜/吊袜带 (acc_shoes, +12) =====
    ['e6_acc_block_maryjanes', 'vintage square-toe chunky-heel Mary Jane shoes', '方头粗跟复古玛丽珍鞋', '粗跟玛丽珍|方头复古皮鞋', 'accessory', '鞋袜', 'acc_shoes', '比圆头平底更显腿长与摩登复古感的方头微粗跟双扣带皮鞋。', '复古少女、法式穿搭、大正/学院全身像。', '搭白色堆堆袜或竖纹连裤袜非常耐看。', '方头微粗跟、饰以复古双扣带的优雅玛丽珍皮鞋'],
    ['e6_acc_victorian_kitten_boots', 'laced Victorian low kitten-heel ankle boots', '维多利亚系带猫跟短靴', '猫跟短靴|维多利亚系带靴', 'accessory', '鞋袜', 'acc_shoes', '脚踝处细密系带、鞋跟纤细复古的19世纪优雅女式短皮靴。', '维多利亚长裙、女侦探、优雅老板娘全身像。', '走路稳当又自带古典闺秀气场。', '脚踝细密系带、配精致低猫跟的复古维多利亚女式短靴'],
    ['e6_acc_knight_riding_boots', 'sleek knee-high dark leather knight riding boots', '骑士高筒修身马靴', '骑士马靴|高筒马术靴', 'accessory', '鞋袜', 'acc_shoes', '利落包裹小腿至膝下、靴口微斜裁切的挺括硬朗骑士长筒皮靴。', '女骑士、森林游侠、贵族骑手全身立绘。', '鞋面带微哑光自然折痕比亮漆皮更写实。', '挺括修身、利落包裹小腿至膝下的英气骑士长筒皮马靴'],
    ['e6_acc_goth_platform', 'heavy chunky-sole buckled gothic platform boots', '暗黑厚底松糕哥特靴', '哥特厚底靴|松糕皮靴', 'accessory', '鞋袜', 'acc_shoes', '厚实锯齿大底配多道银色搭扣的暗黑亚文化重工长短靴，极显腿细。', '哥特洛丽塔、摇滚少女、暗黑魔女。', '复古正统中世纪角色慎用，偏现代暗黑潮酷。', '厚实锯齿大底搭配做旧金属扣带的暗黑哥特厚底皮靴'],
    ['e6_acc_roman_sandals', 'delicate cross-laced ribbon Roman sandals', '蕾丝交叉绑带罗马凉鞋', '绑带凉鞋|精灵绑带鞋', 'accessory', '鞋袜', 'acc_shoes', '丝带或细皮绳沿脚踝优雅向上交叉缠绕的轻盈古典凉鞋。', '森系精灵、夏日花妖、异域舞者全身像。', '小腿线条会完全展露，适合仙气轻纱长裙。', '以细腻绑带沿脚踝优雅交叉缠绕的轻盈古典罗马凉鞋'],
    ['e6_acc_velvet_ballet', 'soft velvet ballet flats with tiny bow and ankle ribbons', '丝绒蝴蝶结芭蕾平底鞋', '芭蕾舞鞋|丝绒平底鞋', 'accessory', '鞋袜', 'acc_shoes', '鞋头点缀小巧缎面蝴蝶结、轻巧温柔的复古丝绒芭蕾平底鞋。', '温柔少女、法式茶歇裙、室内日常立绘。', '酒红或深蓝丝绒款极显白嫩脚踝。', '鞋头缀有精致小蝴蝶结的温柔复古丝绒芭蕾平底鞋'],
    ['e6_acc_sheer_black_thigh', 'semi-sheer matte black thigh-high stockings', '微透肤过膝黑丝袜', '透肤黑丝|过膝黑丝', 'accessory', '鞋袜', 'acc_shoes', '轻薄微透出细腻肤色、膝上自然过渡的优雅哑光黑丝长筒袜。', '御姐、优雅魔女、古典晚宴/执事女装。', '保持柔和哑光微透，切忌画成反光油腻塑料腿。', '柔和哑光、轻盈微透自然肤色的优雅过膝黑丝长筒袜'],
    ['e6_acc_white_lace_thigh', 'pure white thigh-high stockings with scalloped lace top', '纯白蕾丝花边过膝袜', '白丝蕾丝袜|洛丽塔白袜', 'accessory', '鞋袜', 'acc_shoes', '袜口镶嵌一圈细腻镂空花边的纯白或象牙白过膝长袜，纯洁复古。', '洛丽塔少女、圣洁牧师、童话洋装全身像。', '象牙白比刺眼荧光死白更耐看。', '袜口饰有一圈精致镂空花边的象牙白复古过膝长筒袜'],
    ['e6_acc_nude_shimmer_tights', 'ultra-sheer natural skin-tone satin tights', '浅透肤微光连裤袜', '浅色丝袜|自然光腿袜', 'accessory', '鞋袜', 'acc_shoes', '贴近肤色仅带极其细腻柔和绸缎微光的精致礼仪连裤袜。', '贵族大小姐、端庄礼服、现代优雅职业装。', '适合高端正装全身立绘提升精致度。', '贴近自然肤色、泛着细腻柔和缎光的优雅礼仪连裤袜'],
    ['e6_acc_asym_socks', 'playful asymmetrical mismatched socks (one high, one low)', '单腿不对称长短筒袜', '不对称袜|一长一短袜', 'accessory', '鞋袜', 'acc_shoes', '一条腿穿及膝/过膝长袜、另一条腿穿短袜配单侧腿环的二次元人气穿法！', '元气学徒、奇幻魔法少女、高辨识度主角。', '极大增强双腿构图趣味与不对称美感。', '一侧过膝长袜、另一侧短袜配腿环的俏皮不对称穿搭'],
    ['e6_acc_argyle_kneesocks', 'classic vintage argyle-patterned knee-high wool socks', '复古菱格纹学院中筒袜', '菱格长袜|英伦学院袜', 'accessory', '鞋袜', 'acc_shoes', '英伦经典菱形格纹羊毛及膝袜，搭短裤或格裙瞬间拉满学院气质。', '英伦少年、魔法学院生、复古侦探学徒。', '配色与领带或马甲呼应最协调。', '织有经典复古菱形格纹的英伦学院风及膝羊毛中筒袜'],
    ['e6_acc_fur_winter_boots', 'cozy fur-cuffed laced winter ankle boots', '毛绒滚边冬日复古短靴', '雪地复古靴|毛口短靴', 'accessory', '鞋袜', 'acc_shoes', '靴口翻出一圈蓬松柔软白/棕绒毛的保暖系带冬日短皮靴。', '雪原探险少女、小红帽冬装、圣诞/冬日皮肤。', '搭厚毛呢裙和针织袜温暖治愈感爆棚。', '靴口翻出蓬松柔软绒毛滚边的保暖复古冬日系带短靴'],

    // ===== 帽子、发箍与头纱发饰 (acc_hats, +12) =====
    ['e6_acc_plumed_fedora', 'vintage wide-brimmed cavalier hat with sweeping long plume', '复古宽檐礼帽配长羽翎', '火枪手羽帽|宽檐羽翎帽', 'accessory', '头饰帽类', 'acc_hats', '单侧微折帽檐并斜插一根优雅长羽翎的古典骑士/绅士宽檐礼帽。', '贵族游侠、潇洒诗人、复古船长/侦探。', '羽翎弧度可以顺着视线方向做构图引导。', '单侧微折帽檐并插着一根飘逸长羽翎的古典宽檐礼帽'],
    ['e6_acc_bard_cap', 'soft medieval velvet bard cap with tucked feather', '中世纪诗人羽饰软帽', '吟游诗人帽|复古软绒帽', 'accessory', '头饰帽类', 'acc_hats', '帽身松软微斜扣在头顶、别着羽毛与小胸针的中世纪经典软绒帽。', '吟游诗人、见习法师、酒馆乐手。', '选森绿、酒红或暖棕丝绒最地道。', '斜扣头顶、别着精致羽翎与小徽章的中世纪丝绒诗人软帽'],
    ['e6_acc_lace_short_veil', 'delicate antique lace bridal or mourning short head veil', '维多利亚蕾丝头纱短面纱', '蕾丝头纱|神秘短面纱', 'accessory', '头饰帽类', 'acc_hats', '轻覆在发髻上方、半透明精致蕾丝微垂过眉眼或肩背的神秘头纱。', '幽灵新娘、圣职修女、暗夜贵族女客。', '半遮眉眼的网纱最能拍出朦胧神秘感。', '轻覆发髻、垂落精致镂空花边的神秘维多利亚半透明蕾丝头纱'],
    ['e6_acc_mini_tiara', 'dainty antique silver mini crown comb nestled in hair', '精致微型王冠小发梳', '迷你小皇冠|发冠发梳', 'accessory', '头饰帽类', 'acc_hats', '斜插在盘发或公主头一侧的巴掌大雕花小皇冠，高贵却不浮夸。', '傲娇大小姐、落难公主、暗黑人偶少女。', '比大铁王冠更精致灵巧，不压发型。', '斜插于发间的精致做旧暗银微型雕花小皇冠'],
    ['e6_acc_buyao_hairpin', 'traditional Chinese gold pearl Buyao hairpin with dangling tassels', '新中式珍珠流苏步摇发簪', '珍珠步摇|中式流苏簪', 'accessory', '头饰帽类', 'acc_hats', '随着步履轻轻摇曳珍珠与流苏的中式古典发簪，一眼点睛东方韵味。', '汉服、新中式旗袍、东方奇幻贵女。', '流苏垂落耳畔极具动态美感。', '插于发髻侧面、垂落细腻珍珠流苏的中式古典步摇发簪'],
    ['e6_acc_goth_rose_headband', 'gothic black-lace headband adorned with dark velvet roses', '哥特黑玫瑰蕾丝发带', '黑玫瑰发箍|哥特发带', 'accessory', '头饰帽类', 'acc_hats', '蕾丝褶边发箍侧面点缀一两朵暗酒红或纯黑丝绒玫瑰，华丽暗黑。', '哥特洛丽塔、吸血鬼少女、黑潮午夜女客。', '玫瑰花朵选暗色低饱和最显高级。', '点缀暗酒红丝绒玫瑰与精致黑蕾丝的哥特复古发带'],
    ['e6_acc_back_velvet_bow', 'oversized plush dark velvet bow clip pinned at back of half-up hair', '后脑大号丝绒蝴蝶结发夹', '大蝴蝶结发夹|后脑丝带结', 'accessory', '头饰帽类', 'acc_hats', '夹在半扎发脑后的饱满宽大丝绒蝴蝶结，正面也能在耳后隐约露出一对翘角。', '学院少女、复古千金、温柔老板娘。', '经典减龄且极易在正面/侧面都形成可爱剪影。', '夹于脑后半扎发处、正面隐约露出俏皮翘角的饱满深色丝绒大蝴蝶结'],
    ['e6_acc_newsboy_cap', 'vintage woolen newsboy flat cap worn slightly tilted', '复古画家/海军报童帽', '报童帽|八角帽', 'accessory', '头饰帽类', 'acc_hats', '八片拼接带小短帽檐的复古毛呢报童帽，俏皮报童与英伦少年感拉满！', '报童信使、复古学徒、帅气英伦侦探少女。', '微斜扣在头顶露出一侧碎刘海最灵动。', '微斜佩戴的复古粗花呢八角短檐报童帽'],
    ['e6_acc_fascinator', 'elegant tilted vintage fascinator mini hat with netting and feathers', '羽毛花朵斜戴法式礼帽', '法式发饰小帽|羽毛斜帽', 'accessory', '头饰帽类', 'acc_hats', '斜固定在一侧发顶、点缀细腻网纱与羽毛的贵族茶会精致发饰帽。', '贵族贵妇、歌剧名伶、挑剔美食鉴赏家。', '搭配盘发和单边眼镜名媛气场无敌。', '斜戴于发侧、饰以细腻网纱与轻盈羽毛的法式复古贵族小礼帽'],
    ['e6_acc_star_hair_chain', 'delicate silver star-and-moon hair chain woven through strands', '星月细链额饰发链', '星月发链|精灵发饰链', 'accessory', '头饰帽类', 'acc_hats', '如星河般纤细垂挂在发丝间的银色新月小细链，仙气梦幻。', '占星师、精灵公主、午夜长发女神。', '深色长发配细银发链对比度绝美。', '在长发间优雅垂挂闪烁的纤细银质星月发链'],
    ['e6_acc_deerstalker', 'classic British checkered tweed deerstalker detective hat', '英伦复古猎鹿侦探帽', '猎鹿帽|福尔摩斯帽', 'accessory', '头饰帽类', 'acc_hats', '前后双帽檐、两侧带系带护耳的标志性古典英伦推理侦探帽。', '复古大侦探、蒸汽都市悬疑角色。', '搭格子斗篷风衣瞬间经典还原。', '经典格纹粗花呢双檐复古英伦猎鹿侦探帽'],
    ['e6_acc_lace_sunhat', 'wide-brimmed antique lace Victorian garden sun hat with ribbons', '蕾丝宽檐贵族遮阳大帽', '贵族遮阳帽|宽檐蕾丝帽', 'accessory', '头饰帽类', 'acc_hats', '大帽檐点缀轻盈蕾丝与丝带、在脸庞投下温柔斑驳光影的古典遮阳帽。', '午后花园茶会、优雅千金、油画光影人像。', '帽檐投下的柔和面部阴影极富油画高级感。', '大帽檐饰有精致蕾丝与垂坠丝带的复古贵族遮阳帽'],

    // ===== 手部配饰 (acc_hands, +10) =====
    ['e6_acc_fingerless_lace', 'delicate fingerless sheer lace formal gloves with finger loop', '蕾丝/丝绸半指礼服露指手套', '勾指蕾丝手套|半指礼服手套', 'accessory', '手部配饰', 'acc_hands', '用一根细环轻轻勾住中指、手背覆满精致蕾丝花纹并露出修长指尖的手套。', '哥特少女、吸血鬼、神秘占卜师、精灵礼服。', '既华丽又不耽误展示指甲与宝石戒指。', '轻勾中指、手背覆满精致镂空花纹的复古露指蕾丝礼服手套'],
    ['e6_acc_knight_gauntlet_leather', 'rugged stitched leather gauntlet gloves with reinforced knuckles', '硬朗皮革骑士护腕手套', '骑士皮手套|护腕长手套', 'accessory', '手部配饰', 'acc_hands', '手背与护腕加厚缝线、带金属扣带收紧的实用冒险皮革长手套。', '女骑士、森林怪物猎人、飞艇船长。', '做旧深棕或暗黑哑光皮质感最地道。', '手背加厚缝线、腕部配有金属扣带的硬朗皮革骑士长手套'],
    ['e6_acc_armor_claw_rings', 'ornate articulated antique silver claw finger-armor rings', '金属指节铠甲爪戒', '关节甲戒|哥特爪戒', 'accessory', '手部配饰', 'acc_hands', '包裹整节修长手指的暗银雕花关节护指，危险魅惑又暗黑华丽。', '暗黑魔女、血族领主、死灵法师、手部特写。', '只戴在1~2根手指上最酷，十指全戴显笨重。', '修长手指佩戴精致雕花做旧暗银关节护指爪戒'],
    ['e6_acc_embroidered_short_gloves', 'refined short satin wrist gloves with gold embroidery', '精致刺绣丝绸短礼服手套', '刺绣短手套|复古礼仪手套', 'accessory', '手部配饰', 'acc_hands', '恰好停在手腕骨处、边缘走一圈细密金线刺绣的优雅古典短手套。', '贵族大小姐、优雅女执事、宫廷茶会。', '非常适合搭配七分袖或泡泡袖。', '长度齐腕、边缘点缀精致金线刺绣的复古丝绸短礼服手套'],
    ['e6_acc_rune_wrist_cord', 'braided crimson or rune-inscribed charm cord wrapped around wrist', '缠绕红绳/符文祈福腕带', '红绳手链|符文腕带', 'accessory', '手部配饰', 'acc_hands', '缠绕在手腕数圈并垂挂小银铃或护身符的东方/奇幻祈福细绳。', '东方剑客、巫女、森林学徒、元气角色。', '极简又极有故事羁绊感。', '腕间缠绕数圈并缀有小巧银饰护符的复古祈福编织红绳'],
    ['e6_acc_engraved_bangle', 'wide antique engraved silver filigree cuff bangle', '复古雕花宽银手镯', '雕花银镯|宽口手环', 'accessory', '手部配饰', 'acc_hands', '镂空雕刻卷草花纹的做旧宽口银手镯，充满神秘异域与古董气息。', '占卜师、异域行商、精灵、短袖/无袖角色。', '配一两枚细戒形成粗细层次更精致。', '手腕佩戴一枚镂空卷草雕花的复古做旧宽银手镯'],
    ['e6_acc_crystal_bracelets', 'layered delicate gemstone and tiny pearl bead bracelets', '叠戴串珠与水晶细手链', '水晶手链|叠戴珠链', 'accessory', '手部配饰', 'acc_hands', '两三条纤细月光石、紫水晶与小珍珠串链松松叠戴在纤细腕间。', '温柔少女、草药师、治愈系魔女。', '细链在光线下泛出微光非常灵动。', '纤细腕间叠戴两三条泛着微光的月光石与小珍珠细手链'],
    ['e6_acc_brass_watch_bracelet', 'vintage brass pocket-watch style strapped leather wrist cuff', '复古黄铜表盘造型手链', '复古皮腕表|蒸汽腕表', 'accessory', '手部配饰', 'acc_hands', '带着罗马数字旧表盘与细皮带的复古机械腕表，蒸汽与学者味十足。', '复古侦探、炼金技师、准时严谨的执事。', '奇幻世界观选做旧黄铜机械盘，切忌现代智能表。', '腕间佩戴一枚罗马数字做旧黄铜表盘的复古皮革机械腕表'],
    ['e6_acc_armlet_ribbon', 'delicate upper-arm silver filigree armlet with trailing lace', '轻盈蕾丝羽毛臂环袖套', '上臂环|精灵臂饰', 'accessory', '手部配饰', 'acc_hands', '轻扣在上臂的精致雕花银环与垂落小飘带，无袖或露肩装绝佳点缀。', '森林精灵、深海歌姬、东方仙子、舞者。', '上臂饰品能立刻丰富露肤区域的精致细节。', '上臂轻扣一枚精致银藤雕花臂环并垂落轻盈细飘带'],
    ['e6_acc_detached_lace_cuffs', 'vintage crisp detachable ruffled lace wrist cuffs', '袖口精致蕾丝假袖腕饰', '蕾丝腕套|可拆花边袖口', 'accessory', '手部配饰', 'acc_hands', '独立套在双腕上的蓬松层叠白/黑蕾丝花边腕饰，一秒提升复古华丽度。', '女仆长、哥特兔女郎/魔术师、复古洋装。', '配无袖礼服或挽袖衬衫都极具反差萌。', '双腕套着一对挺括精致的层叠复古镂空蕾丝假袖腕饰'],

    // ===== 颈饰、耳饰、领巾与眼镜 (acc_neck_face, +11) =====
    ['e6_acc_gold_round_glasses', 'refined thin gold-wire round vintage spectacles', '复古圆框金丝眼镜', '金丝圆眼镜|文艺金丝框', 'accessory', '面部配饰', 'acc_neck_face', '极纤细的古金色圆形金属细框眼镜，温润儒雅又带一丝腹黑斯文感。', '温柔学者、精明掌柜、复古执事、知性御姐。', '镜片留极淡反光切忌画成死白反光挡眼睛。', '鼻梁架着一副纤细优雅的复古古金色细框圆眼镜'],
    ['e6_acc_rimless_glasses', 'sharp minimalist rimless rectangular glasses', '无框冷峻极简眼镜', '无框眼镜|斯文败类镜', 'accessory', '面部配饰', 'acc_neck_face', '完全没有粗重边框的极简无框镜片，冷漠禁欲、智商压制感直接封顶！', '高冷美食评委、腹黑账房、冷面精英反派。', '配微眯挑眉眼神杀伤力极强。', '佩戴一副极简冷峻、尽显精英智性的复古无框眼镜'],
    ['e6_acc_tinted_cat_glasses', 'stylish vintage amber-tinted cat-eye spectacles', '复古猫眼茶色墨镜', '茶色复古眼镜|猫眼眼镜', 'accessory', '面部配饰', 'acc_neck_face', '镜角微微上挑配半透明浅琥珀茶色镜片，摩登俏皮又带神秘气场。', '时尚贵妇、神秘行商、现代复古潮酷女角。', '选半透明浅茶镜片以便依然能看清迷人眼神。', '鼻梁架着一副镜角微挑的半透明浅茶色复古猫眼眼镜'],
    ['e6_acc_gem_lace_choker', 'ornate Victorian high black-lace choker with dark ruby centerpiece', '维多利亚宝石蕾丝高颈环', '宝石蕾丝颈环|宫廷高颈链', 'accessory', '颈饰耳饰', 'acc_neck_face', '覆盖半截修长脖颈的繁复宽黑蕾丝颈环，正中镶嵌一颗暗红切面宝石。', '血族贵妇、哥特公主、暗黑歌姬。', '非常适合搭配大露锁骨的方领或露肩礼服。', '颈间佩戴一条正中镶嵌暗红切面宝石的宽幅维多利亚黑蕾丝高颈环'],
    ['e6_acc_layered_pearls', 'opulent multi-strand vintage cream pearl necklace', '华丽多层珍珠叠戴项链', '多层珍珠项链|名媛珍珠链', 'accessory', '颈饰耳饰', 'acc_neck_face', '两三层错落垂坠在锁骨间的温润奶油色复古珍珠项链，贵气逼人。', '贵族贵妇、20年代复古名伶、高阶VIP客人。', '选微暖象牙奶油珠色，避开惨白塑料珠感。', '锁骨间错落叠戴着温润优雅的多层复古奶油色珍珠项链'],
    ['e6_acc_star_clavicle_chain', 'delicate fine silver chain necklace with tiny crescent and star charm', '纤细星月垂坠锁骨链', '星月锁骨链|细银项链', 'accessory', '颈饰耳饰', 'acc_neck_face', '极纤细的银链在锁骨凹陷处垂落一枚微型新月与小星辰，精致克制。', '几乎所有少女与优雅御姐的日常百搭首饰。', '远景不明显，最适合半身和胸像特写。', '锁骨间轻垂一条点缀微型新月与星辰的纤细银质锁骨链'],
    ['e6_acc_silver_crest_pendant', 'carved antique silver cross or sanctuary emblem pendant on long chain', '雕花银质十字架/圣徽吊坠', '银圣徽吊坠|复古十字链', 'accessory', '颈饰耳饰', 'acc_neck_face', '长链垂至胸前的精美镂空暗银圣徽或哥特十字吊坠，宗教仪式感拉满。', '圣职修女、牧师、哥特猎魔人、暗黑少年。', '搭深色高领毛衣或素黑礼服对比度极绝。', '胸前长链垂挂一枚雕花精致的做旧暗银圣徽吊坠'],
    ['e6_acc_venetian_mask', 'ornate gold-filigree Venetian masquerade half-mask', '威尼斯华丽半脸舞会面具', '威尼斯面具|舞会半面具', 'accessory', '面部配饰', 'acc_neck_face', '覆盖双眼与鼻梁的精致金丝浮雕半脸面具（可戴脸或斜挂发侧），神秘魅惑。', '午夜假面舞会贵客、神秘魔术师、隐藏身份Boss。', '也可以让角色单手轻执长柄面具半掩面庞。', '佩戴着精致暗金浮雕花纹的华丽威尼斯半脸舞会面具'],
    ['e6_acc_lace_blindfold', 'mysterious sheer black lace eye-veil blindfold', '神秘蕾丝纱质蒙眼带', '蕾丝蒙眼|黑纱眼罩', 'accessory', '面部配饰', 'acc_neck_face', '轻柔半透明黑纱或镂空蕾丝横系双眼，神圣禁欲又充满宿命神秘感。', '盲眼占卜师、堕天使、高阶禁咒法师。', '半透明隐约透出睫毛轮廓比死黑布条高级百倍。', '双眼轻覆一条隐约透出睫毛轮廓的神秘半透明黑蕾丝蒙眼纱带'],
    ['e6_acc_pearl_drop_earrings', 'classic teardrop vintage pearl drop earrings', '复古珍珠水滴垂坠耳饰', '珍珠耳坠|水滴耳环', 'accessory', '颈饰耳饰', 'acc_neck_face', '耳垂下方垂落一颗温润饱满水滴形复古珍珠，温婉典雅永不过时。', '古典老板娘、贵族千金、民国/法式优雅女性。', '配盘发或单肩披发最能展露摇曳之美。', '耳畔轻垂一对温润饱满的水滴形复古珍珠耳坠'],
    ['e6_acc_multi_ear_piercings', 'stylish stacked antique silver ear cuffs and tiny stud piercings', '精致多枚耳钉耳环叠戴', '多耳洞叠戴|酷飒银耳钉', 'accessory', '颈饰耳饰', 'acc_neck_face', '沿耳垂与耳骨错落佩戴三四枚细小银圈与微钻耳钉，酷飒细节爆棚。', '叛逆猎人、狼尾帅哥、街头酷妹、吸血鬼少年。', '露耳短发或把头发别到耳后最清晰。', '沿耳廓与耳垂精致叠戴多枚小巧做旧银环与耳钉'],

    // ===== 提灯、怀表、腰包与随身挂饰 (acc_props, +10) =====
    ['e6_acc_lace_parasol', 'vintage carved-handle black or ivory lace parasol umbrella', '复古蕾丝长柄遮阳伞', '蕾丝洋伞|哥特阳伞', 'accessory', '随身挂饰', 'acc_props', '雕花木柄配层叠蕾丝伞面的维多利亚长柄阳伞，优雅防晒两不误。', '吸血鬼大小姐、哥特洛丽塔、优雅千金全身像。', '撑开可做绝美圆形背景构图框，收起可优雅拄地。', '手持一柄雕花长木柄配精致层叠蕾丝伞面的复古维多利亚遮阳伞'],
    ['e6_acc_potion_bandolier', 'crossbody leather alchemist bandolier lined with glowing glass vials', '挂满彩瓶的斜挎炼金皮带', '药水斜挎带|炼金瓶背带', 'accessory', '随身挂饰', 'acc_props', '横跨胸前的做旧厚皮斜挎带，整整齐齐插满闪烁微光的迷你魔药玻璃瓶！', '炼金术士、草药猎人、奇幻厨师香料带。', '瓶内液体选紫、青、琥珀三色呼应主色板绝美。', '胸前斜挎一条插满闪烁微光彩色玻璃药剂瓶的做旧炼金皮革背带'],
    ['e6_acc_crystal_orb', 'mysterious levitating crystal fortune orb glowing softly in palms', '悬浮发光魔法水晶球', '水晶球|占卜魔球', 'accessory', '随身挂饰', 'acc_props', '静静悬浮于掌心上方、内部流动星云微光的通透魔法水晶球。', '占卜师、星象魔女、午夜神秘异族。', '可作为自下而上的冷紫/青色氛围点光源照亮脸庞。', '掌心上方静静悬浮着一颗内部流转星云微光的通透魔法水晶球'],
    ['e6_acc_doctor_bag', 'structured vintage cognac leather gladstone doctor satchel', '复古皮质手提医生包', '复古医生包|口金皮包', 'accessory', '随身挂饰', 'acc_props', '黄铜金属口金开合的厚实做旧棕皮复古手提大包，满载旅行与医者故事感。', '旅行草药医者、复古侦探、香料行商。', '提在手中能瞬间自然解决「手不知道放哪」的难题。', '手提一只带有黄铜口金扣件的做旧焦糖棕复古皮革医生包'],
    ['e6_acc_tarot_deck', 'fan of ornate gold-foiled vintage tarot cards held in hand', '精美彩绘塔罗牌一叠', '塔罗牌|命运卡牌', 'accessory', '随身挂饰', 'acc_props', '指间如扇形轻展的几张烫金复古彩绘塔罗/肉鸽命运卡牌，神秘又酷！', '占卜师、魔术师、肉鸽卡牌游戏核心视觉！', '非常契合《黑潮餐馆》的卡牌肉鸽玩法。', '指间优雅展成扇形的几张烫金复古彩绘命运塔罗牌'],
    ['e6_acc_brass_spyglass', 'collapsible antique engraved brass nautical spyglass', '复古黄铜单筒望远镜', '黄铜望远镜|航海单筒镜', 'accessory', '随身挂饰', 'acc_props', '可伸缩的做旧雕花黄铜复古航海单筒望远镜，挂腰或手持皆宜。', '深海船长、飞艇瞭望员、森林侦察猎手。', '配皮革包边套筒质感更显考究。', '手持或腰挂一具精致雕花的做旧黄铜可伸缩复古单筒望远镜'],
    ['e6_acc_quill_ink_pouch', 'belted leather case holding white goose quill and brass inkwell', '羽毛笔与墨水瓶随身挂袋', '随身墨水瓶|羽毛笔挂袋', 'accessory', '随身挂饰', 'acc_props', '腰间皮套插着一支洁白羽毛笔与迷你黄铜防漏墨水瓶，随时起草账本与魔法笔记。', '书卷学者、美食评委、餐馆账房掌柜。', '白羽尾端在深色衣摆上非常醒目。', '腰侧皮套中插着一支洁白羽毛笔与精致小巧黄铜墨水瓶'],
    ['e6_acc_jeweled_grimoire', 'heavy leather-bound arcane grimoire with brass corners and gemstone', '镶嵌宝石华丽魔导法典', '魔导书|宝石精装古籍', 'accessory', '随身挂饰', 'acc_props', '包着黄铜护角与浮雕扣锁、封面镶嵌切面宝石的厚重皮面古魔法书。', '高阶魔导师、魔法学院优等生、神秘店主。', '抱在胸前或单手夹于腰侧都极富学者威严。', '怀抱一本包有黄铜护角并镶嵌切面宝石的厚重做旧皮面魔导法典'],
    ['e6_acc_silver_hipflask', 'engraved antique silver pocket hip flask with leather wrap', '雕花复古银质扁酒壶', '银酒壶|随身扁壶', 'accessory', '随身挂饰', 'acc_props', '纹饰古朴的微弯银质随身扁酒壶，透出老练猎人与酒客的洒脱不羁。', '老练怪物猎人、豪迈船长、午夜酒馆常客。', '半醉微醺或豪迈举壶姿态氛围极佳。', '腰挂或手持一只精致雕花的复古做旧银质随身扁酒壶'],
    ['e6_acc_shoulder_familiar', 'fluffy black cat or tiny brass clockwork bird perched on shoulder', '肩头驻留黑猫/发条机械小鸟', '肩头使魔|肩头黑猫小鸟', 'accessory', '随身挂饰', 'acc_props', '一只竖耳黑猫或精巧发条黄铜小鸟乖巧蹲在角色肩头，瞬间让画面活起来！', '魔女、炼金工匠、老板娘、故事感满分立绘。', '注意控制小宠物比例别大得把角色脸挡住。', '肩头乖巧驻留着一只灵动小巧的黑猫（或精致发条机械鸟）使魔'],

    // ===== 布料材质 (mat_fabric, +14) =====
    ['e6_mat_cashmere_wool', 'thick heavy matte cashmere wool coat fabric', '厚实垂坠羊绒毛呢', '羊绒呢|厚毛呢质感', 'material', '布料材质', 'mat_fabric', '表面带细腻温暖短绒与厚重垂坠折痕的高级冬装大衣呢料。', '风衣、侦探大衣、车夫斗篷、复古学院外套。', '褶皱宽大厚实，绝不画成轻飘飘的碎薄褶。', '表面带着细腻温暖短绒与厚实垂坠褶皱的高级羊绒毛呢质感'],
    ['e6_mat_corduroy', 'tactile ribbed vintage corduroy fabric texture', '精致凹凸条纹灯芯绒', '灯芯绒质感', 'material', '布料材质', 'mat_fabric', '带有规整细腻纵向绒条肌理的怀旧复古面料，暖调文艺感爆棚。', '复古马甲、猎装外套、微喇长裤、画家帽。', '暖棕、焦糖、墨绿和酒红最出灯芯绒味道。', '带有细腻规整纵向绒条肌理的复古怀旧灯芯绒材质'],
    ['e6_mat_silk_chiffon', 'ultra-lightweight translucent flowing silk chiffon', '轻柔透光真丝雪纺', '雪纺纱|轻透真丝', 'material', '布料材质', 'mat_fabric', '轻如蝉翼、随微风飘扬且边缘柔和透光的优雅半透明真丝面料。', '精灵长裙、大袖衫、透肤纱袖、轻盈披帛。', '逆光下边缘透出柔和背景色极其仙气。', '轻盈飘逸、边缘柔和透光的半透明真丝雪纺材质'],
    ['e6_mat_washed_denim', 'softly faded vintage indigo washed denim texture', '做旧磨白水洗牛仔布', '水洗牛仔|复古丹宁', 'material', '布料材质', 'mat_fabric', '边缘自然磨白、带着细腻斜纹织感的复古怀旧牛仔面料。', '现代奇幻背带裤、街头外套、休闲工装。', '正统中世纪古风角色别乱用牛仔布。', '边缘带着自然复古磨白与细腻斜纹的水洗牛仔布质感'],
    ['e6_mat_fine_tulle_mesh', 'delicate gossamer patterned lace tulle netting', '复古细密蕾丝网纱', '蕾丝网纱|提花薄纱', 'material', '布料材质', 'mat_fabric', '轻薄网纱底布上隐约织出复古暗花纹样，精致而富有呼吸感。', '面纱、哥特罩裙、透肤袖套、手套。', '纹样疏密有致，避免过密降像素后发黑成一团。', '轻薄通透、隐约织有复古花卉纹样的细密蕾丝网纱材质'],
    ['e6_mat_patent_leather', 'sleek glossy mirror-finish dark patent leather', '硬挺高光漆皮质感', '漆皮|亮面皮革', 'material', '布料材质', 'mat_fabric', '带有锐利克制镜面高光反射的酷飒亮面皮革，现代感与暗黑压迫感极强。', '哥特皮靴、玛丽珍鞋面、机能腰带、反派手套。', '只用于鞋靴手套等小面积点缀，别全身反光像塑料袋。', '表面带有克制锐利镜面高光的硬挺暗黑漆皮质感'],
    ['e6_mat_shearling_fur', 'soft fluffy matte shearling wool and faux-fur trim', '柔软蓬松羊羔绒/狐狸毛', '毛绒质感|绒毛毛领', 'material', '布料材质', 'mat_fabric', '蓬松温暖、边缘毛茸茸柔和过渡的冬日皮草与柔软羊羔绒质感。', '冬日毛领披风、雪地短靴、兽耳绒毛。', '用柔和簇状笔触表现蓬松，别画成尖刺。', '蓬松温暖、边缘呈现细腻柔软绒毛质感的羊羔绒与皮草材质'],
    ['e6_mat_gossamer_voile', 'ethereal shimmering sheer voile silk veil', '半透明飘逸轻纱薄绸', '轻纱薄绸|星光薄纱', 'material', '布料材质', 'mat_fabric', '比雪纺更具丝绸流动微光的轻薄半透明仙气薄绸。', '东方仙女披帛、星灵长袍、梦幻婚纱礼服。', '褶皱呈细长流线型极具优雅动感。', '流动如水、泛着细腻微光的半透明飘逸轻纱薄绸质感'],
    ['e6_mat_gold_brocade', 'heavy opulent woven gold-thread silk brocade', '厚重织金锦缎面', '织金锦缎|宋锦提花', 'material', '布料材质', 'mat_fabric', '厚实挺括、经纬间织入金丝线并在转折处泛出内敛华光的宫廷锦缎。', '明制汉服、巴洛克礼服、马面裙、华贵马甲。', '高光只落在大褶皱转折脊线上最显尊贵。', '厚实挺括、经纬间织入暗金丝线泛出内敛华光的宫廷织锦缎面'],
    ['e6_mat_heavy_canvas', 'rugged coarse woven heavy cotton canvas and burlap', '自然粗粝厚帆布/麻布', '粗帆布|原生态麻布', 'material', '布料材质', 'mat_fabric', '经纬织纹粗犷耐磨、略带自然褶皱与生活烟火气的实用帆布。', '咖啡师围裙、冒险背包、废土工装、猎人披风。', '天然哑光完全不反光，极度接地气。', '织纹清晰耐磨、带着自然生活烟火气的粗粝哑光厚帆布质感'],
    ['e6_mat_matte_suede', 'soft velvety matte brushed suede leather', '哑光软绒麂皮（绒面革）', '麂皮绒|翻毛皮', 'material', '布料材质', 'mat_fabric', '比光面皮更温柔高级、表面带细腻磨砂绒感且高光柔和的翻毛软皮。', '游侠护臂、复古短靴、猎人马甲、西部风情装。', '棕驼色与深苔藓绿麂皮质感绝美。', '表面带着细腻柔和磨砂绒感的复古哑光软麂皮材质'],
    ['e6_mat_liquid_acetate', 'fluid lustrous liquid-like bias-cut satin drape', '光泽细腻醋酸真丝缎', '液体缎面|垂坠丝缎', 'material', '布料材质', 'mat_fabric', '如流动水银般紧贴身形垂坠滑落、光泽丝滑细腻的高级真丝缎面。', '晚宴吊带长裙、歌剧礼服、贵族丝巾与领结。', '流线型柔滑高光是展现其高级质感的核心。', '如流水般顺滑垂坠、泛着细腻珍珠光泽的高级真丝缎面质感'],
    ['e6_mat_frosted_pvc', 'futuristic translucent frosted vinyl and iridescent crystal film', '磨砂半透PVC/水晶膜材质', '半透机能膜|水晶磨砂', 'material', '布料材质', 'mat_fabric', '微泛霓虹折射光晕的半透明磨砂防水科技薄膜材质。', '赛博防风外套、未来感雨披、潮流科幻立绘。', '仅限现代科幻与潮流画风，古典奇幻避开。', '带着微妙折射光晕的未来感磨砂半透明科技PVC薄膜材质'],
    ['e6_mat_starry_lurex', 'midnight fabric subtly woven with shimmering metallic stardust threads', '金属丝混纺暗闪星空布', '星空暗闪布|金银丝织布', 'material', '布料材质', 'mat_fabric', '深邃午夜底布中混织极细微闪银丝，仿佛把静谧银河织进衣摆。', '占星师长袍、午夜魔女裙、黑潮主题华服。', '闪点要细小克制如远星，别糊成廉价亮片。', '深邃暗调布料中隐约闪烁细碎星尘微光的金属丝混纺星空材质'],

    // ===== 纹样工艺与做旧金属 (mat_pattern, +14) =====
    ['e6_mat_rococo_damask', 'subtle tonal Rococo acanthus scroll damask pattern', '洛可可卷草复古暗纹', '卷草暗纹|巴洛克提花', 'material', '纹样工艺', 'mat_pattern', '深浅同色系交织的古典欧洲卷草花卉暗花，近看奢华远看不乱。', '贵族礼服、执事马甲、古堡长裙。', '保持同色系低对比，切忌做成刺眼高对比花布。', '布面织有优雅低调的同色系复古洛可可卷草提花暗纹'],
    ['e6_mat_star_moon_emb', 'delicate silver-thread constellation and moon-phase embroidery', '精致银线星月星座刺绣', '星月刺绣|占星金银绣', 'material', '纹样工艺', 'mat_pattern', '以纤细金银丝线沿着披风与裙摆绣出精致星轨、星座与盈亏月相。', '占星术士、魔女、月神祭司、黑潮餐馆主题。', '集中在衣摆底缘与领口最有设计秩序感。', '沿裙摆与披风精致绣制的纤细银线星月与星座刺绣'],
    ['e6_mat_houndstooth', 'classic vintage muted houndstooth woven pattern', '复古黑白/棕咖千鸟格纹', '千鸟格|复古英伦格', 'material', '纹样工艺', 'mat_pattern', '经典英伦复古千鸟格织纹，知性摩登又极具年代电影感。', '复古大衣、贝雷帽、侦探套装、文艺围巾。', '格子大小适中，太密容易产生摩尔纹噪点。', '低调知性的复古暖棕与米白交织经典千鸟格纹'],
    ['e6_mat_vintage_ditsy', 'muted French antique dried-rose tiny floral print', '法式复古干玫瑰碎花印花', '复古碎花|干玫瑰印花', 'material', '纹样工艺', 'mat_pattern', '低饱和干枯玫瑰与浅绿枝叶组成的雅致小碎花，温柔法式田园感。', '茶歇裙、乡村围裙、花艺师衬衫。', '底色选奶油白或暗藏青最显优雅。', '淡雅低饱和的法式复古干玫瑰小碎花布面印花'],
    ['e6_mat_harlequin_diamond', 'vintage muted diamond harlequin checkerboard pattern', '古典菱形哈雷昆丑角格纹', '菱形格纹|小丑格', 'material', '纹样工艺', 'mat_pattern', '经典戏剧感的交错菱形格纹，极具哥特童话与神秘马戏团氛围。', '愚者/魔术师礼服、暗黑长袜、卡牌主题角色。', '用炭黑配酒红或暗金比纯黑白更有层次。', '富有古典戏剧魅力的暗调交错菱形哈雷昆格纹'],
    ['e6_mat_eastern_crane_cloud', 'refined woven eastern auspicious cloud and crane jacquard', '东方仙鹤云纹提花暗纹', '云纹暗纹|仙鹤织锦', 'material', '纹样工艺', 'mat_pattern', '衣料隐约浮现流云与展翅仙鹤的传统东方提花暗纹，清雅贵气。', '汉服、新中式旗袍、和风羽织、东方剑仙。', '若隐若现的同色提花比大红大绿印花高级得多。', '衣料表面若隐若现浮现古典东方流云与仙鹤提花暗纹'],
    ['e6_mat_gilded_lace', 'antique black lace delicately edged with fine gold thread', '古风烫金细蕾丝花边', '金边黑蕾丝|烫金蕾丝', 'material', '纹样工艺', 'mat_pattern', '深色镂空蕾丝边缘勾勒一圈细腻暗金丝线，华丽精致度瞬间升级。', '哥特礼服、高阶魔女、宫廷贵妇袖口领边。', '少量点缀在袖口、领边和裙底即可惊艳全场。', '边缘勾勒纤细暗金丝线的华丽复古镂空蕾丝花边'],
    ['e6_mat_stained_glass_motif', 'ornate gothic rose-window geometric filigree pattern', '哥特彩色玫瑰窗几何纹样', '玫瑰窗纹样|哥特几何绣', 'material', '纹样工艺', 'mat_pattern', '源自中世纪大教堂玫瑰花窗的对称尖拱与几何装饰纹样，神圣庄严。', '圣职长袍、哥特大衣、复古魔法阵与塔罗主题。', '非常适合用于裙摆底边或披风背部大图腾。', '灵感源自中世纪教堂玫瑰花窗的对称哥特几何装饰纹样'],
    ['e6_mat_chased_armor', 'finely chased antique silver filigree metalwork on armor', '精细浮雕金属盔甲錾刻', '盔甲浮雕|金属錾刻花纹', 'material', '金属装饰', 'mat_pattern', '护肩、护臂或扣件表面精致錾刻的复古浮雕花纹，尽显匠心。', '圣堂骑士、贵族轻甲、精致魔导器与扣件。', '用哑光暗银配微亮脊线高光最有古董金属感。', '表面镌刻细腻古典卷草浮雕的做旧暗银金属錾刻工艺'],
    ['e6_mat_crackle_leather', 'aged distressed leather with subtle patina and crackle grain', '复古水洗裂纹做旧皮面', '做旧裂纹皮|岁月包浆皮', 'material', '纹样工艺', 'mat_pattern', '边角磨出温润包浆与细腻自然裂纹的旧皮革，饱含冒险岁月故事。', '猎人皮衣、探险书包、皮鞘、冒险皮靴。', '自然磨损集中在边角与折痕处最真实。', '边角磨出温润岁月包浆与细腻自然纹路的复古做旧皮面'],
    ['e6_mat_pearl_beading', 'hand-sewn tiny seed pearls and muted crystal beading accents', '精致珍珠与水钻手工钉珠', '手工钉珠|细珠绣', 'material', '纹样工艺', 'mat_pattern', '沿领口与腰线手工缝制的细密小米珠与微光晶石，奢华而灵动。', '歌剧礼服、新娘/贵族洋装、东方华服。', '珠粒小巧精致，只在受光面点出细碎高光。', '沿领口与衣襟手工缝制的细腻米珠与微光宝石钉珠工艺'],
    ['e6_mat_thorn_rose_emb', 'dark gothic thorny vine and crimson rose embroidery', '古典玫瑰荆棘藤蔓刺绣', '荆棘玫瑰刺绣|暗黑藤蔓绣', 'material', '纹样工艺', 'mat_pattern', '蜿蜒缠绕的暗银荆棘枝蔓与深酒红玫瑰刺绣，凄美危险又充满暗黑浪漫。', '血族贵族、暗黑童话女主、午夜哥特礼服。', '非常适合沿着披风一侧或衣袖斜向攀延。', '蜿蜒攀附于衣襟的暗银荆棘藤蔓与深红玫瑰精致刺绣'],
    ['e6_mat_black_tide_wave', 'subtle stylized dark ocean-wave and tide-crest border motif', '海浪涛纹与黑潮波纹暗印', '黑潮波纹|海浪纹样', 'material', '纹样工艺', 'mat_pattern', '深海暗涌般的优雅波浪卷纹，专为《塞勒涅的黑潮餐馆》定制的暗纹元素！', '黑潮餐馆制服滚边、深海船长、午夜异族服饰。', '用深靛蓝底配暗银波纹极度契合项目世界观。', '沿衣摆与袖口织就的优雅深海波浪与黑潮涌动暗纹'],
    ['e6_mat_wax_seal_emblem', 'antique crimson wax-seal ribbon tags and tarnished brass medallions', '火漆印章与做旧金属徽记', '火漆印章|古铜徽章', 'material', '金属装饰', 'mat_pattern', '挂在卷轴、领带或披风上的暗红复古火漆蜡印与氧化黄铜小圆章。', '学者、行商、魔法学院、神秘信使。', '极小的红金点缀就能立刻点亮整套深色服装。', '点缀暗红复古火漆蜡印与做旧黄铜圆章的精致徽记细节'],

    // ===== 推荐穿搭配色方案 (mat_combos, +12, with swatch) =====
    ['e6_mat_c_ivory_mistblue', 'ivory white paired with dusty mist-blue and antique silver trim', '奶白配浅雾蓝与银边', '奶白雾蓝配色', 'material', '穿搭配色方案', 'mat_combos', '清冷温柔如冬日晨雾般的优雅配色，纯洁高贵又绝不刺眼。', '精灵少女、圣职牧师、冰系/水系角色。', '用银灰做暗部过渡极其清透。', '以温润奶白搭配柔和雾霭浅蓝并勾勒暗银细边的清雅配色', { swatch: '#a7c4d9' }],
    ['e6_mat_c_forest_burgundy', 'deep forest green paired with dark burgundy and antique gold', '墨绿配暗酒红与古金', '复古墨绿酒红配色', 'material', '穿搭配色方案', 'mat_combos', '浓郁复古油画感拉满的古典红绿低饱和撞色，宛如中世纪油画名作。', '贵族圣诞/冬装、炼金老板娘、森林酒馆角色。', '切记双色都压低饱和度偏深沉，避开俗气荧光红配绿。', '深沉森林墨绿与浓郁暗酒红低饱和撞色并点缀古金的复古油画配色', { swatch: '#2d4a3a' }],
    ['e6_mat_c_charcoal_plum', 'charcoal black paired with deep plum-magenta and pale silver', '炭黑配深紫红与苍银', '黑潮紫红配色', 'material', '穿搭配色方案', 'mat_combos', '暗黑哥特又带一抹危险华贵的午夜配色，高度契合黑潮餐馆主基调。', '午夜老板娘、吸血鬼、暗黑魔女。', '苍银饰品用来提亮胸口和脸周。', '炭黑基底搭配深邃梅紫红与苍白银饰的暗夜哥特配色', { swatch: '#52213d' }],
    ['e6_mat_c_sunset_cream', 'warm sunset burnt-orange paired with cream beige and espresso brown', '落日橙配暖米白与深棕', '落日暖棕配色', 'material', '穿搭配色方案', 'mat_combos', '像刚出炉的烤面包与秋日夕阳般温暖诱人的治愈系美食色板。', '烘焙师、元气学徒、白天班暖色调角色。', '暖米白占中面积调和深棕与落日橙最舒服。', '暖调落日橘搭配奶油米白与深焙咖啡棕的温暖秋日配色', { swatch: '#d66d34' }],
    ['e6_mat_c_morandi_lavender', 'muted Morandi dusty-purple paired with warm ivory and taupe', '莫兰迪灰紫配象牙白', '莫兰迪灰紫配色', 'material', '穿搭配色方案', 'mat_combos', '掺入高级灰调的温柔淡紫配暖象牙白，优雅安静、油画感极强。', '占卜师、文艺女客、复古水彩角色。', '适合低对比柔光环境。', '高级灰调莫兰迪紫搭配温润象牙白与浅褐灰的优雅配色', { swatch: '#8c7a94' }],
    ['e6_mat_c_dusty_rose_gray', 'smoky dusty-rose pink paired with cool slate-gray and dark silver', '烟粉配冷灰与暗银', '烟粉冷灰配色', 'material', '穿搭配色方案', 'mat_combos', '甜而不腻、带一丝冷冽高级感的干枯玫瑰粉配石板冷灰。', '优雅少女、古董人偶、现代复古御姐。', '冷灰把粉色的甜腻压得恰到好处。', '低饱和干枯烟粉搭配冷冽石板灰与暗银饰件的高级配色', { swatch: '#c9979e' }],
    ['e6_mat_c_peacock_gold', 'deep peacock teal-blue paired with gilded gold and jet black', '孔雀蓝配烫金与纯黑', '孔雀蓝金配色', 'material', '穿搭配色方案', 'mat_combos', '深邃华美如孔雀翎羽般的蓝绿配烫金刺绣，异域神秘感爆棚。', '异域行商、东方奇幻贵客、深海贵族。', '纯黑衬底让孔雀蓝与金色更显贵重。', '深邃孔雀蓝绿搭配烫金纹样与纯黑衬底的华贵异域配色', { swatch: '#185a68' }],
    ['e6_mat_c_autumn_olive', 'withered-leaf brown paired with muted olive green and raw linen', '枯叶棕配橄榄绿与米麻', '森系大地配色', 'material', '穿搭配色方案', 'mat_combos', '仿佛雾葬橡林落叶与青苔般的自然大地色系，写实冒险味最正。', '森林猎手、德鲁伊、药草采集员、冒险旅人。', '纯天然哑光材质表现最佳。', '枯叶暖棕搭配暗橄榄绿与天然米麻的自然大地森系配色', { swatch: '#7d5836' }],
    ['e6_mat_c_crow_crimson', 'raven black paired with vivid crimson accent and pale gold', '鸦青黑配绯红与冷金', '黑红冷金配色', 'material', '穿搭配色方案', 'mat_combos', '大面积沉静鸦青黑中点亮一小抹炽烈绯红与冷金，压迫感与主角光环拉满！', '高人气剑客、血族贵族、暗黑战职主角。', '绯红控制在 10%~20% 面积内最酷最不俗。', '大面积沉静鸦青黑中点缀炽烈绯红与冷金镶边的经典主角配色', { swatch: '#8a1c24' }],
    ['e6_mat_c_moon_celadon', 'moonlight white paired with pale celadon cyan and ink-wash gray', '月白配淡青与水墨灰', '宋画天青配色', 'material', '穿搭配色方案', 'mat_combos', '宛如宋代汝窑瓷器与水墨江南般清雅出尘的东方文人配色。', '宋制汉服、清冷剑仙、东方学者。', '留白与浅灰过渡越克制越显仙气。', '月白底色搭配淡雅汝窑天青与浅水墨灰的东方清雅配色', { swatch: '#c7d8d6' }],
    ['e6_mat_c_cocoa_caramel', 'rich dark cocoa brown paired with warm caramel and milk-cream', '深可可棕配焦糖橘与奶白', '复古咖啡配色', 'material', '穿搭配色方案', 'mat_combos', '像热可可与焦糖玛奇朵般醇厚复古的英伦暖咖色系，亲切又耐看。', '咖啡师、书店老板、英伦侦探、学院穿搭。', '极度百搭且完全不挑背景。', '醇厚深可可棕搭配暖焦糖橘与奶油白的复古英伦暖咖配色', { swatch: '#573726' }],
    ['e6_mat_c_cerulean_rosegold', 'soft cerulean blue paired with crisp white and subtle rose-gold', '苍蓝配纯白与玫瑰金', '蓝白玫瑰金配色', 'material', '穿搭配色方案', 'mat_combos', '清爽明朗又带柔和暖金点缀的贵族学院与海洋风高级配色。', '贵族少年、航海少女、白天班清朗角色。', '玫瑰金扣件比纯黄铜更显温柔精致。', '清朗苍蓝搭配洁白衬衣与精致玫瑰金饰件的明快优雅配色', { swatch: '#4f769e' }],
  ];

  for (const r of rows) {
    add(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11]);
  }

  window.PROMPT_CURATED_PARTS.push(items);
})();
