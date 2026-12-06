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
    // ===== 动作：餐馆经营与美食互动 (act_tavern, +10) =====
    ['e8_act_polish_glass', 'calmly polishing a crystal wine glass with a crisp white cloth', '双手擦拭晶莹高脚酒杯', '擦酒杯|吧台动作', 'action', '餐馆互动', 'act_tavern', '一只手捏住杯脚、另一只手用洁白亚麻布从容擦拭水晶高脚杯，优雅老练。', '午夜调酒师、酒吧老板娘、高冷男侍者。', '最经典不尴尬的吧台日常互动姿势。', '从容拿着洁白布巾细心擦拭一只晶莹高脚酒杯'],
    ['e8_act_shake_cocktail', 'dynamically shaking a vintage metal cocktail shaker', '摇晃复古金属调酒雪克杯', '摇调酒壶|花式调酒', 'action', '餐馆互动', 'act_tavern', '双手轻握复古银色调酒雪克杯在胸前利落摇晃，专业帅气又充满动感。', '午夜调酒师、帅气吧台雇员、活动宣传图。', '微扬嘴角与飞起的一两缕碎发能让动态更生动。', '双手利落握持复古金属调酒雪克杯在胸前优雅摇晃'],
    ['e8_act_pour_coffee', 'pouring steaming hot coffee from a long-spout copper kettle', '拎起铜壶高冲现煮咖啡', '手冲咖啡|倒热饮', 'action', '餐馆互动', 'act_tavern', '手提长嘴雕花铜壶，细长深褐热流稳稳注入陶瓷杯并升腾温暖白雾。', '白天班咖啡师、温柔店员、治愈氛围插画。', '热气白雾能立刻拉满餐馆烟火气。', '手提长嘴复古铜壶优雅倾注出热气袅袅的香醇热饮'],
    ['e8_act_sprinkle_spice', 'delicately sprinkling a pinch of shimmering fantasy spices over dish', '撒下一撮发光奇幻香料', '撒香料|调味瞬间', 'action', '餐馆互动', 'act_tavern', '指尖轻捏一撮泛着微弱金紫魔光的神秘奇幻香料优雅撒向佳肴。', '奇幻主厨、炼金厨师、招牌菜研发宣传图。', '香料微光如细碎星尘点亮指尖与料理。', '指尖轻捏一撮泛着微光的神秘奇幻香料优雅撒落'],
    ['e8_act_toss_skillet', 'skillfully tossing sizzling ingredients in a heavy cast-iron skillet', '单手翻转平底铁锅颠勺', '颠勺|大火炒菜', 'action', '餐馆互动', 'act_tavern', '单手发力颠起黑铁锅，金黄火焰与鲜香食材在半空划出诱人弧线！', '资深主厨、热血后厨立绘、营业高燃瞬间。', '配自下而上的暖橘炉火打光极具大片感。', '单手熟练颠起平底铁锅、食材在暖橘火光中腾跃翻飞'],
    ['e8_act_taste_soup', 'gently blowing on and tasting hot soup from a silver spoon', '用银勺轻尝热汤试味', '尝汤试味|品汤动作', 'action', '餐馆互动', 'act_tavern', '手执银勺微微吹气、专注轻尝一口热气腾腾的秘制浓汤，神态认真温柔。', '主厨研发新菜、温柔厨娘、白天后厨日常。', '半闭双眸专注品味的神态非常治愈。', '手执长柄银勺轻吹热气并专注试味一口秘制浓汤'],
    ['e8_act_plate_bread', 'arranging freshly baked crusty loaves onto a rustic wooden board', '把刚出炉面包摆上木盘', '摆盘面包|烘焙出炉', 'action', '餐馆互动', 'act_tavern', '戴着隔热布手套将刚出炉金黄酥脆的欧包轻摆上原木托盘，暖香扑鼻。', '甜点烘焙师、元气见习学徒、晨间开店插画。', '加一点面粉微尘在围裙上生活感直接封顶。', '将刚出炉金黄酥脆的复古面包细心摆放在原木托盘上'],
    ['e8_act_write_chalkboard', 'writing daily menu specials neatly on a wooden chalkboard with chalk', '在黑板菜单书写今日特供', '写菜单黑板|开店准备', 'action', '餐馆互动', 'act_tavern', '手捏粉笔微微侧身在复古木框小黑板上认真写画今日招牌菜单。', '开店前准备、老板娘日常、经营界面氛围图。', '提醒负向避免黑板上出现乱码假字，画成简洁粉笔图案线条。', '手持粉笔微侧身在复古木框黑板上认真书写今日特供菜单'],
    ['e8_act_pull_chair', 'graciously pulling out a dining chair with a welcoming gesture', '为客人拉椅子优雅引座', '引座拉椅|贵族礼仪迎客', 'action', '餐馆互动', 'act_tavern', '单手扶住雕花木椅背微微欠身、另一手优雅引客入座的顶级侍者礼仪。', '复古执事、高级女侍者、贵宾接待剧情。', '白手套与微躬挺拔背脊尽显教养。', '单手扶椅微欠身、以优雅绅士礼仪引客人入座'],
    ['e8_act_push_teacart', 'pushing an ornate vintage wooden dessert trolley laden with pastries', '推着摆满茶点的复古木餐车', '推茶点餐车|甜品车', 'action', '餐馆互动', 'act_tavern', '双手轻扶复古黄铜扶手、优雅推着摆满精致三层甜点与茶壶的木质餐车。', '女仆长、甜品侍者、维多利亚下午茶主题。', '全身像或七分身最适合展示精致餐车。', '优雅推着一辆摆满精致茶壶与三层甜点的复古木质茶点餐车'],

    // ===== 动作：日常自然站姿与小动作 (act_daily, +10) =====
    ['e8_act_hands_in_pockets', 'strolling casually with both hands tucked loosely into coat pockets', '双手插兜随性漫步', '双手插兜|随性走路', 'action', '日常姿态', 'act_daily', '双手轻松插进风衣或长裤口袋、步履从容自然，酷飒松弛毫无摆拍感。', '男侦探、冷峻帅哥、街头酷妹、休闲立绘。', '大衣下摆随脚步微微后扬动感更自然。', '双手随性插在风衣口袋中、从容漫步的松弛姿态'],
    ['e8_act_stretching_arms', 'raising arms overhead in a lazy relaxed morning stretch', '伸懒腰舒展慵懒姿态', '伸懒腰|打哈欠舒展', 'action', '日常姿态', 'act_daily', '双臂高举舒展、微微仰头放松的清晨或打烊后慵懒伸懒腰动作。', '通宵炼金师、刚开店学徒、治愈系日常插画。', '能自然展现修长腰线与轻盈活人感。', '高举双臂惬意舒展身躯的慵懒伸懒腰姿态'],
    ['e8_act_rub_nape', 'bashfully rubbing the back of neck with one hand while smiling shyly', '单手挠头/摸后颈羞涩笑', '挠后颈|害羞抓头', 'action', '日常姿态', 'act_daily', '单手轻摸后颈、眼神微移略带腼腆不好意思笑的经典二次元可爱动作。', '阳光男学徒、笨拙诚实猎人、傲娇破防差分。', '特别适合表达「被夸奖不好意思」或「搞砸小事」。', '单手腼腆轻摸后颈、带着几分害羞笑意的自然姿态'],
    ['e8_act_window_hug_knees', 'sitting quietly on a wooden windowsill hugging knees while gazing outside', '坐在窗台抱膝望向窗外', '坐窗台抱膝|文艺发呆', 'action', '日常姿态', 'act_daily', '蜷腿抱膝静坐于复古木窗台边、柔和侧光照亮侧颜，文艺忧郁感拉满。', '雨夜思考、忧郁学者、幽灵少女氛围插画。', '窗畔侧光打在发丝与肩头极其出片。', '静坐复古木窗台边轻抱双膝、温柔望向窗外的文艺姿态'],
    ['e8_act_carry_suitcase', 'holding a vintage leather travel suitcase casually by one side', '单手拎复古行李箱/提篮', '拎行李箱|旅人出发', 'action', '日常姿态', 'act_daily', '单手自然垂拎一只贴满旧旅签的皮质行李箱或藤篮，满载启程故事感。', '远道而来的客人、旅行商人、离家冒险少女。', '全身像最适合表现修长身姿与旅途风尘。', '单手从容拎着一只做旧复古皮革旅行箱的启程姿态'],
    ['e8_act_chair_reading', 'lounging cross-legged in a vintage armchair engrossed in a book', '靠椅背翘腿悠闲阅读', '窝椅子看书|翘腿阅读', 'action', '日常姿态', 'act_daily', '舒舒服服倚在软垫扶手椅里翘腿翻阅古籍，安静优雅又自带贵气。', '学者、贵族午后、老板娘休息时光。', '适合室内暖光氛围与书籍特写。', '惬意倚靠复古扶手椅、优雅翘腿专注翻阅厚重书籍的休闲姿态'],
    ['e8_act_walk_wave_back', 'turning back mid-stride with a lively greeting wave', '边走边回头招手打招呼', '回头招手|元气打招呼', 'action', '日常姿态', 'act_daily', '迈步向前同时轻快回头挥手示意「快跟上」，极具动态与互动代入感！', '元气向导、结伴冒险、阳光店员宣传图。', '长发与披风顺着回身方向扬起最生动。', '迈步前行中轻快回头挥手打招呼的灵动互动姿态'],
    ['e8_act_warm_hands', 'cupping hands near lips gently blowing warm breath in chilly air', '轻搓双手取暖哈气', '哈气暖手|冬日动作', 'action', '日常姿态', 'act_daily', '寒风里拢起双手凑近唇边轻轻哈出温热白雾，惹人怜爱又冬日氛围拉满。', '雪夜来客、冬日皮肤、小红帽少女。', '鼻尖和指节添一丝微红真实感爆棚。', '拢起双手凑近唇边轻哈白雾取暖的冬日温柔姿态'],
    ['e8_act_adjust_scarf', 'gently tucking and adjusting a cozy scarf around neck with bowed head', '低头整理围巾/系鞋带', '整理围巾|低头细心动作', 'action', '日常姿态', 'act_daily', '微微低垂眼帘、双手细心整理颈间厚围巾或领结，安静温柔极有生活感。', '冬日出行、严谨执事、温柔姐姐日常抓拍。', '自然垂落的睫毛是画面最迷人的焦点。', '微微低首、双手细心整理颈间厚实围巾的温柔生活感姿态'],
    ['e8_act_embrace_breeze', 'spreading arms gently with closed eyes welcoming the cool evening breeze', '双臂展开迎风闭眼享受', '迎风张臂|自由舒展', 'action', '日常姿态', 'act_daily', '轻扬下巴闭目感受夜风或海风拂过发丝衣摆，自由空灵极具电影感。', '屋顶/甲板吹风、深海船长、精灵少女CG。', '头发与大摆长裙朝同一风向飘逸舒展。', '微微仰首闭目、舒展双臂惬意迎接清风拂面的自由姿态'],

    // ===== 动作：优雅礼仪、折扇与书茶互动 (act_grace, +9) =====
    ['e8_act_fan_half_face', 'holding an ornate vintage folding fan delicately obscuring lower face', '轻摇复古折扇半遮下半张脸', '折扇遮半脸|犹抱琵琶', 'action', '优雅互动', 'act_grace', '手执蕾丝或彩绘折扇轻掩鼻尖与红唇，唯独露出一双含情或狡黠的迷人眼眸！', '贵族贵妇、东方美人、腹黑军师/商人。', '把双眼画得极具神采就能瞬间勾魂。', '优雅手执复古折扇轻掩下半张脸、唯露一双含情深眸的古典姿态'],
    ['e8_act_sip_black_tea', 'poisedly raising a delicate porcelain teacup to lips for a gentle sip', '优雅端杯轻抿红茶', '品茶动作|轻抿红茶', 'action', '优雅互动', 'act_grace', '小指微翘克制优雅、轻托描金瓷杯凑近唇边浅尝一口香醇红茶。', '下午茶贵宾、维多利亚大小姐、挑剔美食评委。', '杯碟端平、动作轻巧不要像大口牛饮。', '举止从容优雅地轻托描金骨瓷茶杯凑近唇边浅抿红茶'],
    ['e8_act_tap_chin_fan', 'thoughtfully tapping chin with the edge of a closed folding fan', '执折扇轻点下巴思索', '折扇点下巴|儒雅思索', 'action', '优雅互动', 'act_grace', '收拢雕花折扇轻轻抵住下颌，眼神流转若有所思，风度翩翩又略带腹黑。', '东方公子、精明掌柜、智囊型奇幻角色。', '半身像或胸像最能凸显从容智性气质。', '手持合拢的复古折扇轻抵下颌、目光流转思索的儒雅姿态'],
    ['e8_act_throne_cheek_rest', 'seated regally on a carved high-back chair resting cheek on one hand', '坐雕花扶手椅单手撑颐（王座姿）', '王座坐姿|撑脸俯视', 'action', '优雅互动', 'act_grace', '端坐高背雕花椅中、手肘支于扶手单手慵懒撑颐俯视前方，王者压迫感封顶！', '血族领主、暗黑女王、顶级Boss/主视觉海报。', '配合微仰拍低机位气场直接拉满。', '端坐古典高背雕花扶手椅中、单手慵懒撑颐俯视前方的威严王座坐姿'],
    ['e8_act_twirl_skirt', 'gracefully twirling mid-dance while lifting flaring skirt edges', '提起裙摆轻盈旋转起舞', '提裙旋转|翩翩起舞', 'action', '优雅互动', 'act_grace', '双指轻捏大摆裙缘轻盈旋转，裙裾如盛开的花朵般飞扬绽放。', '洛丽塔少女、庆典舞会、精灵花妖全身像。', '长发与飘带随着旋转离心力甩出优美弧线。', '双指轻提大摆裙缘、裙裾如花绽放般轻盈旋转起舞的灵动姿态'],
    ['e8_act_knight_kneel', 'kneeling respectfully on one knee in a solemn chivalric oath', '单膝优雅跪地行骑士礼', '单膝骑士礼|宣誓效忠', 'action', '优雅互动', 'act_grace', '单膝落地、一手轻抚胸口或拄剑垂首行庄重骑士礼，极富古典宿命浪漫！', '骑士护卫、忠诚执事、剧情名场面CG。', '披风自然垂落地面形成稳固三角形构图。', '单膝庄重跪地、一手抚胸行古典骑士宣誓礼的忠诚优雅姿态'],
    ['e8_act_clasped_lady_stand', 'standing gracefully with hands neatly folded over lower waist', '双手轻叠小腹标准淑女站姿', '淑女站姿|端庄交叠手', 'action', '优雅互动', 'act_grace', '双手轻柔交叠置身前小腹、肩背挺拔微侧身，尽显名门闺秀与高级侍者教养。', '正统维多利亚女仆长、贵族千金、标准像立绘。', '永不出错的优雅基础站姿。', '身姿端庄挺拔、双手轻柔交叠置于小腹前的优雅名门淑女站姿'],
    ['e8_act_pet_black_cat', 'affectionately cradling and gently stroking a sleek black cat in arms', '优雅抚摸怀中黑猫', '抱猫抚摸|撸黑猫', 'action', '优雅互动', 'act_grace', '单臂温柔托抱一只金瞳黑猫、另一手轻抚猫首，神秘与治愈瞬间合体！', '魔女、老板娘、午夜异族贵妇。', '黑猫与主人眼神同步看向镜头特别有灵气。', '怀抱一只金瞳黑猫并用指尖温柔轻抚猫首的神秘治愈姿态'],
    ['e8_act_check_pocket_watch', 'looking down attentively at an open antique brass pocket watch in palm', '手执怀表低头查看时间', '看怀表|核对时间', 'action', '优雅互动', 'act_grace', '单手托起翻盖的黄铜古董怀表低首端详表盘，严谨准时又充满神秘宿命感。', '严谨执事、时间法师、午夜打烊前的掌柜。', '表链从马甲口袋优雅垂弧连接怀表细节满分。', '掌心托起翻盖黄铜古董怀表、微垂眼帘专注核对时间的优雅姿态'],

    // ===== 动作：持武器、施法与动态转身 (act_combat, +9) =====
    ['e8_act_unsheathe_blade', 'dramatic instant of drawing a gleaming sword halfway from its scabbard', '拔剑出鞘寒光一闪瞬间', '拔剑瞬间|居合拔刀', 'action', '战斗奇幻', 'act_combat', '左手按鞘、右手紧握剑柄将冷银长刃拔出半截的蓄势瞬间，剑拔弩张张力拉满！', '东方剑仙、女骑士、肉鸽拔刀斩技能卡面。', '刃口点出一道锐利冷白寒光极其帅气。', '左手按鞘右手拔刃出鞘半截、刃口泛起冷冽寒光的蓄势拔剑瞬间'],
    ['e8_act_twohand_greatsword', 'poised combat stance gripping a heavy greatsword or spear with both hands', '双手握巨剑/长枪蓄力架势', '双手巨剑|长枪战姿', 'action', '战斗奇幻', 'act_combat', '重心压低、双手稳健握持巨剑或长枪斜横身侧，爆发力与威严感兼具。', '重装女骑士、资深地牢猎手、肉鸽重击卡面。', '武器比例修长霸气，注意双手握柄位置自然对齐。', '重心微沉、双手稳健紧握长柄战刃蓄力迎敌的凌厉战斗架势'],
    ['e8_act_palm_magic_blast', 'thrusting one open palm forward unleashing a luminous arcane shockwave', '单手推掌释放冲击魔法波', '推掌施法|魔力冲击', 'action', '战斗奇幻', 'act_combat', '一只手掌朝向镜头前推、掌心爆开耀眼几何魔法阵与流动魔力波，透视冲击力爆表！', '皇家魔导师、炼金爆破师、肉鸽进攻法术卡。', '前景手掌略微放大做近大远小透视。', '单掌朝前凌厉推出、掌心绽放耀眼几何魔法阵与魔力波纹的施法姿态'],
    ['e8_act_midair_cast', 'leaping weightlessly in mid-air casting spells with billowing robes', '跃起腾空凌空施法俯冲', '腾空施法|空中飘浮战姿', 'action', '战斗奇幻', 'act_combat', '双脚离地优雅腾空、长袍披风向下方剧烈翻卷飘散，史诗大片感扑面而来。', '高阶魔女、翼族猎手、SSR卡面大招演出。', '全身像留足脚下腾空空间更有失重感。', '双足离地凌空腾跃、长袍与发丝翻飞施法的史诗动态战斗姿态'],
    ['e8_act_dual_daggers_guard', 'agile crouching guard crossing twin curved daggers in front', '双持短刃交叉防御酷飒姿', '双匕首防御|刺客战姿', 'action', '战斗奇幻', 'act_combat', '身形轻伏如蓄力猎豹、双手反握两柄精致银匕首在胸前利落交叉护身。', '暗影刺客、森林敏捷猎手、肉鸽防御/反击卡。', '眼神从交叉双刃上方凌厉直视前方酷呆了。', '身形敏捷微伏、双持精致银刃交叉护于胸前的凌厉刺客防御架势'],
    ['e8_act_superhero_land', 'dynamic low one-knee landing pose bracing hand on ground', '单膝落地缓冲蓄势待发', '单膝落地|战姿缓冲', 'action', '战斗奇幻', 'act_combat', '跃落后单膝稳稳落地、指尖轻触地面缓冲并抬眼凝视前方，帅气爆棚！', '怪物猎人、游侠、动作感拉满的出场CG。', '披风在背后如波浪般缓缓落下极有惯性美感。', '单膝利落落地缓冲、单手撑地并锐利抬眸凝望前方的酷飒出场姿态'],
    ['e8_act_whip_chain_arc', 'sweeping a long silver chain or leather whip in a dramatic wide arc', '甩动长鞭/锁链大弧度挥击', '甩长鞭|锁链攻击', 'action', '战斗奇幻', 'act_combat', '手腕发力挥出修长皮革长鞭或暗银锁链在画面中划出优美S形引导弧线！', '恶魔猎人、驯兽师、暗黑女王、肉鸽控制卡。', '锁链/鞭影顺着画幅边缘环绕能完美框住主体。', '利落甩动修长暗银锁链在周身划出凌厉大弧线的动感战斗姿态'],
    ['e8_act_prayer_shield', 'clasping hands in solemn prayer summoning a translucent holy barrier', '双手合十祈祷召唤圣光护盾', '祈祷护盾|治愈施法', 'action', '战斗奇幻', 'act_combat', '十指交扣抵于胸前闭目低颂、周身泛起温暖金白圣光微粒与守护光环。', '圣洁牧师、月光大祭司、肉鸽格挡/治疗卡面。', '光效柔和通透不要糊住角色面容。', '双手虔诚交扣于胸前祈祷、周身流转温暖圣光微粒的守护施法姿态'],
    ['e8_act_aim_flintlock', 'coolly aiming an ornate antique flintlock arcane pistol forward', '举起复古魔导火枪冷静瞄准', '复古火枪瞄准|魔导手枪', 'action', '战斗奇幻', 'act_combat', '侧身挺拔、单手稳稳举起雕花黄铜复古燧发魔导手枪冷静瞄准画外目标。', '海盗女船长、蒸汽赏金猎人、血源风格猎手。', '选复古雕花燧发/转轮样式，切忌现代战术手枪。', '侧身稳健举起一支精致雕花黄铜复古魔导火枪冷静瞄准的帅气姿态'],

    // ===== 构图与景别：景别裁切 (comp_shot, +6) =====
    ['e8_comp_extreme_lip_eye', 'intimate extreme close-up cropping diagonally across eyes and lips', '极近唇眼局部氛围特写', '局部特写|五官氛围裁切', 'composition', '景别', 'comp_shot', '极度贴近的电影感局部裁切，只聚焦灵动双眸、泪痣与微张红唇的极致质感。', '高颜值氛围壁纸、角色预告PV、剧情高光瞬间。', '五官刻画精度要求极高，不适合当全身参考图。', '极近距离聚焦双眸、睫毛与精致唇部细节的电影感局部特写'],
    ['e8_comp_env_upper', 'medium wide upper-body environmental portrait showing cozy surroundings', '含环境景深的宽景半身像', '环境半身像|场景人像', 'composition', '景别', 'comp_shot', '人物占画面约一半，同时清晰交代身后复古木架、药水瓶或烛火餐馆氛围。', '游戏剧情CG、角色宣传横幅、社交封面。', '需要纯色抠图做立绘时别用此词。', '人物半身与身后温暖复古室内环境自然融合的宽景环境人像'],
    ['e8_comp_seated_full', 'full-body seated portrait showing character from head to shoes on vintage chair', '坐姿完整全身入画', '坐姿全身像', 'composition', '景别', 'comp_shot', '完整呈现角色从头顶到鞋履优雅落座于复古座椅或吧台凳上的全身构图。', '贵族肖像、优雅女客、王座风格角色立绘。', '竖图比例能同时兼顾优美裙摆与精致鞋靴。', '从头顶至鞋履完整入画的优雅坐姿全身肖像构图'],
    ['e8_comp_char_familiar', 'balanced dual-subject composition of character and magical pet companion', '人物与宠物/使魔双主体构图', '人宠同框|使魔合影', 'composition', '景别', 'comp_shot', '明确安排角色本体与身侧/怀中使魔（黑猫、小龙、发条鸟）主次分明的互动同框。', '魔女、驯兽师、老板娘与招牌吉祥物海报。', '人物占主视觉75%，使魔做趣味呼应点缀。', '角色主体与可爱奇幻使魔互动呼应的双主体平衡构图'],
    ['e8_comp_lonely_back_wide', 'cinematic wide shot of lone back silhouette facing vast fantasy horizon', '背影大远景孤独氛围图', '大远景背影|史诗孤独感', 'composition', '景别', 'comp_shot', '辽阔苍茫的雾林、黑潮海岸或古堡前，一道孤身披风背影极具史诗寂寥感。', '章节过场图、世界观概念氛围图、结局插画。', '不适合看清角色五官与细节服饰。', '辽阔奇幻天幕下展现孤身披风背影的史诗级电影感大远景构图'],
    ['e8_comp_card_popout', 'dynamic full-body trading-card splash pose bursting slightly beyond inner frame', '卡牌立绘全身破框跃出感', '破框立绘|卡面大招构图', 'composition', '景别', 'comp_shot', '全身动态极具张力、裙摆武器或魔法特效仿佛跃出画框的商业抽卡立绘构图。', '肉鸽稀有角色卡、SSR抽卡立绘、商店海报。', '四周留出干净纯色安全边便于后期合成卡框。', '充满跃动张力、裙摆与特效极具破框冲击力的商业卡牌全身立绘构图'],

    // ===== 构图与景别：拍摄视角 (comp_angle, +7) =====
    ['e8_comp_fisheye_fun', 'playful slight fisheye wide-angle lens perspective', '鱼眼广角夸张趣味镜头', '鱼眼镜头|广角趣味视角', 'composition', '视角', 'comp_angle', '画面边缘微弯、近处手部或脸庞俏皮放大的潮流宽广角夸张视角。', '元气少女、潮酷亚文化、古灵精怪魔术师。', '轻微鱼眼最有趣，过度畸变会把脸拉变形。', '带有俏皮夸张近大远小透视的轻度广角鱼眼趣味镜头'],
    ['e8_comp_peeking_frame', 'intimate candid peeking perspective through doorway or sheer curtain', '窥视感门缝/帘后偷拍视角', '门缝偷窥视角|帘后视角', 'composition', '视角', 'comp_angle', '前景虚化的门框、半掩纱帘或木柱遮挡一角，营造神秘故事感与电影偷拍氛围。', '午夜神秘食客初登场、悬疑侦探剧情CG。', '前景遮挡只占画面一角，切勿挡住角色脸部。', '透过微虚化的前景门框与轻纱帘隙捕捉人物的电影感神秘视角'],
    ['e8_comp_lying_topdown', 'direct top-down overhead shot looking down at character reclining gracefully', '仰躺床榻/草地的正上方俯拍', '正顶拍仰躺|躺姿俯拍', 'composition', '视角', 'comp_angle', '镜头垂直向下拍摄仰躺于花草或天鹅绒软榻上的角色，长发如扇面在四周铺展绝美！', '花妖精灵、午睡日常、唯美哥特睡美人CG。', '铺开的长发与裙摆本身就是绝佳画面装饰。', '垂直正上方俯拍仰躺人物、长发与裙摆如花朵铺展的唯美构图'],
    ['e8_comp_ground_shoes_up', 'ultra-low ground-level upward angle emphasizing boots and towering silhouette', '贴地仰拍凸显裙摆与鞋履', '贴地仰拍|显腿长低机位', 'composition', '视角', 'comp_angle', '镜头几乎贴近地面微微上扬，把长靴、翻飞披风与修长双腿拍出两米气场！', '酷飒御姐、女海盗船长、高冷骑士全身立绘。', '注意把脸部依然清晰保持在画面上方黄金区。', '几乎贴近地面向上仰拍、极大拉长腿部比例与披风气场的酷飒低机位视角'],
    ['e8_comp_mirror_dual', 'artistic dual-perspective portrait showing both character and ornate mirror reflection', '镜中倒影双重视角构图', '镜面双重构图|照镜视角', 'composition', '视角', 'comp_angle', '透过复古雕花铜镜同时呈现角色的背侧身与镜中精致正脸，文艺悬疑拉满。', '梳妆老板娘、幽灵古堡女主、双面人格隐喻CG。', '提醒画面中镜内外服饰发色保持严格一致。', '通过复古雕花镜面同时呈现人物背侧影与镜中精致正脸的双重视角构图'],
    ['e8_comp_water_reflection', 'serene symmetrical portrait mirrored cleanly on still dark water surface', '水面/玻璃倒影对称构图', '水面倒影|镜面水影', 'composition', '视角', 'comp_angle', '角色立于浅水或雨后石板之上，清晰微漾的倒影构成上下梦幻对称构图。', '深海人鱼、雨夜黑潮街头、凄美奇幻主视觉。', '水中倒影可微微泛起一圈涟漪增加灵动感。', '清晰微漾的暗色水面倒影与人物形成梦幻对称的唯美构图'],
    ['e8_comp_running_tracking', 'cinematic dynamic tracking shot capturing character mid-run with motion sweep', '奔跑中动态跟拍微斜视角', '奔跑跟拍|追逐动态视角', 'composition', '视角', 'comp_angle', '镜头随奔跑中的角色同步侧向微斜跟拍，发丝衣角向后疾飞，故事紧迫感十足！', '雾葬橡林逃脱/追猎、元气报童赶路、肉鸽冲锋。', '人物主体保持清晰锐利，仅在边缘带轻微动势。', '镜头随人物奔跑同步微斜跟拍、发丝与披风向后疾飞的电影感动态视角'],

    // ===== 构图与景别：构图法与设定图 (comp_layout, +7) =====
    ['e8_comp_golden_spiral', 'harmonious classical golden-spiral composition guiding eye directly to face', '黄金螺旋经典美学构图', '黄金螺旋|斐波那契构图', 'composition', '构图法', 'comp_layout', '利用飘带、长发、披风与手臂弧线自然卷成黄金螺旋，把观众视线死死锁向眼眸。', '大师级精装插画、主视觉海报、高阶立绘。', '最百搭的高级美学布局，几乎不挑题材。', '借助衣摆与发丝弧线构成黄金螺旋、将视线自然引向双眸的经典美学构图'],
    ['e8_comp_s_curve', 'graceful flowing S-curve body and fabric composition', 'S形曲线优雅引导构图', 'S形构图|流线优雅构图', 'composition', '构图法', 'comp_layout', '从头颈倾斜、腰胯微扭到垂坠裙摆或长尾流畅连成优雅S形，柔美灵动绝不僵硬。', '优雅女性立绘、精灵、狐娘、古典舞者。', '彻底告别死板直立圆柱体站姿。', '从肩颈倾斜至衣摆飘带连成优雅流畅S形曲线的灵动构图'],
    ['e8_comp_triangle_stable', 'stately classical Renaissance triangular composition', '三角形稳固古典油画构图', '三角形构图|油画稳重构图', 'composition', '构图法', 'comp_layout', '头顶为顶点、宽大裙摆或斗篷向左右下方舒展成稳固等腰三角形，庄严大气。', '贵族肖像、古堡夫人、坐姿全图、神圣大祭司。', '古典名画最爱的稳重神圣构图法。', '以人物头部为顶点、宽大斗篷与裙摆舒展成稳固古典三角形的庄严构图'],
    ['e8_comp_outfit_breakdown', 'professional character costume breakdown sheet with isolated accessory callouts', '服装拆解配件展示设定表', '服饰拆解表|配件设定图', 'composition', '设定图', 'comp_layout', '主立绘旁整齐排列帽子、胸针、袖口纹样与随身道具的局部特写拆解，美术交接神器！', '团队美术规范定稿、外包/队友对齐服装细节。', '建议16:9横图+纯浅灰底，方便 Alvin 和队友直接参考！', '专业角色服装设定拆解表，在全身立绘一侧整齐排列饰品、纹样与道具局部特写'],
    ['e8_comp_front_back_sheet', 'clean front-and-back dual-view character turnaround sheet on flat light gray background', '正面+背面双视图精简设定表', '正背双视图|精简设定图', 'composition', '设定图', 'comp_layout', '比三视图更省画幅、分辨率更高的标准正面+背面全身并排设定图。', '快速确认正背面服装与发型设计、降像素前基准图。', '比三视图更不容易把单张脸画小画糊！', '纯净浅灰底上并排呈现同一角色清晰正面与背面全身的双视图设定表'],
    ['e8_comp_tarot_medallion', 'ornate circular medallion or vintage tarot-card border framing character', '圆形画框/徽章塔罗构图', '徽章构图|塔罗框构图', 'composition', '构图法', 'comp_layout', '人物优雅居中于精致雕花圆环、星月拱门或复古塔罗牌几何装饰框内，仪式感爆棚！', '游戏图标、头像框、卡牌原画、慕夏/新艺术风。', '需要纯角色抠图立绘时不要加画框。', '人物优雅居于复古雕花星月圆环与塔罗装饰框内的古典仪式感构图'],
    ['e8_comp_eastern_negspace', 'poetic eastern ink-art composition with generous serene negative space', '东方留白负空间意境构图', '大留白构图|东方意境', 'composition', '构图法', 'comp_layout', '人物偏居画幅一隅，大面积纯净留白留给诗意云雾、枝影或文案标题，极度高级。', '新中式/水墨风海报、章节标题页、清冷剑仙。', '留白区保持极度干净通透，切忌乱塞杂物。', '人物雅致偏居一隅并保留大片纯净呼吸留白的东方诗意负空间构图'],

    // ===== 光影与画风：光向与光效 (ls_dir, +7) =====
    ['e8_ls_butterfly_light', 'flattering soft frontal butterfly beauty lighting from slightly above', '正面柔和蝴蝶光（美人光）', '蝴蝶光|美人棚拍光', 'lighting', '光向', 'ls_dir', '主光位于正面略高处，在鼻尖正下方投出一小片蝴蝶状柔影，极其凸显五官立体与高颜值！', '女主特写、看板娘头像、高颜值肖像立绘。', '最讨喜、最不容易画脏脸的人像打光法。', '主光自正上方柔和洒落、立体修饰五官与颊骨的经典美人蝴蝶光'],
    ['e8_ls_split_light', 'dramatic crisp half-face split lighting dividing light and shadow', '锐利硬质电影半脸分割光', '半脸光|明暗分割光', 'lighting', '光向', 'ls_dir', '光线从正侧90度切入，将面庞精准一分为二，一半明亮一半隐入深邃阴影，悬疑爆表！', '黑市情报商、双面反派、暗影刺客、推理剧CG。', '阴影侧的眼睛留一点微弱高光会格外勾人。', '正侧方切入、将人物面庞精准划分为明暗两半的戏剧性电影分割光'],
    ['e8_ls_full_silhouette', 'stunning high-contrast full backlight silhouette with blazing golden rim', '强烈剪影全逆光（黑影金边）', '剪影逆光|金边暗影', 'lighting', '光效', 'ls_dir', '强光直藏人物身后，主体沉入深邃暗调剪影、唯独发丝肩线燃起耀眼金边！', '神秘Boss登场、夕阳重逢CG、强剪影海报。', '不适合用来展示清晰服装花纹，专攻极致氛围。', '强烈逆光将主体映作深邃剪影、发丝与肩线勾勒出耀眼金边的震撼背光'],
    ['e8_ls_dual_rim', 'sculpted dual side rim lights tracing both left and right edges', '双侧夹光（左右轮廓双描边）', '双侧轮廓光|夹光打光', 'lighting', '光向', 'ls_dir', '左右两侧各打一束清冷或冷暖对比边缘光，把人物立体感从黑暗背景中彻底托出。', '午夜黑潮异族、炫酷战斗卡面、深色服饰主角。', '左暖右冷双侧夹光色彩层次最绝！', '左右双侧轮廓光精准勾勒人物两侧边缘、极具立体雕塑感的双侧夹光'],
    ['e8_ls_overcast_soft', 'even gentle diffused overcast daylight with clean soft shadows', '柔和漫射阴天均匀散射光', '阴天漫射光|柔和自然光', 'lighting', '光向', 'ls_dir', '毫无刺眼死黑阴影的均匀柔和自然漫射光，最准确还原服饰本身固有色。', '角色三视图定稿、服装配色设定、森系清新插画。', '做资产原画基准参考时非常实用。', '无刺眼硬影、精准还原服装固有色彩的柔和均匀阴天自然漫射光'],
    ['e8_ls_venetian_blinds', 'moody slanted venetian-blind shadow stripes cast across face and torso', '高处斜射百叶窗条纹光影', '百叶窗光影|条纹阴影', 'lighting', '光效', 'ls_dir', '复古窗棂或百叶窗投下的斜向明暗光带掠过眼眸与衣襟，黑色电影侦探感直接封顶！', '侦探办公室、午后慵懒室内、悬疑/爵士复古风。', '让最亮的一道光带恰好落在双眼上最惊艳。', '透过复古窗棂斜射而入、恰好掠过双眸与衣襟的电影感条纹明暗光影'],
    ['e8_ls_water_caustics', 'shimmering aquatic water-caustics light ripples dancing over skin and cloth', '水波折射粼粼焦散光影', '水波焦散光|水中光斑', 'lighting', '光效', 'ls_dir', '宛如阳光穿透清澈水面折射出的流动网状粼粼水光斑点，清透梦幻！', '深海人鱼、夏日水畔少女、黑潮浅海异族。', '淡青与碎金交织的细密水光纹最灵动。', '如阳光穿透清澈水波折射出的流动粼粼网状焦散光影轻舞在衣裙与肌肤上'],

    // ===== 光影与画风：氛围光 (ls_mood, +9) =====
    ['e8_ls_abyssal_bio', 'ethereal deep-sea bioluminescent cyan and violet underwater glow', '幽蓝深海微光水下氛围', '深海微光|水下荧光氛围', 'lighting', '氛围光', 'ls_mood', '幽深靛蓝海水中漂浮着细碎青紫生物荧光微粒，神秘静谧、紧扣黑潮主题。', '深海人鱼歌姬、午夜深海异客、海底幻想CG。', '留一处暖色或亮青光点亮面部防止全图太暗。', '幽深靛蓝海底泛起细腻青紫生物荧光的神秘深海氛围光'],
    ['e8_ls_misty_dawn', 'serene misty early-dawn twilight blending cool blue mist and rose-gold horizon', '薄雾弥漫黎明晨曦冷暖光', '黎明晨曦光|薄雾晨光', 'lighting', '氛围光', 'ls_mood', '清晨薄雾中冷冽青灰与天际第一缕玫瑰金晨光交融，充满希望与温柔静谧。', '打烊后的清晨、森林早起采药、旅途启程。', '色彩过渡极度柔美高级。', '薄雾轻笼、清冷晨蓝与柔和玫瑰金曦光交融的静谧黎明氛围光'],
    ['e8_ls_campfire_sparks', 'cozy flickering orange campfire glow with drifting tiny embers', '篝火摇曳橘红暖影与火星', '篝火暖光|火星飘散', 'lighting', '氛围光', 'ls_mood', '夜色森林里温暖跳跃的橘红篝火照亮半张脸，空中飘浮几粒柔和暖橘火星。', '森林露营猎手、野外烹饪料理、冒险夜谈CG。', '火星小巧稀疏点缀即可，别糊满画面。', '摇曳温暖的橘红篝火侧光照亮脸庞、夜色中零星飘浮着微亮暖橘火星'],
    ['e8_ls_starry_milkyway', 'quiet nocturnal illumination bathed in silvery starlight and distant nebula', '繁星银河夜空微光笼罩', '星空微光|银河夜色', 'lighting', '氛围光', 'ls_mood', '澄澈夜空繁星与微弱银辉静静洒满发梢与肩头，浪漫浩瀚。', '占星师、屋顶夜话、星灵异族、午夜主题。', '保持人脸有柔和微光勾勒避免糊成黑影。', '沐浴在澄澈银河与细碎银色星辉微光中的静谧浪漫夜空氛围'],
    ['e8_ls_rainy_lanterns', 'atmospheric rainy-night reflections with warm amber streetlamp bokeh', '雨夜潮湿反光与暖黄街灯光晕', '雨夜街灯光|湿润反光', 'lighting', '氛围光', 'ls_mood', '冷蓝雨夜中复古煤气街灯在湿润石板与油布斗篷上晕开温暖琥珀光晕，电影感绝了！', '雨夜赴约客人、复古侦探、黑潮雨夜氛围。', '冷雨蓝与暖灯黄的冷暖碰撞极度耐看。', '冷调雨夜中复古琥珀色暖黄街灯在湿润衣角晕开柔和光晕的电影氛围'],
    ['e8_ls_aurora_curtain', 'magical flowing emerald and violet aurora borealis sky glow', '极光青紫梦幻天幕光影', '极光氛围光|魔幻北极光', 'lighting', '氛围光', 'ls_mood', '北境夜幕垂落流动的翡翠青与淡紫极光，给银发和雪地镀上奇幻光辉。', '北境探险者、星灵祭司、奇幻史诗场景。', '极光色彩克制低饱和更显空灵神圣。', '夜幕垂落流动青紫极光、为人物发梢镀上空灵梦幻彩晕的奇幻天幕光'],
    ['e8_ls_golden_hour', 'lush warm golden-hour sunset glow bathing silhouette in amber light', '金色落日余晖温暖剪影光', '黄金时刻|落日余晖', 'lighting', '氛围光', 'ls_mood', '日落前最温柔的琥珀金斜阳铺满发丝与衣角，温暖怀旧又充满电影治愈感。', '白天班收尾、田园丰收、青春回忆与告别CG。', '长长的柔和暖阴影是黄金时刻的灵魂。', '被温柔浓郁的琥珀金色落日余晖与温暖长影包裹的电影感黄金时刻光影'],
    ['e8_ls_will_o_wisp', 'eerie floating spectral pale-green will-o-wisp lantern glow', '鬼火幽绿阴森奇幻氛围光', '幽绿鬼火光|灵异奇幻光', 'lighting', '氛围光', 'ls_mood', '几团幽幽飘浮的苍绿或蓝白磷火点亮暗黑密林与古堡，诡谲又充满奇幻张力。', '死灵法师、幽灵伯爵夫人、雾葬橡林午夜探索。', '磷火只作辅助冷色氛围光，注意别把人脸照得发绿难看。', '周身点缀数缕幽蓝苍绿漂浮灵火的神秘诡谲暗黑奇幻氛围光'],
    ['e8_ls_snowy_highkey', 'crisp luminous cold-white snowy daylight with soft drifting snowflakes', '漫天飘雪冷白高调漫射光', '雪景冷白光|飘雪柔光', 'lighting', '氛围光', 'ls_mood', '纯白雪地充当天然巨型反光板，漫天细雪飘落，画面清透高洁充满冬日诗意。', '雪原冬装、小红帽、银发/红衣高反差立绘。', '红/深蓝服饰在纯白雪光中视觉冲击力极强。', '漫天细雪轻舞、雪地柔和反射出清透高洁冷白漫射光的冬日氛围'],

    // ===== 光影与画风：上色技法与质感 (ls_render, +6) =====
    ['e8_ls_glass_impasto', 'luminous translucent glass-like semi-impasto highlights on skin and hair', '半透明玻璃质感厚涂高光', '玻璃感厚涂|通透高光画风', 'style_tag', '上色技法', 'ls_render', '发丝、肌肤与饰品边缘泛着清透如琉璃宝石般的细腻通透笔触高光，韩系/国风顶级美感！', '商业精品立绘、高颜值看板娘、精装插画。', '仅在受光边缘通透提亮，保持整体不油腻。', '带着清透琉璃般通透质感与细腻微光笔触的高级半厚涂上色'],
    ['e8_ls_palette_knife', 'expressive textured oil-painting palette-knife brushwork with rich impasto', '粗糙油画刮刀厚重肌理', '刮刀油画|厚重笔触质感', 'style_tag', '上色技法', 'ls_render', '饱满奔放的古典油画刮刀块面肌理，艺术张力与名画厚重感扑面而来。', '暗黑奇幻肖像、极乐迪斯科/古典油画艺术风。', '脸部五官保留细腻塑造，把粗放刮刀留在背景与大衣。', '富有表现力的古典油画刮刀厚重肌理与浓郁色彩笔触'],
    ['e8_ls_charcoal_sketch', 'expressive dry-brush charcoal and graphite vintage sketch texture', '干画笔炭笔复古素描质感', '炭笔素描|复古手绘草图', 'style_tag', '上色技法', 'ls_render', '粗颗粒画纸上略带飞白与排线的复古炭笔手绘质感，故事草稿与古籍图鉴感极强。', '手绘风菜谱插图、怪物图鉴页、回忆过场。', '单色或只点缀一抹复古暗红/淡金极有格调。', '保留细腻纸纹飞白与生动排线的复古干画笔炭笔手绘素描质感'],
    ['e8_ls_flat_vector', 'clean crisp modern flat editorial vector illustration with bold color blocks', '清爽扁平矢量插画色块感', '扁平插画|色块几何风', 'style_tag', '上色技法', 'ls_render', '边缘极度干净利落、大块纯色平涂配合精致几何概括的现代绘本/独立游戏画风。', 'UI图标、菜单插画、清爽现代独立游戏美术。', '极度考验大剪影与配色高级感。', '边缘锐利干净、大色块高度概括的现代高级扁平矢量插画质感'],
    ['e8_ls_ink_wash', 'expressive traditional Chinese ink-wash brushwork with wet-on-wet ink blooms', '水墨晕染留白写意笔触', '水墨写意|国画晕染', 'style_tag', '上色技法', 'ls_render', '焦浓重淡清的墨韵层次在宣纸上自然晕染、衣袂化作写意飞白，东方意境天花板！', '东方剑仙、水墨妖怪、国风过场动画。', '只在点睛处（如红唇、朱砂、金瞳）点一抹重彩最绝。', '宣纸水墨自然晕染与凌厉飞白笔触结合的东方写意国画质感'],
    ['e8_ls_colored_pencil', 'warm delicate hand-drawn colored-pencil hatching with tactile grain', '手绘彩铅细腻排线温度感', '彩铅手绘|绘本排线', 'style_tag', '上色技法', 'ls_render', '温柔细腻的彩色铅笔叠色排线与温暖手工纸感，充满童话绘本的亲切温度。', '儿童绘本风、温馨经营插画、治愈田园角色。', '适合低饱和暖色调与柔和自然光。', '带着温柔细腻叠色排线与手工温度的童话绘本彩铅手绘质感'],

    // ===== 光影与画风：项目专控 (ls_project, +4) =====
    ['e8_ls_chroma_key_bg', 'solid uniform chroma-key green or magenta background for clean cutout', '纯绿幕/纯洋红抠图专控底', '纯色抠图底|绿幕底', 'style_tag', '背景控制', 'ls_project', '方便一键自动抠除背景、导出透明PNG立绘的纯色高对比背景专控。', '批量生产游戏立绘、道具贴图、需要程序自动抠图时。', '穿绿衣的角色请改用浅灰底或洋红底，避免边缘反绿光。', '极度均匀纯净、无任何阴影杂物的单色抠图专用背景'],
    ['e8_ls_three_value_mass', 'clear three-value light-mid-dark tonal hierarchy for instant readability', '明度三大块清晰黑白灰层次', '黑白灰大关系|明度分级', 'style_tag', '项目专控', 'ls_project', '强迫画面拉开清晰明确的亮/灰/暗三大明度阶梯，缩到极小像素图标也绝不发糊！', '黑潮餐馆高密度像素原画、卡牌小头像必加神词！', '远看剪影和明度一目了然就是好设计。', '亮灰暗三大明度块面清晰拉开、缩至小尺寸依然极具辨识度的专业原画控制'],
    ['e8_ls_lowres_friendly', 'bold clean color shapes with minimal micro-clutter, pixel-downscale friendly', '角色大色块少细碎纹理（低分辨率友好）', '降像素友好|简洁大块面', 'style_tag', '项目专控', 'ls_project', '克制无意义的蚂蚁细碎蕾丝噪点，用概括利落的大色块保证降像素后依然干净惊艳。', 'Gemini原画 → 降像素 → Aseprite精修管线专属护航！', '与繁复巴洛克超写实微雕风格互斥。', '色彩块面概括利落、摒弃琐碎微噪点且极度适配降像素转绘的角色设计控制'],
    ['e8_ls_endesga_harmony', 'disciplined harmonious muted dark-fantasy color harmony with subtle hue-shifting', 'Endesga 69色邻近色克制压色引导', '压色板友好|色相偏移', 'style_tag', '项目专控', 'ls_project', '暗部自然冷偏、亮部微暖偏移且全图色相克制收束，压进 Endesga 64+5 色板零断层！', '《塞勒涅的黑潮餐馆》全员统一画风核心控制词！', '避开刺眼荧光纯色即可实现极高压色保真度。', '遵循暗部偏冷亮部微暖的细腻色相偏移与克制低饱和黑潮色板和谐控制'],

    // ===== 避坑负向词：解剖与构图 (neg_body, +5, negative: true) =====
    ['e8_neg_twisted_palm', 'backwards hands, twisted wrists, extra joints, broken fingers', '防手掌反长与指节扭曲', '防反手|防扭曲手腕', 'negative', '解剖避坑', 'neg_body', '专门拦截 AI 偶尔把左右手画反、手腕180度扭断或指节像章鱼的惊悚 bug。', '持武器、施法、托腮、递杯子等手部复杂动作必加。', '写进负向栏，可与基础修手词叠加。', '避免出现左右手反长、手腕怪异扭曲或指节畸形', { negative: true }],
    ['e8_neg_giraffe_neck', 'long giraffe neck, oversized head, bobblehead, tiny arms', '防脖子过长或头身比例失调', '防长颈鹿脖|防大头短手', 'negative', '解剖避坑', 'neg_body', '防止穿高领或露肩装时脖子越拉越长，或手臂画得过短显比例失调。', '半身、全身立绘及所有成年优雅体型推荐常驻。', '画Q版二头身时请取消 oversized head。', '避免颈部异常拉长、头身比例失调或手臂过短', { negative: true }],
    ['e8_neg_tangled_legs', 'tangled legs, fused legs, extra legs, twisted ankles, awkward feet', '防双腿打结交叉畸形', '防畸形腿|防脚踝扭曲', 'negative', '解剖避坑', 'neg_body', '防止坐姿叠腿、奔跑或穿长裙露脚时画出三条腿或双脚扭曲打结。', '坐姿全身、旋转起舞、穿长靴/凉鞋全身像必加。', '半身像或头像不需要。', '避免双腿异常交叉缠绕、多余腿部或脚踝扭曲变形', { negative: true }],
    ['e8_neg_melting_cloth', 'clothing fused with skin, melting sleeves, impossible fabric attachment', '防衣袖/衣摆无故融进身体皮肤', '防衣服融化|防布料穿模', 'negative', '解剖避坑', 'neg_body', '阻止复杂露肩装、分体袖或蕾丝边和皮肤边界模糊融为一体的 AI 常见穿帮。', '画分体袖、透肤纱袖、复杂绑带束腰时强烈推荐。', '写进负向栏即可。', '避免衣物袖口或绑带与皮肤边界异常融合粘连', { negative: true }],
    ['e8_neg_floating_seat', 'floating off chair, clipping through furniture, disconnected chair legs', '防坐姿椅子穿模悬空', '防坐姿穿模|防浮空', 'negative', '构图避坑', 'neg_body', '防止角色坐在吧台凳或扶手椅上时臀部悬空、裙摆直接穿透木椅靠背。', '王座坐姿、吧台高脚凳、窗台坐姿专用避坑。', '站姿立绘无需勾选。', '避免坐姿人物悬空未落座或身体裙摆穿透家具穿模', { negative: true }],

    // ===== 避坑负向词：面部与异族 (neg_face, +5, negative: true) =====
    ['e8_neg_melted_lashes', 'asymmetrical eyes, smudged muddy eyelashes, distorted iris', '防眼睛不对称或睫毛糊成黑块', '防大小眼糊睫毛', 'negative', '面部避坑', 'neg_face', '压制左右眼高低错位、眼线晕染成一团脏黑块或虹膜歪斜的问题。', '半身、牛仔镜头及所有需要精致颜值的角色立绘。', '写进负向栏。', '避免左右眼明显不对称、睫毛糊成脏黑团块或虹膜畸变', { negative: true }],
    ['e8_neg_missing_nose', 'missing nose, smudged nose, distorted nostrils, melted face', '防鼻梁消失或五官糊化', '防无鼻|防五官融化', 'negative', '面部避坑', 'neg_face', '防止远景或强光下鼻子完全消失变成伏地魔，或仰拍时鼻孔画得过重发黑。', '全身像、仰拍视角与强背光人像强烈推荐。', '常驻负向很安心。', '避免鼻梁结构消失、鼻孔突兀畸形或面部五官糊化', { negative: true }],
    ['e8_neg_crooked_teeth', 'crooked lips, uncanny teeth, excessive teeth, deformed mouth', '防嘴唇歪斜与诡异牙齿排布', '防诡异牙齿|防歪嘴', 'negative', '面部避坑', 'neg_face', '防止大笑、露虎牙或惊讶张嘴时 AI 画出密密麻麻一排恐怖细牙。', '露齿笑、小虎牙、战斗怒喝差分必加护航！', '闭嘴微笑可不加，张嘴必加。', '避免嘴唇歪斜畸形或口腔内出现过多不自然牙齿', { negative: true }],
    ['e8_neg_aged_wrinkles', 'deep nasolabial folds, harsh aging wrinkles, gaunt sunken cheeks', '防少女误出老气法令纹与苍老皱纹', '防显老|去法令纹', 'negative', '面部避坑', 'neg_face', '防止半厚涂或强侧光下把年轻少女/少年不小心画成满脸法令纹的沧桑老态。', '画年轻美少女、美少年、精灵角色时非常管用。', '画慈祥长者或沧桑大叔时千万别勾！', '避免年轻角色面部出现突兀老气的深法令纹或过度苍老皱纹', { negative: true }],
    ['e8_neg_vacant_stare', 'vacant lifeless stare, blank zombie eyes, robotic expression', '防双目无神空洞呆滞', '防死板眼神|防无神', 'negative', '面部避坑', 'neg_face', '阻止角色眼睛像塑料假眼一样呆滞空洞，保持灵动有焦点的活人神采。', '绝大多数有神采的人物立绘通用避坑。', '专门画「无高光黑化/古董人偶」时请取消勾选。', '避免人物双目空洞无神、视线呆滞或神情如木偶般僵硬', { negative: true }],

    // ===== 避坑负向词：画面清洁与画风 (neg_clean, +6, negative: true) =====
    ['e8_neg_modern_gadgets', 'smartphone, headphones, power lines, modern cars, neon billboards, wristwatch', '防莫名出现现代手机/耳机/电线杆', '防现代物件穿帮', 'negative', '风格避坑', 'neg_clean', '精准封杀奇幻酒馆里突然冒出智能手机、蓝牙耳机、电线杆或塑料水瓶的出戏穿帮！', '《黑潮餐馆》及一切奇幻古风角色强烈常驻！', '画现代都市或赛博朋克角色时记得关掉。', '严禁画面中出现智能手机、耳机、电线杆等任何现代违和物品', { negative: true }],
    ['e8_neg_cheap_particles', 'excessive lens flare, cheap glowing spam particles, blinding bloom', '防满屏廉价光污染与乱飞粒子', '去光污染|防乱飞特效', 'negative', '质感避坑', 'neg_clean', '遏制 AI 动不动往脸上糊满廉价大光斑、刺眼炫光和乱七八糟发光碎屑的坏毛病。', '所有精致耐看立绘与需压色原画强烈推荐！', '画面干净克制才显高级。', '避免满屏廉价刺眼的光斑炫光与杂乱无章的过量发光粒子污染画面', { negative: true }],
    ['e8_neg_halo_outline', 'ugly white cutout halo, thick muddy black outline, harsh sticker border', '防抠图边缘脏黑线或白边', '防白边脏边|去贴纸边', 'negative', '画面清洁', 'neg_clean', '防止人物外轮廓莫名裹着一圈丑陋粗糙的白边贴纸边框或发脏厚黑描边。', '纯色底角色立绘、准备转透明PNG或降像素的基准图。', '做Q版白边贴纸时才不需要。', '避免人物外轮廓出现粗糙发白的假抠图光晕或脏黑粗硬描边', { negative: true }],
    ['e8_neg_greasy_hair', 'greasy oily plastic hair highlights, overly airbrushed doll skin', '防AI典型油腻发丝塑料反光条', '去油腻发丝|去AI塑料味', 'negative', '质感避坑', 'neg_clean', '直击老AI图最讨厌的「油腻反光塑料条头发 + 过度磨皮硅胶脸」油味！', '追求自然手绘高级感、水彩/赛璐璐/半厚涂必加！', '能极大去除廉价网图感。', '避免油腻生硬的塑料条状头发高光与过度磨皮的廉价AI硅胶肤质', { negative: true }],
    ['e8_neg_gibberish_signs', 'gibberish text, garbled signage, random letters, speech bubbles', '防背景乱码文字与假招牌', '防乱码招牌|去气泡字', 'negative', '画面清洁', 'neg_clean', '阻止餐馆背景黑板、书籍封面或招牌上冒出一堆扭曲诡异的 AI 乱码假字母或气泡框。', '餐馆场景人像、拿菜单/书本动作强烈推荐！', '需要真实排版文字一律后期在设计软件里加。', '避免背景招牌、黑板或书页上出现扭曲乱码文字与多余漫画气泡框', { negative: true }],
    ['e8_neg_letterbox_bars', 'letterbox black bars, polaroid white border, film strip frame, collage grid', '防多余相册白边与裁切黑框', '去黑边白框|防拼贴框', 'negative', '画面清洁', 'neg_clean', '防止生成图上下自带两条电影黑边、拍立得白相框或莫名被切成多张拼贴图。', '需要满画幅立绘或卡面原画时常驻。', '专门做胶片相框或三视图时再取消。', '避免画面四周出现多余电影黑边、白边相框或意外多图拼贴网格', { negative: true }],
  ];

  for (const r of rows) {
    add(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11]);
  }

  window.PROMPT_CURATED_PARTS.push(items);
})();
