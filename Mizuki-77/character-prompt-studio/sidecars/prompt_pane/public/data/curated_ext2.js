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

  // === 扩充：陌生服饰与套装廓形 ===
  add('out_doublet', 'renaissance fitted doublet, slashed sleeves', '文艺复兴紧身短上衣（达布里特）', '达布里特|宫廷短马甲', 'outfit_set', '欧式/奇幻', '欧洲文艺复兴时期极具雕塑感的硬挺收腰男/女短上衣，常带开缝露衬袖。', '欧式贵族少年、剑士、吟游诗人、宫廷侍卫。', '比普通马甲更有中世纪宫廷历史厚度。', '剪裁硬挺、饰有复古滚边与开缝衬袖的文艺复兴达布里特短上衣');
  add('out_surcoat', 'medieval sleeveless surcoat with crest over tunic', '中世纪纹章罩袍（外袍）', '骑士罩袍|无袖战袍', 'outfit_set', '欧式/奇幻', '套在盔甲或内衫外的无袖长摆布袍，胸前常绣公会或家族纹章。', '王国护卫、圣骑士、公会委托人。', '前后开叉方便迈步，飘动感很帅。', '外搭绣有简约复古纹章的中世纪无袖长摆罩袍');
  add('out_chemise', 'loose ruffled cotton chemise blouse', '复古抽褶棉麻内衬裙/衬衫（衬裙）', '中世纪内衬衫|松垮白衬衫', 'outfit_set', '欧式/奇幻', '领口和袖口松松抽褶的柔软白棉麻上衣，最适合穿在紧身胸衣或背带裙里面！', '搭配 corset 紧身胸衣、女仆装、中世纪村姑或酒馆女侍的万能内搭。', '单独穿太像睡衣，外搭束腰或马甲立刻变精品。', '领口与袖口柔和抽褶的象牙白复古棉麻内衬衬衫');
  add('out_pelisse', 'regency long fitted pelisse coat', '摄政时期修身长外衣（佩利斯大衣）', '高腰长礼服大衣', 'outfit_set', '欧式/奇幻', '高腰线、前襟一排精致纽扣并垂落至脚踝的修身优雅古典大衣。', '秋冬季贵族女客、侦探小姐、维多利亚旅人。', '高腰剪裁极其显高显瘦。', '高腰修身剪裁、缀有精致扣饰的古典及踝佩利斯长外衣');
  add('out_cape_full', 'floor-length dramatic hooded travel cloak', '及踝长款旅行大斗篷', '长斗篷|旅人披风', 'outfit_set', '欧式/奇幻', '从双肩垂至脚踝的宽大厚重披风，神秘感和防风旅人感拉满。', '雨夜叩门的神秘食客、长途采购猎人、魔法师。', '想露里面穿搭时，写“斗篷自然向两侧敞开”。', '向两侧微微敞开、垂落及踝的厚实复古旅行长斗篷');
  add('out_poncho', 'woven fringed travel poncho', '流苏编织斗篷披肩（庞乔）', '游侠披肩|流苏披风', 'outfit_set', '欧式/奇幻', '套头式无袖民族/游侠风编织披肩，下摆带流苏，自由不羁。', '荒野猎人、异域香料商人、流浪旅人。', '配色选大地暖棕、暗红或橄榄绿最地道。', '下摆缀有流苏与几何织纹的异域旅人编织斗篷披肩');
  add('out_dirndl', 'alpine folk dirndl dress with laced bodice and apron', '欧式乡村束腰围裙裙（迪恩德尔）', '阿尔卑斯酒馆裙|乡村女侍裙', 'outfit_set', '餐馆/职业', '源自中欧传统酒馆的经典三件套：白泡泡袖内搭 + 绑带收腰连衣裙 + 素色或印花围裙！', '奇幻镇民酒馆/餐馆女侍者的绝对神级穿搭，比日式女仆装更有欧式奇幻味！', '颜色选墨绿/酒红/暖棕配奶白围裙超级耐看。', '极具欧式奇幻酒馆风情的传统束腰连衣裙配白泡泡袖与复古围裙');
  add('out_habit_scholar', 'layered arcane scholar robes with stole', '学者叠穿长袍与刺绣圣带', '学者袍|占星师长袍', 'outfit_set', '餐馆/职业', '多层轻薄布料叠穿，肩垂一条绣着星象几何符号的长条布带（圣带/披带）。', '魔导书学者、占星师、高智商异族客人。', '加眼镜和羊皮纸卷轴职业感拉满。', '肩垂星象刺绣长带的多层典雅奇幻学者长袍');
  add('out_pirate_blouse', 'billowy pirate poet shirt, wide sash, high boots', '浪漫海盗诗人衬衫穿搭', '大泡泡袖诗人衫|海港装', 'outfit_set', '欧式/奇幻', '敞开几颗扣子的飘逸大袖诗人衬衫配宽布腰带和长靴，潇洒狂放。', '海港走私商、深海食材供应商、不羁船长。', '黑潮餐馆靠海/深海食材线角色绝配！', '领口微敞的飘逸复古诗人衬衫搭配宽幅腰带与冒险长裤');
  add('out_pinafore', 'vintage pinafore dress over collared blouse', '复古背带罩裙（围裙式连衣裙）', '背带罩裙|田园洋装', 'outfit_set', '学院/日常', '像无袖背带裙一样的复古外罩连衣裙，内搭衬衫既乖巧又有童话感。', '爱丽丝风少女、甜点学徒、书店/菜园女孩。', '裙长到膝盖以下最复古优雅。', '白衬衫外搭剪裁乖巧的复古深色背带罩裙');
  add('out_bolero', 'cropped embroidered bolero jacket', '超短刺绣博莱罗小外套', '短款小披肩外套', 'outfit_set', '欧式/奇幻', '长度仅到胸下方的精致无扣小短外套，专门用来给连衣裙叠穿拉高腰线！', '维多利亚少女、舞者、优雅侍者叠穿神器。', '能把本来普通的连衣裙立刻穿出高级分层感。', '外搭一件剪裁至胸下方的精致暗金刺绣博莱罗超短外套');
  add('out_haori', 'flowing patterned haori jacket over modern or eastern clothes', '飘逸宽袖羽织外套', '羽织|和风外衫', 'outfit_set', '东方服饰', '不系扣、自然敞开的日式宽袖短/中长外衫，潇洒百搭。', '东方旅人、狐妖客官、和洋折衷混搭风。', '搭配西式衬衫马甲就是超火的“大正和洋折衷风”！', '敞开穿着、衣袂飘逸的暗纹复古宽袖羽织外套');
  add('out_taisho_hakama', 'Taisho Roman arrow-feather kimono with hakama and lace-up boots', '大正浪漫和洋折衷装（袴配皮靴）', '矢絣和服|女学生袴', 'outfit_set', '东方服饰', '华丽短振袖配深色百褶长袴、丝绒大蝴蝶结发饰与西式绑带短靴。', '复古东方书生/少女、茶馆女侍、高辨识度跨文化角色。', '配色浓郁复古（酒红+墨绿+奶白）非常出片。', '融合短振袖、深色长袴与复古绑带皮靴的大正浪漫和洋折衷穿搭');
  add('out_apothecary', 'herbalist apron with dried herb bundles and scissors', '草药师多袋皮围裙装', '药师装|花艺围裙', 'outfit_set', '餐馆/职业', '挂着干草药束、铜剪刀和记事本的厚实工装皮/帆布围裙，奇幻生活感拉满。', '魔法菜园负责人、采药少女、炼金原料商。', '配一顶软布帽或草帽更加生动。', '系着插有干草药束与黄铜剪刀的多口袋复古草药师围裙');
  add('out_waiter_vest', 'crisp bistro waiter vest, bow tie, long waist apron', '复古法式餐馆侍者三件套', '酒馆侍者|半身长围裙', 'outfit_set', '餐馆/职业', '白衬衫、精致领结、修身马甲配一条垂至小腿的洁白/深色长腰围裙。', '黑潮餐馆专业男/女侍应生标准工作服！', '比女仆装更正式优雅、男女通杀。', '白衬衫配修身马甲、领结与垂至小腿的复古法式餐馆长腰围裙');

  // === 扩充：领口/袖型/局部结构 ===
  add('part_peter_pan', 'rounded peter pan collar', '彼得潘圆角娃娃领', '娃娃领|圆翻领', 'outfit_part', '领口结构', '贴平锁骨、左右两片圆润可爱的扁平小翻领，复古乖巧显嫩。', '复古连衣裙、乖巧少女、暗黑瓷娃娃人偶。', '黑裙配雪白娃娃领是经典暗黑童话公式！', '乖巧复古的雪白圆角彼得潘娃娃领');
  add('part_sweetheart', 'sweetheart neckline', '心形领口（桃心领）', '桃心领', 'outfit_part', '领口结构', '胸前线条柔和弯出双弧形如爱心顶部，经典欧式礼服与紧身胸衣领型。', '维多利亚礼服、晚宴装、优雅紧身胸衣。', '修饰肩颈显温柔优雅。', '柔和典雅的复古桃心形领口剪裁');
  add('part_halter', 'halter neck with ribbon tie at nape', '挂脖系带领', '挂脖领|露肩背', 'outfit_part', '领口结构', '领带绕过颈后系紧、露出完整双肩与手臂线条，利落轻盈。', '舞者、夏日/异域角色、搭配歌剧长手套绝配。', '冬装大衣不适用。', '绕颈系带、清爽展露双肩线条的复古挂脖领口');
  add('part_cowl_neck', 'soft draped cowl neckline', '垂坠荡领（水波领）', '荡领|垂褶领', 'outfit_part', '领口结构', '柔软布料在锁骨处自然堆叠出几道优雅弧形垂褶，慵懒贵气。', '丝绸礼服、神秘占卜师、优雅异族女客。', '只适合丝绸、针织等垂顺面料。', '在胸前自然垂落优雅弧形褶皱的丝滑荡领');
  add('part_ascot', 'folded silk ascot tie with gem pin', '复古绅士阿斯科特宽领巾', '宽领巾|宝石领针', 'outfit_part', '领口结构', '叠塞在衬衫领口内并用一颗宝石胸针固定的宽幅丝绸领巾，老钱绅士标配。', '贵族男客、餐厅老派执事、优雅侦探。', '比普通领带复古十倍！', '领口优雅折塞丝绸宽领巾并别着一枚复古宝石领针');
  add('part_juliet_sleeves', 'juliet sleeves, puffed shoulder with tight long forearm', '朱丽叶袖', '上泡下紧长袖', 'outfit_part', '袖型结构', '肩头一小段圆润小泡泡袖，下面接紧身修长直袖，比羊腿袖更秀气纤细。', '文艺复兴少女、温柔精灵、童话公主。', '既甜美又不会把肩膀拉得太宽。', '肩部小巧蓬松、手臂纤细贴合的文艺复兴朱丽叶袖');
  add('part_batwing', 'draped dolman batwing sleeves', '蝙蝠宽袖（落肩宽袖）', '蝙蝠袖|斗篷袖', 'outfit_part', '袖型结构', '腋下剪裁极其宽大如蝙蝠翼般垂坠连至腰侧，慵懒神秘。', '占卜师、午夜异族、暗黑宽袍法师。', '抬手时轮廓剪影极其好看。', '腋下宽大垂坠、举手间飘逸灵动的慵懒蝙蝠袖');
  add('part_slashed_sleeves', 'renaissance slashed puff sleeves showing contrasting inner fabric', '文艺复兴开缝露衬袖', '割裂袖|露里布泡泡袖', 'outfit_part', '袖型结构', '深色外袖故意剪出竖向开口，让里面浅色丝绸内衬微微蓬出，历史感爆棚！', '宫廷护卫、吟游诗人、高阶奇幻贵族。', '红配白或深蓝配金内衬极其华贵。', '外袖开缝露出撞色丝绸内衬的古典文艺复兴开缝袖');
  add('part_ruffled_cuffs', 'layered lace ruffled cuffs peeking from jacket sleeves', '外套袖口探出的层叠蕾丝袖边', '荷叶袖口|公主袖口', 'outfit_part', '袖型结构', '修身燕尾服或大衣袖口故意露出一截白色褶皱蕾丝内衬袖边，精致度拉满！', '贵族执事、吸血鬼、哥特礼服必杀细节。', '极小一笔却能让整套深色西装瞬间变贵十倍。', '深色外套袖口优雅探出一截层叠白色蕾丝花边内袖');
  add('part_bustle', 'victorian bustle back drapery skirt', '维多利亚臀垫后褶裙摆', '巴斯尔裙|后蓬裙摆', 'outfit_part', '裙型下摆', '正面相对平整、臀后层层叠起华丽褶皱与大蝴蝶结的 19 世纪宫廷裙型。', '侧面或回眸视角展示维多利亚贵族女装时惊艳全场。', '正正面看不到后蓬效果，务必配侧身或回眸！', '后摆层叠蓬松并饰有大蝴蝶结的维多利亚巴斯尔裙摆');
  add('part_circle_skirt', 'full sweeping circle skirt', '大摆旋转圆裙', '大摆裙|伞裙', 'outfit_part', '裙型下摆', '平铺如整圆、走动转身时如花朵般大幅扬起的丰盈优雅长裙。', '转身动态、复古女侍、魔法少女。', '配一条硬纱衬裙撑起弧度更美。', '走动间如花瓣般大幅轻盈扬起的复古大摆伞裙');
  add('part_bloomers', 'peeking ruffled vintage bloomers under short skirt', '裙下微露的复古灯笼衬裤（南瓜裤）', '灯笼裤|复古打底裤', 'outfit_part', '裙型下摆', '短裙摆下方若隐若现一圈白色花边蓬松灯笼裤，可爱复古又防走光。', '哥特洛丽塔、童话少女、小魔女。', '露出一点蕾丝边即可，非常端庄俏皮。', '短裙摆下若隐若现的白色花边复古灯笼衬裤');
  add('part_breeches', 'tailored knee breeches tucked into tall boots', '塞进长靴的修身马裤', '骑马裤|贵族短马裤', 'outfit_part', '裙型下摆', '大腿略宽松、膝下收紧并利落塞进高筒皮靴的古典欧洲裤型。', '骑士、猎人、帅气执事、蒸汽朋克男/女角。', '比普通现代直筒牛仔裤奇幻一百倍！', '剪裁干练、裤脚利落塞入高筒皮靴的复古欧式骑马裤');
  add('part_cape_asymmetric', 'single-shoulder asymmetrical short cloak', '单肩不对称披风', '单肩披风|猎人肩披', 'outfit_part', '局部外套', '只斜搭在一侧肩膀上的干练短披风，另一侧完全解放手臂方便挥武器。', '地牢猎人、剑士、游侠、帅气男/女角。', '不对称剪影在二次元人设里辨识度极高！', '斜搭在单侧肩头、利落帅气的不对称奇幻短披风');
  add('part_keyhole', 'subtle teardrop keyhole cutout at chest', '胸前水滴形镂空领口', '水滴镂空|锁骨小开口', 'outfit_part', '领口结构', '高领下方开出一小枚精致水滴形镂空，优雅克制又有透气设计感。', '法系礼服、改良旗袍、精致二次元上衣。', '保持小巧精致，避免开得太大显俗气。', '高领下方点缀一小枚精致优雅的水滴形镂空');

  // === 扩充：鞋袜与配饰 ===
  add('acc_spats', 'vintage buttoned leather spats over shoes', '复古扣绊鞋罩（护踝鞋盖）', '维多利亚鞋罩|斯帕茨鞋套', 'accessory', '鞋袜', '套在皮鞋脚踝与鞋面上的浅色排扣帆布/皮质鞋盖，一秒穿回维多利亚蒸汽时代！', '绅士执事、蒸汽朋克侦探、复古旅人全身像。', '极其冷门但极其加分的年代考据细节。', '脚踝处扣着浅米色排扣复古维多利亚鞋罩');
  add('acc_ribbon_socks', 'ivory ankle socks with delicate lace ruffle trim', '花边蕾丝堆堆短袜', '蕾丝短袜|白花边袜', 'accessory', '鞋袜', '袜口饰有一圈细密荷叶蕾丝边的象牙白短袜，搭玛丽珍鞋绝配。', '复古少女、洛丽塔、田园女侍。', '比过膝袜更显乖巧轻盈。', '袜口镶有细密蕾丝花边的象牙白复古短袜');
  add('acc_stirrup_tights', 'matte opaque tights with subtle vertical stripe', '复古竖暗纹哑光连裤袜', '暗纹裤袜|复古打底袜', 'accessory', '鞋袜', '哑光不反光的深棕或黑灰连裤袜，带极细竖纹拉长腿部线条。', '冬装立绘、学院风、端庄女老板。', '哑光材质比反光丝袜更显复古奇幻质感。', '修饰腿型的哑光深色细竖暗纹复古连裤袜');
  add('acc_chelsea_boots', 'vintage low-heel leather ankle boots', '做旧低跟复古短靴', '切尔西靴|踝靴', 'accessory', '鞋袜', '实用百搭的做旧皮革及踝短靴，适合长时间在餐厅走动或林间行走。', '店长、厨师、日常镇民、侦探。', '不抢戏但非常符合现实逻辑。', '线条利落的做旧深棕皮革复古低跟短靴');
  add('acc_ribbon_heels', 'ballet-style cross-laced ribbon heels', '交叉绑带芭蕾复古跟鞋', '脚踝绑带鞋', 'accessory', '鞋袜', '缎带沿脚踝优雅交叉缠绕打结的复古低跟鞋，柔美仙气。', '精灵、舞者、童话大小姐。', '配浅色长裙或裸踝最显优雅。', '缎带沿脚踝优雅交叉系结的复古芭蕾跟鞋');
  add('acc_lace_gloves_short', 'delicate sheer black lace wrist gloves', '透肤短款蕾丝腕手套', '蕾丝短手套', 'accessory', '手部配饰', '仅至手腕的半透明黑/白蕾丝短手套，精致复古且不挡长袖袖口。', '维多利亚下午茶、哥特少女、贵族女客。', '配长袖泡泡袖或喇叭袖时选短手套不会打架。', '精致镂空的半透明复古蕾丝短款腕手套');
  add('acc_leather_gauntlet', 'articulated metal-plated leather gauntlet', '关节护手/轻型臂铠', '骑士手甲', 'accessory', '手部配饰', '皮革手套外侧覆盖分节雕花金属护甲，刚柔并济。', '女骑士、近战肉鸽角色、高阶守卫。', '注意保持五指关节清晰灵活。', '覆盖精致分节做旧金属护片的奇幻骑士手甲');
  add('acc_top_hat_mini', 'tilted miniature Victorian top hat with feathers and rose', '歪戴迷你维多利亚小礼帽', '迷你礼帽|哥特小高帽', 'accessory', '头饰帽类', '拳头大小斜别在发间的精致小高帽，点缀羽毛、干花玫瑰与齿轮。', '哥特少女、蒸汽朋克、奇幻魔术师。', '比大高帽更可爱俏皮，还不挡发型。', '斜别在发间、缀有羽毛与丝绒玫瑰的迷你维多利亚小礼帽');
  add('acc_chef_toque', 'soft pleated white chef toque hat', '复古软褶厨师帽', '主厨帽|软厨师帽', 'accessory', '头饰帽类', '柔软微倾的白色褶皱厨师帽，一眼锁定主厨职业身份。', '厨师长、烘焙甜点师。', '画太高像烟囱，略矮微斜的复古软帽更好看。', '微斜佩戴的复古白色软褶厨师帽');
  add('acc_maid_headdress', 'classic lace ruffle headband headdress', '经典蕾丝花边发箍（女仆发带）', '女仆发饰|蕾丝发带', 'accessory', '头饰帽类', '带白色波浪蕾丝边与两侧垂落细丝带的复古布艺发箍。', '餐馆女侍、维多利亚女仆、洛丽塔。', '比整个帽子更透气，完美保留发型和兽耳。', '饰有细密白色蕾丝花边与垂落丝带的复古布艺发箍');
  add('acc_bonnet', 'vintage ribbon-tied lace bonnet', '系带复古软帽（波奈特帽）', '婴儿/淑女软帽|花边软帽', 'accessory', '头饰帽类', '包裹后脑、帽檐一圈蕾丝花边并在下巴系宽丝带的 19 世纪淑女软帽。', '古典洛丽塔、暗黑瓷娃娃、维多利亚庄园少女。', '自带极强古典洋娃娃辨识度！', '帽檐缀满蕾丝并在颈侧系着宽缎带的维多利亚复古软帽');
  add('acc_hairpin_moon', 'silver crescent moon hairpin with hanging pearls', '银质新月流苏发簪', '月亮发钗|珍珠流苏簪', 'accessory', '头饰帽类', '弯月造型银簪垂落细小珍珠链，点题《塞勒涅》月神餐馆！', '盘发老板娘、东方/奇幻混搭角色。', '低发髻插一支新月簪绝美。', '发髻间斜插一枚垂落细小珍珠链的银质新月发簪');
  add('acc_brooch_cameo', 'antique cameo brooch pinned at collar', '复古浮雕宝石领扣胸针（卡梅奥）', '浮雕胸针|领口胸针', 'accessory', '颈饰耳饰', '椭圆金属花边镶嵌古典侧脸浮雕或暗红宝石，别在领结或披肩正中。', '维多利亚贵族、餐厅老板娘、古典吸血鬼。', '披肩斗篷和丝带领结的最佳点睛扣件。', '领口正中别着一枚做旧金框古典浮雕宝石胸针');
  add('acc_pendant_vial', 'tiny glowing potion vial necklace', '发光迷你魔法药水瓶吊坠', '药瓶项链|萤火瓶挂坠', 'accessory', '颈饰耳饰', '软木塞封口的小玻璃瓶吊坠，内含一滴发光冷青或紫罗兰药液。', '炼金学徒、黑潮女巫、神秘药剂师。', '既是精致项链又能充当胸前一点柔和微光。', '颈间垂挂着一只装有发光冷青色药液的迷你玻璃瓶吊坠');
  add('acc_messenger_bag', 'weathered leather satchel bag with brass buckles', '做旧黄铜扣皮革斜挎书包', '邮差包|冒险挎包', 'accessory', '随身挂饰', '厚实复古皮质斜挎包，包口塞着卷起的羊皮纸或几株草药。', '送信员、采购员、见习学者。', '斜挎背带能自然在胸前切出好看的斜线层次。', '斜挎一只塞着羊皮纸卷的做旧黄铜扣皮革邮差包');
  add('acc_key_ring', 'antique ornate skeleton keys hanging at waist', '腰间悬垂的复古镂空大钥匙串', '雕花钥匙|掌柜钥匙', 'accessory', '随身挂饰', '挂在腰带上的两三把做旧铜铁雕花大钥匙，充满掌柜与神秘地窖感。', '餐馆掌柜、地窖管理员、古老庄园管家。', '非常贴合黑潮餐馆地窖/仓库设定！', '腰带侧边悬垂着几把做旧雕花复古铜钥匙');
  add('acc_folding_fan', 'ornate lace or painted folding fan', '复古蕾丝/彩绘折扇', '蕾丝折扇|半遮面折扇', 'accessory', '随身挂饰', '半掩唇角的黑蕾丝折扇或东方彩绘折扇，神秘优雅又有戏剧互动。', '贵族名媛、神秘情报客、东方贵宾。', '手执折扇半遮下半张脸极易出神图！', '指尖轻执一把精致复古蕾丝折扇微遮唇角');
  add('acc_rosary_chain', 'delicate silver waist chain with crescent charms', '银质新月细腰链', '腰链|挂链', 'accessory', '随身挂饰', '垂挂在深色裙腰或马裤侧边的纤细银链与小吊坠，走动间闪着微光。', '深色哥特裙、暗黑奇幻穿搭破闷神器。', '深色衣服加一条细金属腰链瞬间高级。', '深色裙腰垂挂着一条缀有细小新月吊坠的精致银腰链');
  add('acc_plague_mask_side', 'ornate brass bird mask worn on side of head', '斜戴发侧的雕花鸟嘴半面具', '半面具|狂欢节面具', 'accessory', '头饰帽类', '斜扣在头侧或手持的威尼斯/炼金雕花面具，神秘又不妨碍露全脸。', '午夜假面舞会异客、神秘炼金医生。', '挂在头侧既保留恐怖/神秘符号又露得出漂亮五官。', '发侧斜戴着一枚精致雕花的复古暗金半面具');
  add('acc_scarf_bandana', 'rustic patterned neck bandana', '田园/猎人印花三角领巾', '三角巾|脖巾', 'accessory', '领口配饰', '随意系在脖颈上的暗红或深绿棉质方巾，干练又带户外烟火气。', '采购猎人、菜园帮工、元气学徒。', '比丝绸领结更接地气、更有冒险味。', '颈间随意系着一条复古暗红色印花棉质三角领巾');

  // === 扩充：动作、光影与细节质感 ===
  add('act_holding_menu', 'holding a leather-bound restaurant menu', '手持复古皮面菜单', '拿菜单|推荐菜品', 'action', '餐馆互动', '单手托着烫金皮面菜单微笑介绍，餐厅经营游戏招牌姿势。', '老板娘迎客、侍者点单立绘。', '菜单封面别写密密麻麻小字，画简洁月神徽记即可。', '手捧一本复古烫金暗纹皮面菜单微笑示意');
  add('act_sniffing_aroma', 'gently wafting and savoring warm dish aroma, eyes softly closed', '闭眼轻嗅料理香气', '闻香味|陶醉美食', 'action', '餐馆互动', '微闭双眼、一手轻扇香气，露出幸福陶醉神情。', '美食鉴赏客人、试菜厨师、好评反馈立绘。', '配一缕极淡暖白香气丝带视觉超治愈。', '微闭双眸、面露陶醉神情轻嗅眼前料理的诱人香气');
  add('act_sharpening_knife', 'wiping or resting a gleaming chef knife calmly', '从容擦拭/握持主厨刀', '拿菜刀|主厨气场', 'action', '餐馆互动', '手握精致主厨刀冷静擦拭，兼具专业厨艺与“随时能去地牢砍怪”的反差帅！', '双身份厨师长、强势后厨雇员。', '别画成血腥恐怖，保持专业利落的器物光泽。', '神态从容专业地握持擦拭一柄精致寒光主厨刀');
  add('act_holding_basket', 'carrying a woven wicker basket full of fresh herbs and vegetables', '手挎装满新鲜蔬果的藤编篮', '提菜篮|采摘食材', 'action', '餐馆互动', '臂弯挎着装满嫩绿魔法蔬菜与蘑菇的复古藤篮，自然生动。', '魔法菜园采收角色、田园少女立绘。', '篮里放 2~3 种大轮廓蔬果（蘑菇/胡萝卜/香草）别塞太碎。', '臂弯轻挎着一只装满新鲜草药与奇幻蘑菇的复古藤编篮');
  add('act_holding_potion', 'holding a glowing glass potion bottle up to eye level', '举起发光药水瓶端详', '看药水|炼金实验', 'action', '战斗奇幻', '指尖捏着发光玻璃药瓶举到眼前仔细观察，药液微光映亮指尖与脸庞。', '炼金工坊角色、神秘药剂商人。', '绝佳的内生光源动作，画面氛围自动升档！', '指尖轻捏一只散发微光的玻璃药水瓶举至眼前细致端详');
  add('act_bowing_butler', 'polite butler bow with one hand over chest', '单手抚胸优雅执事礼', '躬身行礼|迎宾礼', 'action', '优雅互动', '一手优雅轻抚胸前、微微欠身致意，礼仪感与贵气满分。', '餐厅执事、资深侍者、高雅迎宾。', '微倾 15 度即可，弯腰太低会遮住上半身衣服。', '一手优雅轻抚胸前、微微欠身行礼的复古执事迎宾姿');
  add('act_holding_umbrella', 'holding an ornate black lace parasol over shoulder', '肩扛复古黑蕾丝洋伞', '撑洋伞|哥特伞', 'action', '优雅互动', '单手轻扶精致蕾丝洋伞搭在肩头，极富维多利亚与暗黑大小姐风情。', '哥特洛丽塔、吸血鬼白日出行、优雅女客。', '伞面别太大遮满全屏，留出天空和人物呼吸空间。', '单手优雅轻扶一柄精致黑蕾丝复古洋伞搭于肩头');
  add('act_playing_lute', 'strumming a wooden fantasy lute', '怀抱复古木质鲁特琴弹奏', '弹琴|吟游演奏', 'action', '优雅互动', '怀抱圆腹木质鲁特琴轻拨琴弦，洒脱浪漫。', '酒馆驻唱吟游诗人、文艺旅人客人。', '注意手指贴合琴颈自然不扭曲。', '神情陶醉地怀抱复古雕花木质鲁特琴轻拨琴弦');
  add('act_drawing_bow', 'nocking an arrow on a curved wooden hunting bow', '挽弓搭箭备战姿', '拉弓|猎人射箭', 'action', '战斗奇幻', '侧身引弓、眼神锐利锁定前方，动态与张力极强。', '雾葬橡林猎人、肉鸽远程攻击卡面。', 'AI 偶尔把弓弦画断，写清“完整绷紧的弓弦”。', '侧身拉满猎弓、目光锐利锁定前方的飒爽战斗姿态');
  add('act_kneeling_inspect', 'crouching gracefully to inspect a glowing mushroom or herb', '轻蹲观察发光草药/食材', '蹲姿|采摘姿势', 'action', '餐馆互动', '单膝微曲轻蹲地面，指尖轻触微光奇幻蘑菇，充满探索故事感。', '雾葬橡林采集 CG、菜园观察。', '注意脚部与裙摆落地自然不穿模。', '姿态轻盈地半蹲身子，专注观察地面散发微光的奇幻草药');
  add('mat_embossed_leather', 'tooled leather with floral embossed relief', '压花雕纹皮革', '雕花皮|浮雕皮具', 'material', '布料材质', '表面压印古典藤蔓花纹的厚实手工皮革，近看极显质感。', '腰带、护臂、魔导书封皮、邮差包。', '比光面黑皮高级得多。', '表面压印古典藤蔓浮雕纹路的手工复古皮革');
  add('mat_organza', 'sheer iridescent organza overlay', '半透明微光欧根纱', '透视薄纱|虹彩纱', 'material', '布料材质', '轻盈挺括、在光线下泛起淡淡珍珠微光的半透明薄纱外层。', '精灵礼服、幽灵异客裙摆、梦幻袖纱。', '叠加在深色裙外能造出极美的朦胧层次。', '轻盈挺括、泛着柔和微光的半透明欧根纱外层');
  add('mat_fur_trim', 'soft faux-fur collar and cuff trim', '温暖毛绒滚边（领口/袖口）', '毛领|毛绒镶边', 'material', '纹样工艺', '沿斗篷领口与袖边镶一圈蓬松柔软的浅色或深色绒毛，华贵又保暖。', '冬日旅人斗篷、贵族大衣、北境猎人。', '蓬松毛边能很好地柔化硬朗盔甲或厚大衣。', '领口与袖缘镶嵌着柔软蓬松的复古绒毛滚边');
  add('mat_tarnished_silver', 'oxidized tarnished silver filigree', '做旧氧化黑银雕花', '复古做旧银|暗银饰', 'material', '金属装饰', '凹槽泛黑、高点微亮的做旧古董银工艺，哥特与月神绝配。', '新月发簪、腰链、哥特胸针、颈环吊坠。', '比刺眼亮不锈钢高级十个档次。', '工艺细腻、带有岁月氧化阴影的做旧复古银雕花配件');
  add('mat_wool_tweed', 'textured herringbone wool tweed', '人字纹粗花呢毛料', '粗花呢|复古呢料', 'material', '布料材质', '带细腻编织颗粒的英伦复古粗花呢，沉稳书卷气与侦探感拉满。', '侦探风衣、马甲、贝雷帽、学院外套。', '选深棕、灰绿、藏青最经典。', '织纹细腻沉稳的英伦复古粗花呢毛料');
  add('mat_striped_fabric', 'subtle vintage vertical pinstripe fabric', '复古细竖条纹布料', '暗条纹|马戏/执事条纹', 'material', '纹样工艺', '优雅细密的竖向条纹，自带修身拉长效果与维多利亚复古绅士感。', '执事马甲、蒸汽朋克衬裙、暗黑童话裤装。', '条纹选低对比暗纹，避免粗黑白斑马纹太抢眼。', '低调优雅的复古细竖条纹织物');
  add('light_backlight_haze', 'soft golden hour haze behind silhouette', '黄昏暖金柔雾逆光', '金色逆光|日落柔雾', 'lighting', '光效', '夕阳暖金微雾从背后漫开，整个人物笼罩在温柔怀旧的余晖中。', '傍晚开店瞬间、吉卜力/新海诚治愈风。', '保留面部正面补光，别把脸逆光拍成黑炭。', '温暖柔和的日落金雾自背后漫开，为人物镀上温柔余晖');
  add('light_underlight_mystery', 'subtle upward warm glow from lantern or cauldron', '自下而上的炉火/药锅微光', '底光|锅火映脸', 'lighting', '光向', '微弱暖光或魔法青光从下方料理锅/提灯映照脸庞，戏剧氛围极强。', '午夜烹煮神秘料理、炼金熬药特写。', '底光太强会显恐怖片感，配柔和环境补光就变温馨神秘。', '下方提灯与料理锅散发柔和微光轻柔映亮面庞');
  add('light_top_halo', 'soft overhead spotlight creating gentle hair halo', '头顶柔和聚光发丝光环', '顶光光环|神圣顶光', 'lighting', '光向', '一束柔和顶光点亮发顶与肩头，宛如自带圣洁舞台感。', '重要角色登场、塔罗/圣职立绘。', '注意别在眼窝下投出太深的黑眼影。', '柔和顶光在发顶与肩头点亮一圈典雅高光');
  add('sty_ink_wash_accent', 'delicate watercolor and ink line synergy', '钢笔淡彩清雅画风', '钢笔淡彩|清新插画', 'style_tag', '上色技法', '利落黑色钢笔线条配轻透明快的水彩淡彩，精致轻盈像欧洲旅行手账。', '田园角色、美食草图、轻松治愈氛围。', '非常适合清新明亮角色。', '细腻钢笔线条结合透明轻盈淡彩的手绘插画质感');
  add('sty_dramatic_ink', 'bold comic ink shadows with clean colors', '强墨影硬核漫画感', '硬派墨影|粗黑阴影', 'style_tag', '上色技法', '大块利落的纯黑阴影块搭配克制色彩，冲击力和辨识度爆表。', '地下城猎人、暗黑肉鸽卡面、硬派男性。', '甜美少女风慎用。', '大块利落黑影与克制色彩碰撞的硬派漫画质感');
  add('sty_soft_cel_pastel', 'soft modern anime cel with gentle gradients', '现代柔和轻渐变赛璐璐', '柔光赛璐璐|现代番剧', 'style_tag', '上色技法', '在硬边赛璐璐里融入一丁点柔和过渡渐变，既有二次元清爽又不显僵硬。', '现代高质量二次元立绘、乙女/治愈番剧。', '比纯厚涂更容易保持跨图统一。', '细腻清爽的现代柔和轻渐变赛璐璐动画质感');
  add('neg_uncanny_smile', 'creepy overly wide smile, too many teeth', '防诡异咧嘴大笑/过多牙齿', '防假笑|防诡异牙齿', 'negative', '面部避坑', '防止微笑变成恐怖片般的露齿假笑或画出密密麻麻怪牙。', '所有露齿笑或微笑角色推荐勾选。', '想画恐怖反派怪笑时不要勾。', '避免诡异僵硬的大笑或刻画过度细密的牙齿', { negative: true });
  add('neg_wrong_clothing', 'modern jeans, sneakers, t-shirt, smartphone, wristwatch', '防现代服饰穿帮（奇幻必加）', '防穿帮|去现代物品', 'negative', '风格避坑', '防止奇幻世界观角色莫名穿上运动鞋、牛仔裤或兜里揣手机！', '黑潮餐馆所有奇幻角色强烈建议常驻！', '画现代都市或赛博朋克时记得取消。', '严禁出现现代牛仔裤、运动鞋、手机等破坏奇幻世界观的现代穿帮物品', { negative: true });
  add('neg_over_exposed', 'overexposed, blown out highlights, blinding lens flare', '防过曝死白与刺眼炫光', '防过曝|去刺眼光斑', 'negative', '画面清洁', '防止高光太亮把银发、白衬衫和皮肤洗成一片毫无细节的死白。', '白发角色、逆光图、需要保留色阶压色板的原画必加。', '保留细腻高光细节。', '避免画面过曝死白或刺眼炫光淹没人物细节', { negative: true });
  add('neg_ugly_artifacts', 'extra arms, floating limbs, fused clothing, melting props', '防武器/道具融化粘连', '防道具变形|防粘连', 'negative', '解剖避坑', '抑制法杖弯折断截、茶杯融进手指或围裙与长裙糊在一起。', '手持道具、端盘子、复杂叠穿服饰时强烈推荐。', '常驻高价值负向词。', '避免手持道具变形融化、服饰结构错乱粘连', { negative: true });
  add('neg_asym_eyes', 'cross-eyed, strabismus, wall-eyed, unfocused gaze', '防斗鸡眼/视线失焦', '防斜视|修眼神', 'negative', '面部避坑', '防止人物两只眼睛焦点对不齐显得呆滞或斗鸡眼。', '特写、肖像、立绘常驻护航。', '让眼神有神聚光的关键负向词。', '避免眼神失焦、斗鸡眼或双眼视向不一致', { negative: true });

  window.PROMPT_CURATED_PARTS.push(items);
})();
