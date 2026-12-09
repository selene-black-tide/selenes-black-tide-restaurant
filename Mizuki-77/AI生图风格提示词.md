---
title: AI生图风格提示词
status: 定稿
updated: 2026-12-09
owner: Mizuki
tags: [美术, 提示词, 画风, Gemini, ComfyUI]
---

# AI 生图风格提示词手册

> 样本来源：本地参考图目录 `AI_creation_style/AI生图风格文件夹`（不入库；共 100 张参考图，无完全重复文件，已逐张人工级视觉拆解）。
> 配套全量索引与后续 ComfyUI LoRA 清洗清单见：[AI生图风格样本归类表.md](AI生图风格样本归类表.md)。

---

## 0. 总览结论：1 套统一母核 vs 3 套精准子风格

> **2026-12-07 组长最终定稿（已写入 `AGENTS.md` 硬规则 R10 与 `游戏理念.md`，仅在 `games` 工作区生效）**：
> - **角色单独立绘 / 档案展示 / 宣传与卡面插画**：锁定采用 **风格 B（晴空强逆光 · 空气感剧场精插风）**，定风基准见 [characters/莉拉-常服单独立绘-风格B.jpg](characters/莉拉-常服单独立绘-风格B.jpg)。
> - **游戏内对话半身立绘（Galgame 多动作/多表情差分）**：锁定采用 **统一母风格（高调清透细彩线 · 日系粉彩光影二次元）**，背景锁死 **纯净 `#EAECEF` 浅灰无渐变无投影底**（衬托浅发与白领，方便一键抠透明底、同动作像素级对齐与后续缩像素），定风基准见 [characters/莉拉-常服立绘-v2.jpg](characters/莉拉-常服立绘-v2.jpg)、[characters/莉拉-居家服立绘-v2.jpg](characters/莉拉-居家服立绘-v2.jpg) 与 V2 双套实产差分包 [characters/lyra-v2-casual-halfbody/](characters/lyra-v2-casual-halfbody/)、[characters/lyra-v2-loungewear-halfbody/](characters/lyra-v2-loungewear-halfbody/)（`1752×2336`；早期 V1 试稿与旧差分已归档至 [characters/archive/](characters/archive/)）。

完整逐张分析全部 100 张参考图后，结论非常明确：

- **能否统一为 1 种风格？可以做到 92% 覆盖**。全集 **92 / 100 张**共享高度一致的审美母核——**「极高调清透细彩线 · 日系粉彩光影二次元」**（高明度通透、细彩线禁粗黑、冷紫蓝灰+暖桃粉彩影禁脏黑、多层宝石眼、透肤轻刘海、光滑无粗笔触数字渲染）。另外 **8 张**属明显异质画风（丝印波普、水彩纸纹绘本、暗黑粗笔触重色散、粗黑噪点 MV、TV 动画颜艺裁切），不强行揉入以免污染纯度。
- **为什么仍建议拆成 3 套子风格？** 在这 92 张内部，渲染语法与光影在两条轴上互相拉扯：① **「清晰硬边赛璐璐平涂」vs「半无线奶油柔焦半厚涂」**；② **「纯白/极简平光立绘」vs「强逆光 + 浅景深 + 炫光满铺剧场场景」**。强行写进同一段词，生图模型会在硬边与软糊、白底与满景之间左右摇摆。
- **最终落地策略（已定稿）**：全项目角色立绘统一执行「**统一母风格（对话半身差分） + 风格 B（单独立绘/展示/卡面）**」双轨制；风格 A 与风格 C 保留作文档参考，不作为当前主轨。

| 方案 | 覆盖样本 | 一句话画风定位 | 项目采用状态与用途 |
| :--- | :--- | :--- | :--- |
| **统一母风格** | 92 张公约数 | 极高调细彩线 + 粉彩清透光影通用二次元 | ★ **已定稿主轨（对话立绘）**：游戏内 Galgame 对话半身立绘与动作/表情差分专用（锁 `#EAECEF` 纯浅灰无渐变无投影底） |
| **风格 B** | **33 张** | **晴空强逆光 · 空气感剧场精插风**（受光融线 + 强日光/窗光/斑驳影 + 景深散景炫光 + 满铺场景） | ★ **已定稿主轨（单独立绘/卡面）**：角色单独立绘、档案展示图、宣传主视觉、剧情 CG 与卡面大插画专用 |
| **风格 A** | **35 张** | **清透细彩线 · 高调赛璐璐立绘风**（极净平涂 + 纯白/轻框留白 + 棚拍平光） | 备选参考（未作当前主轨）：极简纯白底立绘或降像素对比试验备选 |
| **风格 C** | **24 张** | **奶油柔焦 · 半无线瓷感半厚涂风**（极细弱彩线 + 丝滑喷枪瓷感体积 + 极繁蕾丝碎发 + 梦幻柔雾辉光） | 备选参考（未作当前主轨）：轻小说封面精绘、高精细特写备选 |
| 离群样本 | 8 张 | 丝印波普 / 水彩纸纹 / 重笔触强色散 / 粗黑噪点 MV / TV 动画裁切 | 单列归档，不混入主风格词与主训练集 |

---

## 1. 画风与题材解耦原则（必看）

这 100 张图里包含极强的个人题材偏好，但它们属于**「画什么（Subject）」而非「怎么画（Style）」**。无论是直接用提示词生图，还是以后在 ComfyUI 里练风格 LoRA，都必须把两者彻底剥离：

1. **发色与配色偏置**：银白 / 冰蓝 / 淡紫 / 樱粉等高明度浅发超过 75%。风格词只锁「发丝分组、透肤刘海、高光样式与环境光染色」，绝不把 `silver hair`、`lavender hair` 写进风格前缀，否则换深色头发角色会强行漂白。
2. **特定作品符号与服饰**：约 25+ 张带头顶悬浮光环（Halo），多张含商业手游吉祥物，猫耳 / 兔耳 / 水手服 / 女仆装高频出现。风格前缀里绝不写 `halo`、`cat ears`、`sailor uniform`，未来练 LoRA 打标时也必须把这些词写进单图 `.txt` 描述里，让模型剥离它们。
3. **头身比可按需切换**：全集约七成为 4.5–5.5 头身轻盈萌系比例，校园与商业精插可达 6–6.5 头身。下文提示词均显式标出比例句，画高挑角色或男性角色时直接替换那一句即可，不会破坏整体画风。

---

## 2. 统一母风格（尝试整合为 1 种风格的最大公约数版）

### 核心视觉宪法（6 条硬指标）

1. **媒介质感**：极度光滑洁净的现代日系数字插画，零粗糙干刷笔触、零画布/水彩纸纹、零重度胶片噪点。
2. **线稿哲学**：极细至中细的彩色分色线稿（皮肤用浅暖棕/桃棕，浅发白衣用冷灰蓝/淡紫灰，深色织物用深靛/深紫褐），绝不使用粗黑死线；强受光边缘线条轻化透气。
3. **明度与色彩铁律**：高调至极高调（High-Key）清透发色，低至中高干净饱和度；**阴影绝对禁止脏黑死灰**——白色与冷色物体的阴影固定走淡薰衣草紫 / 冰蓝灰 / 浅青灰，肌肤阴影固定走暖蜜桃粉 / 淡珊瑚橘。
4. **五官与皮肤指纹**：清澈通透的多层宝石感大眼（上深压暗、下透亮月牙反光、清晰小白圆点/星点高光、纤细随色上睫毛、极轻下睑）；鼻梁极简化为微点或短弱线，小巧柔和唇口；瓷白/暖奶油白肌肤，双颊带柔雾桃粉腮红（常叠细腻斜向短排线），耳尖/指节/关节带微弱暖粉次表面透光血色。
5. **头发语法**：轻盈半透明齐碎刘海（隐约透出柔和细弯眉），收尖纤细的流畅发梢与自然环境反光染色。
6. **光影氛围**：以清澈透亮的自然散射光或柔和窗边逆光为主，高光洁净透亮、整体具有轻盈空气感。

### Gemini（Nano Banana / Imagen）英文完整风格前缀

```text
[STYLE SPECIFICATION - HIGH-KEY LUMINOUS ANIME ILLUSTRATION]
Render in a refined modern Japanese anime illustration style with an ultra-clean, high-key, airy pastel aesthetic.
Lineart: Ultra-fine to fine colored lineart (warm light brown for skin, soft slate-blue or lavender-grey for white cloth and pale hair, deep indigo-brown for dark accents), clean tapering strokes, completely avoiding thick harsh pure-black outlines; subtly lighten linework along bright sunlit edges.
Rendering & Surface: Silky-smooth polished digital anime finish combining crisp cel-shaded structural clarity with selective soft airbrush transitions; completely free of rough dry brushwork, impasto texture, canvas grain, or heavy film noise.
Color & Shading Rules: High-key luminous palette with clean pastel and clear jewel accents. Strictly avoid muddy grey or pure-black shadows: tint shadows on white and cool surfaces with clean pale lavender-grey, periwinkle, or ice blue, and tint skin shadows with soft warm peach-pink or light coral.
Facial & Hair Grammar: Expressive stylized Japanese anime proportions (around 5 to 5.5 heads tall) with soft rounded cheeks and a delicate chin; large crystalline multi-layered anime eyes featuring a darker upper iris gradient, luminous crescent lower bounce light, crisp white dot and tiny star highlights, delicate tinted upper eyelashes, and minimal lower lash lines; minimal dot nose and small gentle mouth; airy wispy semi-translucent bangs softly revealing delicate eyebrows, flowing finely tapered hair tips; fair porcelain skin with soft diffused peach-pink cheek blush accented by faint diagonal blush lines and subtle warm pink translucency at fingertips and ears.
Lighting & Atmosphere: Clean luminous natural illumination with gentle translucent airiness, crisp clean highlights, and refined visual polish.
Strict Exclusions: No 3D CGI look, no Western comic shading, no thick black ink outlines, no gritty paper texture, no heavy chromatic aberration, no watermark, no text, no signature.
```

### Gemini 中文完整风格前缀

```text
【全局画风规范：高调清透细彩线·现代日系二次元插画】
画面采用精致现代日系二次元数字插画风格，整体保持高明度、清透空气感与粉彩通透调性。
线稿：极细至细的彩色分色线稿（肌肤用浅暖棕、白衣浅发用淡蓝灰或浅紫灰、深色服饰用深靛紫褐），起收笔纤细轻盈，严禁粗黑死线；强受光边缘线稿适度变淡透气。
渲染与质感：表面极致光滑洁净，融合利落的二次元结构明暗与局部柔和空气喷枪过渡，彻底摒弃粗糙干刷厚涂笔触、纸纹肌理与重度颗粒噪点。
色彩与阴影铁律：高调明亮、色彩清澈干净，杜绝脏灰与纯黑暗部；白色织物与冷色面阴影统一偏淡薰衣草紫/冰蓝灰，白皙肌肤阴影统一偏暖蜜桃粉/浅珊瑚橘，靠一两处高纯度宝石色（如瞳色、饰品）点睛。
五官与头发：精致日系二次元比例（约 5–5.5 头身，柔和圆润脸颊与精巧微尖下巴）；大而通透的多层宝石感眼眸（上暗下亮月牙反光、清脆小白点与细星高光、纤细染色上睫毛、克制下眼线）；极简微点鼻与小巧柔唇；轻盈半透明碎刘海隐约透出细眉，发尾纤细飘逸；瓷白肌肤配柔雾桃粉腮红（叠细腻浅红斜排线）及指尖耳尖微弱暖粉透血色。
光影与排除项：自然清澈的柔散射或柔和逆光照明，高光通透干净；禁止 3D 渲染感、禁止欧美粗线厚涂、禁止水彩粗糙纸纹、禁止重度红青色散与任何水印签名文字。
```

### ComfyUI 提示词套件（统一母风格）

- **SDXL / Illustrious / NoobAI-XL 正向 Style Tag 串**：

```text
masterpiece, best quality, newest, highres, absurdres, anime coloring, clean digital illustration, ultra-fine colored lineart, delicate lineart, high-key lighting, luminous pastel palette, soft cel shading, subtle airbrush gradient, clean lavender-grey shadows, warm peach skin shading, porcelain skin, translucent wispy bangs, eyebrow visible through hair, detailed crystalline eyes, glowing lower iris, delicate blush, blush stickers, finely tapered hair, airy atmosphere, ultra-clean finish
```

- **ComfyUI 通用负向词（Negative Prompt）**：

```text
lowres, worst quality, bad quality, old, early, jpeg artifacts, signature, watermark, username, artist name, text, logo, copyright notice, border, letterbox, thick black outlines, rough sketch, messy lineart, impasto, heavy painterly texture, watercolor paper texture, heavy film grain, chromatic aberration, muddy shadows, dark gloomy lighting, 3d render, photorealistic, western comics, bad anatomy, bad hands, extra digits, fused fingers
```

- **FLUX / 自然语言模型精简版**：

```text
Refined high-key Japanese anime digital illustration with ultra-fine colored lineart (warm brown on skin, pale lavender-blue on whites, no thick black outlines), silky smooth finish combining crisp cel shading and soft airbrush transitions, clean periwinkle-lavender shadows on white fabrics and warm peach-pink shadows on fair porcelain skin, large luminous multi-layered jewel anime eyes, wispy translucent bangs showing subtle eyebrows, soft peach cheek blush with faint diagonal lines, clean airy natural light, zero paper grain, zero rough brushwork, no text or watermark.
```

---

## 3. 风格 A｜清透细彩线 · 高调赛璐璐立绘风（35 张）

> **定位**：极净平涂、最高角色可读性；角色立绘、三视图、表情差分及「原画 → 降像素」管线的最佳选择。

### 8 大视觉维度极细拆解

1. **媒介与渲染**：纯正现代日系高洁净度赛璐璐平涂（1–2 层干脆硬边阴影切块），仅在双颊腮红、虹膜渐变、发梢与关节处使用极克制的柔和空气喷枪过渡；表面如玻璃般平滑，零可见笔触、零噪点、零重度 Bloom 雾霾（极少数哑光变体如 `#51, #60` 黑场微提呈高级莫兰迪雾面）。
2. **线稿系统**：均匀且富轻微收尖弹性的极细至中细全闭合线稿（无断线糊边）。线色高度考究：肤色为浅暖棕/柔桃褐，浅发与白衣为冷紫灰/淡蓝灰，深色衣物为深炭紫/深藏青；外轮廓比内部衣褶线略实约 20%，衣褶与饰品线条极简精准。
3. **造型比例与五官语法**：主力 **4.5–5.5 头身**轻盈萌系比例（头型圆润饱满、四肢纤细修长、柔和圆颊配小巧微尖下巴）。眼睛呈饱满圆杏形或灵动微扁半睁眼，上眼线略实微翘且带棕/紫红染色，虹膜结构清脆简明（上深压暗 + 下亮色弧光 + 1–2 颗干净圆点主高光，不过度堆砌繁杂碎钻）；鼻仅微点或省略，嘴为小“o”形、甜笑弧线或单颗小虎牙；发束大块整洁归纳、碎发克制不凌乱，薄齐刘海微微透眉，发丝高光采用简洁硬边块面或干脆省略（全靠干净冷灰暗面塑形）；面颊柔粉腮红常叠清晰细腻的斜向短排线（`///`）。
4. **色彩体系与阴影铁律**：**极高调明度（High-Key）** + **低至中饱和度的粉彩（Pastel）或莫兰迪灰调大面积基底**（纯白、奶白、燕麦米、浅蓝灰、樱花粉、炭灰），搭配 **1–2 处高饱和宝石点缀色**（眼瞳、领结、发饰、小道具）锁住视觉重心。阴影极度清浅通透：白衣与浅发阴影统一为浅冷蓝灰/薰衣草灰，深色裙袜用灰紫/藏青而非纯黑，肌肤阴影为明快浅蜜桃粉/暖粉灰，部分精致样本（如 `#39`）在明暗交界透出一丝细腻暖粉次表面血色。
5. **光照与后期**：**均匀无压迫感的正面/前上方棚拍柔散射平光**（Soft Even Frontal Studio Light），个别变体（`#11, #34, #79`）改用干脆的单向强侧光硬边切影；总体严控后期特效，不加厚重逆光雾霾、不加彩虹色散、不加复杂镜头光斑，保持极高画面清脆度。
6. **材质与细节密度**：克制精炼、主次分明——视觉信息集中于头部五官、领结褶皱、鞋袜与手中标志性小道具，大面积服装用流畅利落的几何折痕概括，绝不堆砌冗余杂线。
7. **构图与背景范式**：竖幅全身或膝上七分身居中角色立绘为主；**100% 纯白背景大留白**、极简单色粉/浅灰矩形衬底、极简地面投影/透视地砖，或轻巧的卡片线框/贴纸白边排版。
8. **最纯粹代表样本**（共 35 张，核心标杆）：`#5`、`#7`、`#16`、`#23`、`#31`、`#34`、`#39`、`#42`、`#46`、`#48`、`#58`、`#61`、`#64`、`#67`、`#68`、`#73`、`#98`（完整文件名见归类表）。

### Gemini 英文完整风格提示词（风格 A）

```text
[STYLE A - CRISP HIGH-KEY PASTEL CEL-SHADED CHARACTER SPRITE]
Render in an ultra-clean modern Japanese anime character illustration style using crisp high-key cel shading and delicate closed colored lineart.
Lineart: Fine, uniform-to-lightly-tapered, fully closed colored lineart—warm muted brown on skin, soft cool lavender-grey or slate-blue on white cloth and pale hair, deep charcoal-navy or plum-brown on dark garments; outer silhouettes are slightly crisper than interior fold lines; strictly no thick pure-black outlines and no sketchy broken strokes.
Shading & Surface: Crisp 1-to-2-step hard-edged cel shading with flat, cleanly defined shadow shapes; limit soft airbrush gradients strictly to cheek blush, lower iris glow, and subtle joint/hair-tip tinting; glassy-smooth digital finish with zero painterly brushwork, zero paper grain, zero noise, and zero heavy overexposed bloom haze.
Palette & Shadow Rule: Extremely high-key, airy pastel or refined low-to-medium saturation Morandi base palette (crisp white, soft cream, ice blue-grey, pale lavender, muted slate) anchored by 1–2 vivid jewel-tone accents (eyes, ribbon, or small emblem). Shadows stay light, airy, and chromatic: clean pale periwinkle or lavender-grey for white fabrics and ground cast shadow, muted indigo-violet instead of pure black for dark cloth, and bright soft peach-pink for fair porcelain skin.
Character & Facial Grammar: Charming compact anime proportions (4.5–5.5 heads tall) with soft rounded cheeks and a delicate chin; large clear expressive eyes with neat colored upper eyelashes, clean two-to-three-tone crystalline iris gradients, luminous lower crescent bounce light, and 1–2 crisp white dot highlights; minimal dot nose, small expressive mouth; cleanly grouped flowing hair locks with sparse stray strands, wispy semi-translucent bangs lightly revealing fine eyebrows, and either minimal flat geometric hair highlights or clean shadow-only modeling; soft peach-pink cheek blush accented with fine delicate diagonal blush lines.
Lighting & Background: Soft, even frontal-top diffused studio daylight with high readability and clean silhouette clarity; pure white background or minimal pastel geometric card-frame backdrop with generous clean negative space and a single crisp pale cool-grey ground shadow.
Strict Exclusions: No messy painterly strokes, no heavy dramatic backlighting haze, no lens flare, no chromatic aberration, no cluttered realistic background, no 3D render look, no watermark or text.
```

### Gemini 中文完整风格提示词（风格 A）

```text
【风格 A：清透细彩线·高调赛璐璐立绘风】
采用极度洁净的现代日系二次元角色立绘赛璐璐风格，核心特征为精致闭合细彩线、利落硬边明暗色块与极高调通透粉彩配色。
线稿：细而匀整、带轻微收尖弹性的全闭合彩色线稿——肌肤用浅暖棕，白衣浅发用淡紫灰或浅蓝灰，深色衣物用深炭紫或藏青；外轮廓比内部衣褶略清晰一点，绝不使用粗黑死线或毛躁草稿断线。
上色与质感：干净利落的 1–2 层硬边赛璐璐二分平涂，仅在脸颊腮红、瞳孔下缘反光与发梢处用极克制的柔边过渡；表面极致顺滑清脆，零厚涂笔触、零纸纹颗粒、零噪点、零厚重过曝雾霾。
配色与彩影铁律：极高调明度，以低至中饱和度的粉彩/莫兰迪浅色系（纯白、奶米、淡紫蓝、浅雾灰）大面积铺底，仅靠 1–2 处高纯度宝石色（瞳孔、丝带、徽章）提亮；阴影极度轻透干净——白衣与地面投影用淡薰衣草紫灰/浅冰蓝，深色裙袜用灰紫藏青代替纯黑，瓷白肌肤阴影用明快淡蜜桃粉，关节耳尖微透粉红血色。
人物与五官：4.5–5.5 头身轻盈娇巧的萌系二次元比例，脸颊圆润柔和、下巴精巧；清澈大眼配干净染色上睫毛、层次分明的宝石感渐变虹膜、底部亮弧反光与 1–2 颗利落小白点高光；极简微点鼻、小巧生动的嘴型；头发成束规整概括、碎发克制，轻薄半透明齐刘海微透细眉，发顶采用简洁块状高光或克制留白；眼下柔粉腮红叠细腻斜排红线。
光影与背景：均匀明亮的正面偏上棚拍柔散射平光，确保最高造型可读性；纯白背景大留白（或极简浅色几何色块框+单层干净冷灰地面投影）。
排除项：禁止油画厚涂笔触、禁止过曝强逆光雾感、禁止彩虹炫光与红青色散、禁止杂乱满铺实景背景、禁止 3D 质感与任何文字水印。
```

### ComfyUI 提示词套件（风格 A）

- **SDXL / Illustrious / NoobAI-XL 正向**：

```text
masterpiece, best quality, newest, highres, crisp cel shading, flat anime coloring, clean anime sprite style, ultra-fine colored lineart, closed clean lineart, high-key pastel palette, morandi accents, pale lavender-grey shadows, warm peach skin shadow, even studio lighting, bright clean lighting, pure white background, simple background, generous negative space, crisp cloth folds, neatly grouped hair, translucent bangs, eyebrow visible through hair, clear crystalline anime eyes, sharp white eye highlights, soft peach blush, fine blush lines, smooth porcelain skin, zero texture, zero noise
```

- **SDXL / Illustrious / NoobAI-XL 负向**：

```text
lowres, worst quality, bad quality, old, early, painterly, impasto, oil painting, watercolor, textured paper, film grain, noise, heavy bloom, overexposed glow, lens flare, chromatic aberration, cluttered background, dark background, gloomy lighting, thick black outlines, sketchy lineart, blurry, soft focus, 3d, photorealistic, signature, watermark, text, logo, bad anatomy, bad hands, extra fingers
```

- **FLUX 自然语言版**：

```text
Ultra-clean high-key Japanese anime character illustration in crisp cel-shaded sprite style, fine closed colored lineart (warm light brown for skin, soft slate-lavender for white clothes and pale hair, no thick black outlines), sharp clean 1-to-2-step cel shadows with minimal soft gradients only on cheek blush and eyes, pale periwinkle-lavender shadows on whites and warm peach-pink shadows on fair porcelain skin, compact 5-head-tall anime proportions, neat grouped hair with airy translucent bangs, large clear jewel-like eyes with crisp white dot highlights, even bright studio daylight, pure white clean background with a single soft cool-grey cast shadow, completely smooth digital finish with zero painterly grain, zero lens flare, and no text.
```

### 风格 A 微调拨杆

- **哑光低对比高级粉雾感**（参考 `#48, #51, #60`）：追加 `matte muted morandi tones, slightly lifted blacks, restrained flat graphic shadows`。
- **强侧光纯白硬影立绘**（参考 `#34, #79`）：把平光句替换为 `crisp high-contrast directional side sunlight casting sharp clean cool-violet shadows and bright pure-white rim highlights`。

---

## 4. 风格 B｜晴空强逆光 · 空气感剧场精插风（33 张）

> **定位**：清晰细线结构 × 电影级强逆光与浅景深实景；宣传主视觉、剧情 CG、卡牌大插画首选。

### 8 大视觉维度极细拆解

1. **媒介与渲染**：人物主体采用**精致细腻赛璐璐结构 + 多层柔和空气喷枪环境光染色**（清脆结构与柔光氛围并存），背景天空积雨云、远山林木或室内窗景则融合**轻柔水粉/动画电影美术厚涂质感**；叠加电影级后期摄影光学层（过曝辉光 Bloom、圆形散景 Bokeh、漂浮微尘/花瓣、镜头光晕、局部轻量彩虹色散），表面光滑清透无粗糙干刷纸纹。
2. **线稿系统**：纤细锐利、起收笔富速度感与弹性压感的彩色分色线稿（皮肤暖棕/桃棕，头发与白衣随天空或环境光染为冷青蓝/淡紫灰，深色衣物深靛灰）；**核心指纹**：在强逆光照射的发缘、肩线与衣袖外缘，线稿刻意变浅、变细甚至半断线消融于纯白过曝轮廓光中（参考 `#18, #22, #88, #93, #97`），背景远景则完全无线退后。
3. **造型比例与五官语法**：主力 **5–6.5 头身**修长灵动少女比例（比风格 A 更具叙事舒展感与动态张力，含回眸、仰望、斜倾构图）。眼睛占比大且极富光泽通透度——多色环境折射虹膜（上深邃主色 + 中清透渐变 + 底部明亮月牙反光 + 碎星与锐白圆点高光），精致细长微翘染色睫毛；精巧微点鼻、富情绪感染力的微启嘴或明朗微笑；**超高动态飘逸长发**，大量顺风拉丝飞舞的纤细碎发，轻透空气刘海显露细眉，发顶与受光边缘常切出耀眼白炽逆光边或透明青白光带；腮红柔和透亮，受强日光直射的皮肤边缘泛出暖橘粉次表面散射红光。
4. **色彩体系与阴影铁律**：高调明快、**中高至高饱和度的清爽冷暖强互补色盘**——典型组合为「澄澈钴蓝/天青晴空 + 纯白制服/银白高光 + 暖金阳光/樱粉/珊瑚红点缀」（或黄昏暖金粉霞 + 冷紫蓝阴影）。**阴影带有极高纯度的环境天光色彩**：背光面的白衣、长发乃至整个面部暗部常大面积沉浸在清透天蓝、冰青或淡薰衣草紫阴影中（参考 `#88, #77, #22`），绝不发灰发黑，而明暗交界线常镶嵌一条暖橘粉/金黄饱和过渡带。
5. **光照与光学后期（灵魂维度）**：**强烈、明确的单向自然光/逆光**——① 窗外倾泻的斜向丁达尔光束（`#6, #40, #69`）；② 晴空顶侧逆光打出的耀眼发丝白边轮廓光（Rim Light，`#18, #24, #85, #88, #97`）；③ 穿过树叶洒落脸颊与衣裙的斑驳光影（木漏れ日 Komorebi，`#45, #81`）；④ 祭典暖灯/夕阳逆光配满屏金色或白色散景圆斑（Bokeh，`#30, #66, #72, #93`）；⑤ 局部彩虹棱镜炫光弧与轻微高光溢光（Bloom，`#8, #22, #45, #56, #77`）。
6. **材质与细节密度**：视觉中心（五官、迎风飞发、手持物、透明水波/雨伞/玻璃反光）极高精细度，而前景与远景通过强烈浅景深（Shallow Depth of Field）虚化收束视线，空间纵深与空气透视极强。
7. **构图与背景范式**：**满铺精细叙事场景**（16:9 电影宽幅或 2:3 竖幅海报构图）；高频运用轻微荷式倾斜（Dutch Angle）、低机位仰拍展现蓝天积雨云、大窗室内或前景虚化绿叶/花枝/门框做自然框景（Framing），留白靠大面积澄澈天空或过曝窗光提供呼吸感。
8. **最纯粹代表样本**（共 33 张，核心标杆）：`#6`、`#8`、`#18`、`#22`、`#30`、`#37`、`#40`、`#45`、`#47`、`#56`、`#66`、`#70`、`#72`、`#77`、`#78`、`#81`、`#85`、`#88`、`#93`、`#97`（暗调冷光变体：`#3, #38, #52, #87`）。

### Gemini 英文完整风格提示词（风格 B）

```text
[STYLE B - LUMINOUS BACKLIT ANIME FILM ILLUSTRATION]
Render in a breathtaking modern Japanese anime-film and high-end light-novel key visual style defined by crisp colored linework, radiant directional natural backlighting, and rich atmospheric depth.
Lineart: Ultra-fine, sharp, elastic colored lineart (warm brown for skin, cool sky-blue or slate-violet for white fabrics and hair, deep indigo for dark accents); along strongly backlit hair edges, shoulders, and silhouettes, let the lineart thin out and gently dissolve into luminous white rim light; distant background elements remain lineless and painterly.
Rendering & Surface: Crisp cel-shaded character forms enriched with smooth airbrushed environmental color bounce, paired with softly painted anime-film backgrounds (luminous cumulus clouds, sunlit interiors, shimmering foliage); clean glossy digital clarity with zero gritty paper grain or heavy oil impasto.
Color & Shadow Rule: High-key radiant daylight palette with vibrant clear cool-warm contrast—luminous cobalt/cerulean sky, crisp whites, and sparkling warm accents (sunlit gold, sakura pink, or coral). Shadows carry rich luminous environmental sky color: cast clean transparent sky-blue, periwinkle, or cool lavender shadows across backlit white fabrics and faces, bordered by a delicate warm peach-orange subsurface transition band at the terminator; strictly no dull muddy grey or heavy black shadows.
Character & Facial Grammar: Graceful expressive anime proportions (5–6.5 heads tall) in dynamic cinematic poses; large sparkling multi-layered jewel eyes with prismatic reflections, dark-to-bright iris depth, crisp star/dot highlights, and fine tinted lashes; minimal delicate nose and expressive mouth; intricate wind-swept fine hair strands with wispy translucent bangs showing subtle eyebrows and blazing white backlit hair rims; luminous fair skin with soft peach blush and sunlit warm glow.
Lighting, Optics & Composition: Strong directional natural backlighting—sunbeams through tall windows, bright summer sky rim light, or dappled sunlight through leaves (komorebi); cinematic shallow depth of field with softly blurred foreground foliage/framing and airy atmospheric perspective; delicate optical bloom, floating dust motes or drifting petals, soft circular bokeh orbs, and subtle tasteful prismatic lens flare on bright highlights; full narrative environmental scene with spacious sky or bright window breathing room.
Strict Exclusions: No flat lifeless studio lighting, no gritty paper texture, no rough dry-brush impasto, no excessive muddy chromatic aberration, no 3D CGI rendering, no watermark, signature, or text.
```

### Gemini 中文完整风格提示词（风格 B）

```text
【风格 B：晴空强逆光·空气感剧场精插风】
采用高完成度现代日系动画电影主视觉与轻小说精插风格，以纤细弹性彩线、强烈自然逆光、澄澈环境天光彩影与电影级浅景深氛围为核心。
线稿：极细锐利且富有速度感的彩色分色线稿（肌肤暖棕、白衣与发丝随环境光染为天蓝灰/淡紫灰、深衣深靛蓝）；在强逆光边缘（发梢、肩线、衣袖）刻意淡化甚至局部消融进耀眼的白色轮廓光中；远景背景彻底无线化柔和退后。
渲染与质感：人物为精致清脆的赛璐璐结构叠细腻空气喷枪环境反光，天空积雨云、花海与室内窗景融合轻柔动画美术厚涂感；画面整体清透光滑，零粗糙纸纹与干刷厚涂肌理。
色彩与环境光彩影铁律：高调明快、清新高饱和冷暖对比（澄蓝晴空、亮白高光、暖阳金/樱粉/珊瑚红点缀）；阴影饱满通透地吸收环境天光——白衣与背光面大面积落入清澈天蓝、冰青或淡紫蓝阴影，明暗交界处透出一丝暖橘粉次表面散射过渡，绝不出现脏灰死黑。
人物与五官：5–6.5 头身舒展灵动的二次元少女比例，构图富镜头张力；大而璀璨的多层宝石眼（带环境色折射、下缘亮弧反光与锐白星点高光、精细微翘彩睫）；极简微点鼻与生动嘴型；超高动态的迎风飘逸碎发，半透明空气刘海微透细眉，发缘裹覆耀眼白炽逆光轮廓线；透亮白皙肌肤配柔粉腮红与日光暖光斑。
光影后期与构图：强烈定向自然逆光（大窗斜射丁达尔光束、盛夏晴空逆光或斑驳树影木漏れ日）；电影感浅景深（前景虚化枝叶或窗框形成自然框景，远景拉出空气透视雾感），点缀克制的柔光辉光（Bloom）、圆形散景光斑（Bokeh）、漂浮光尘/花瓣及局部细腻彩虹镜头炫光；满铺完整叙事场景并保留大片晴空或窗光呼吸感。
排除项：禁止呆板无方向平光、禁止粗糙纸纹噪点、禁止重度油画笔触、禁止失控的脏乱色散、禁止 3D 质感与任何水印签名文字。
```

### ComfyUI 提示词套件（风格 B）

- **SDXL / Illustrious / NoobAI-XL 正向**：

```text
masterpiece, best quality, newest, highres, absurdres, anime film style, cinematic anime illustration, ultra-fine colored lineart, sunlit dissolving lineart, crisp cel shading with atmospheric airbrush, strong directional backlighting, radiant white rim light, dappled sunlight, sunbeams, sky-blue ambient shadows, periwinkle shadows, warm orange-pink terminator bounce light, luminous cerulean sky, painterly cumulus clouds, shallow depth of field, blurred foreground framing, soft bokeh, floating light particles, subtle lens flare, gentle bloom, atmospheric perspective, wind-swept fine hair strands, sparkling jewel eyes, rich detailed background
```

- **SDXL / Illustrious / NoobAI-XL 负向**：

```text
lowres, worst quality, bad quality, old, early, plain white background, simple background, flat studio lighting, dull lighting, muddy grey shadows, pure black shadows, thick black outlines, rough sketch, impasto oil texture, watercolor paper grain, heavy film noise, extreme glitch chromatic aberration, 3d render, photorealistic, signature, watermark, text, logo, copyright, bad anatomy, bad hands, extra digits
```

- **FLUX 自然语言版**：

```text
Cinematic Japanese anime-film illustration with ultra-fine colored lineart that gently melts along blazing white backlit silhouettes, crisp cel-shaded character details blended with luminous airbrushed environmental light, painted sky-blue and cumulus-cloud or sunlit interior background, vivid transparent sky-blue and lavender shadows with warm peach-orange light bounce at shadow edges, strong directional sunlight creating radiant white hair rim light, sunbeams or dappled leaf shadows, shallow depth of field with softly blurred foreground framing, subtle circular bokeh, drifting light motes, and delicate optical bloom, glossy clean finish with no paper grain and no text.
```

### 风格 B 微调拨杆

- **切换为「暗调冷光/夜景剧场变体」**（参考 `#3, #38, #52, #87`）：把晴空日照句替换为 `low-key deep indigo and twilight cool-grey interior atmosphere pierced by a single crisp cyan moonlight or warm lantern beam, dramatic high-contrast cool-blue shadows, razor-sharp luminous white/cyan rim light on hair and shoulders, floating glowing dust motes`，保留同一套极细清透线稿与宝石瞳语法。
- **强化「盛夏斑驳树影/彩虹炫光」**（参考 `#18, #22, #45, #77, #81`）：追加 `komorebi dappled leaf shadows across face and outfit, crisp rainbow prismatic lens flare arc, intense midsummer sunlight`。

---

## 5. 风格 C｜奶油柔焦 · 半无线瓷感半厚涂风（24 张）

> **定位**：极细半无线融色 × 丝滑瓷娃娃柔渐变体积 × 梦幻粉雾辉光；轻小说封面精绘与高精细特写首选。

### 8 大视觉维度极细拆解

1. **媒介与渲染**：**奶油瓷感柔焦半厚涂（伪厚涂）**——弱化赛璐璐硬边二分切块，以大范围极致丝滑的空气喷枪渐变与薄涂晕染塑造圆润饱满的立体体积、湿润光泽肌肤与柔软布料褶皱；全图常覆一层柔和梦幻的柔光辉光（Dreamy Soft-Focus Bloom）与细腻飘浮星尘，零粗糙厚重油画干刷与粗糙纸纹，呈现出如瓷娃娃与轻小说精装封面般的「高级柔软贵气感」。
2. **线稿系统**：**极纤细、极低对比度的融色彩线，在受光边缘高度趋近「半无线感（Semi-Lineless）」**——肤色边缘用极淡的暖粉棕/渗红细线，银白/浅色发丝与蕾丝用极浅冷灰蓝/淡紫细线，强受光轮廓直接融入亮白柔光晕，不再用硬线条切割块面，仅在睫毛、瞳仁与精密蕾丝/配饰处保留极细精致度。
3. **造型比例与五官语法**：主力 **4.5–5.5 头身**柔美精致萌系比例（圆润软糯的苹果肌与小巧精秀下巴，部分如 `#44, #76` 为 6 头身柔美少女）。眼睛是极高完成度的**琉璃宝石/星空水晶眼**——睫毛细密柔长且常染暖棕、酒红或浅粉紫，虹膜内部拥有多层通透色彩渐变、花瓣/星云状光斑、下缘水润高光点与晶莹泪袋点缀；鼻极简微点或仅留一粒柔和白高光，嘴唇水润软糯微泛粉光；**超高密度极细飘逸碎发**，轻薄空气刘海柔和透肤显细眉，弃用硬边赛璐璐天使环，改用大片过曝柔白雾状光晕或丝绸状柔和光泽带扫过发顶；大面积朦胧蜜桃粉/珊瑚粉腮红晕染，全身肌肤呈细腻瓷白带水润光泽与暖桃粉次表面红晕（肩头、指节、膝盖尤为通透）。
4. **色彩体系与阴影铁律**：主力为**极高调奶油粉彩（Dreamy Pastel High-Key）**——珍珠白、奶油象牙、薰衣草银紫、樱花粉、婴儿蓝与香槟金交织，低反差柔润融合（亦含 `#15, #33` 这类以深丝绒红/深靛蓝压底衬托极亮瓷肌的华丽变体）。阴影彻底柔性化：白色织物、蕾丝与床单阴影为极温柔的淡藕荷紫/淡蓝灰，肌肤阴影为暖桃粉/玫瑰珊瑚粉，明暗过渡毫无生硬台阶，全图杜绝生冷脏黑。
5. **光照与后期**：**强过曝柔光窗光 + 奶油柔雾漫射光（Overexposed Dreamy Window Glow & Milky Haze）**——大面积柔和暖白/粉白泛光包裹发丝与肩头，常伴随斑驳柔焦光斑、柔和彩虹光晕、星芒微粒与丝滑高光，制造梦幻微醺的柔和空气感。
6. **材质与细节密度**：极度强调**轻柔细腻与繁复精致的织物触感**——多层蕾丝荷叶边、半透明薄纱、飘逸缎带、柔软床单褶皱、水滴水波折射、花瓣与珠链，细节密度极高却在柔光融合下毫不刺眼杂乱。
7. **构图与背景范式**：偏爱亲密柔和的中近景/七分身坐卧姿、轻小说封面式浪漫回眸，或纯白底环绕花环/礼盒/玩偶/抱枕的极繁梦幻构图，前景常点缀轻度柔焦虚化的白纱、花瓣或绿叶增强包裹感。
8. **最纯粹代表样本**（共 24 张，核心标杆）：`#13`、`#20`、`#25`、`#29`、`#44`、`#49`、`#54`、`#55`、`#57`、`#74`、`#75`、`#76`、`#90`、`#94`、`#95`（华丽深底/厚重变体：`#15, #33, #41, #43`）。

### Gemini 英文完整风格提示词（风格 C）

```text
[STYLE C - DREAMY SOFT-FOCUS PORCELAIN SEMI-PAINTERLY ANIME]
Render in an exquisite, ultra-refined Japanese light-novel cover and high-end semi-painterly anime illustration style characterized by whisper-thin melting colored lineart, silky airbrushed porcelain volume, and luminous dreamy pastel soft-focus glow.
Lineart: Whisper-thin, ultra-delicate, low-contrast colored lineart (pale rose-brown on skin, faint silvery lavender-blue on pale hair and white lace) that gently dissolves into adjacent fills and luminous highlights along lit edges, creating an airy semi-lineless impression while preserving refined intricacy in eyelashes, lace, and jewelry.
Rendering & Surface: Silky, creamy airbrushed semi-painterly shading with seamless soft tonal transitions and delicate rounded porcelain volume; replace hard cel-shading edges with smooth blended gradients, luminous hydrated sheen, and gentle misty soft-focus bloom; zero rough dry brushwork, zero gritty canvas grain, zero harsh noise.
Palette & Shadow Rule: Ultra-high-key dreamy pastel color harmony (pearl white, warm cream ivory, sakura pink, pale lavender, baby blue, champagne gold) with gentle low-contrast elegance. Shadows remain soft, luminous, and chromatic—silky pale lilac-grey and misty periwinkle across white lace and fabrics, warm rose-peach and soft coral-pink subsurface glow on fair porcelain skin, with zero harsh black or muddy grey shadows.
Character & Facial Grammar: Delicate petite anime proportions (4.5–5.5 heads tall) with soft plump cheeks and a refined small chin; intricately detailed luminous jewel-like eyes with feathery tinted eyelashes (warm brown or soft rose-plum), multi-layered translucent crystal iris patterns, petal/starlight internal reflections, and sparkling dewy specular dots; minimal delicate nose and soft glossy small lips; ultra-dense finely separated wispy hair strands with airy translucent bangs revealing faint eyebrows, topped with broad misty white/pastel glow rather than hard cel rings; wide diffused peach-rose cheek blush and luminous porcelain skin with gentle warm-pink subsurface translucency at fingertips, ears, and joints.
Lighting, Detail & Atmosphere: Radiant soft overexposed window backlight and diffused milky daylight creating a dreamy pastel haze (soft bloom), gentle prismatic glow, drifting starlight dust, and soft bokeh; lavish attention to delicate textiles (sheer chiffon, multi-layered lace ruffles, silk ribbons, soft fabric folds, sparkling water or flower petals) in an intimate light-novel cover or dreamy pastel framing.
Strict Exclusions: No hard flat cartoon cel-shading blocks, no thick black outlines, no rough oil impasto strokes, no paper grain noise, no stark cold 3D plastic look, no watermark, signature, or text.
```

### Gemini 中文完整风格提示词（风格 C）

```text
【风格 C：奶油柔焦·半无线瓷感半厚涂风】
采用顶级日系轻小说封面与商业精绘级别的奶油柔焦半厚涂二次元风格，核心特征为极细半无线融色彩线、丝滑瓷娃娃般软渐变体积、极繁精致织物与梦幻过曝粉雾辉光。
线稿：极纤细、低对比度的彩色融线（肌肤极淡暖红棕/粉棕线，白发与蕾丝极浅冷银紫灰线），在受光轮廓处柔和消融进底色与高光中，呈现轻盈的「半无线感」，仅在睫毛、瞳仁与精密花边饰品保留纤细刻画。
渲染与质感：摒弃生硬的赛璐璐二分硬边，全面采用极致丝滑的空气喷枪渐变与薄涂晕染塑造柔润立体的瓷感体积、水润肌肤微光与柔和布料起伏；全图轻覆一层梦幻柔焦辉光（Soft-Focus Bloom），零粗糙干刷笔触、零画布纸纹、零粗颗粒噪点。
配色与彩影铁律：极高调奶油粉彩和谐色盘（珍珠白、奶油象牙、樱花粉、淡薰衣草紫、婴儿蓝、香槟金），整体低反差柔美通透；阴影极度轻软柔滑——白蕾丝与织物暗部为温柔淡藕荷紫与雾蓝灰，白皙肌肤阴影为暖桃粉与珊瑚玫瑰次表面红晕，过渡毫无生硬阶梯，彻底杜绝生硬黑灰。
人物与五官：4.5–5.5 头身纤巧柔美的精致二次元比例，脸颊软润精巧；极高精细度的琉璃宝石大眼（纤细柔密的暖棕/粉紫染色睫毛、多层通透渐变虹膜、星屑与花瓣状内部折射光斑、晶莹水润高光点）；极简小鼻与微泛光泽的柔和粉唇；超高密度纤细飘逸碎发、轻薄空气透肤刘海隐现细眉，发顶以大片柔白/粉紫雾状光晕替代硬光环；大面积朦胧蜜桃粉腮红，瓷白通透肌肤在指尖、耳尖与关节处透出娇嫩暖粉血色。
光影与细节：柔和过曝的清晨窗光与奶白漫射柔光，营造轻盈梦幻柔雾、微弱彩虹光晕、漂浮星尘与柔和散景；极度考究薄纱、多层蕾丝荷叶边、丝绸缎带、柔软织物褶皱与水珠/花瓣等细腻材质，呈现浪漫轻小说封面或唯美梦幻构图。
排除项：禁止生硬扁平赛璐璐色块、禁止粗黑轮廓线、禁止粗糙油画干刷肌理、禁止重度纸纹颗粒、禁止冰冷塑料 3D 渲染感与任何水印签名文字。
```

### ComfyUI 提示词套件（风格 C）

- **SDXL / Illustrious / NoobAI-XL 正向**：

```text
masterpiece, best quality, newest, highres, absurdres, semi-painterly anime, soft airbrushed shading, delicate semi-lineless colored lineart, whisper-thin lineart, porcelain skin, luminous hydrated skin sheen, ultra-high-key dreamy pastel palette, creamy soft-focus bloom, overexposed misty window light, soft lilac-grey shadows, warm rose-peach subsurface blush, intricate wispy hair strands, translucent airy bangs, ultra-detailed jewel crystal eyes, feathery tinted eyelashes, intricate lace ruffles, soft silk folds, floating starlight particles, dreamy pastel haze, light novel cover art
```

- **SDXL / Illustrious / NoobAI-XL 负向**：

```text
lowres, worst quality, bad quality, old, early, hard flat cel shading, crisp cartoon outlines, thick black outlines, rough sketch, heavy oil impasto, gritty brushwork, watercolor paper texture, heavy film grain, harsh black shadows, muddy colors, low-key dark lighting, 3d cgi, plastic skin, photorealistic, signature, watermark, text, logo, bad anatomy, bad hands, extra fingers
```

- **FLUX 自然语言版**：

```text
Exquisite dreamy Japanese light-novel cover anime illustration in silky porcelain semi-painterly style, whisper-thin low-contrast colored lineart that melts into lit edges for an airy semi-lineless look, seamless creamy airbrush gradients with zero hard cel-shading edges, ultra-high-key pastel palette of pearl white, sakura pink, pale lavender, and soft baby blue, silky pale lilac shadows on intricate white lace ruffles and warm rose-peach glow on fair porcelain skin, ultra-fine dense wispy hair catching diffused misty white highlights, intricately detailed crystalline anime eyes with soft tinted lashes, radiant overexposed soft-focus window glow, floating sparkles, zero rough brushwork, zero paper grain, no text or watermark.
```

### 风格 C 微调拨杆

- **切换为「华丽深底精绘变体」**（参考 `#15, #33, #49`）：保留人物的半无线瓷感半厚涂，把背景与色彩替换为 `rich deep crimson velvet or twilight sapphire ornate backdrop framing the luminous pale porcelain character, intricate gothic lace, delicate rain droplets or glowing blue butterflies, rich chiaroscuro contrast while keeping skin shadows clean and chromatic`。
- **切换为「低饱和莫兰迪居家软涂」**（参考 `#76`）：追加 `soft muted morandi dusty pastel palette, gentle calm indoor diffused light, restrained bloom`。

---

## 6. 即用拼装模板、跨风格对照 & ComfyUI 起步参数

### 标准 4 段式拼装骨架（Gemini 与 ComfyUI 通用）

```text
[1. 选定风格前缀 A / B / C]
+ [2. 主体设定：角色身份 / 发型发色 / 瞳色 / 逐件写清材质与颜色的服饰 / 动作表情]
+ [3. 构图与景别：全身/七分身/半身、视角、背景与道具]
+ [4. 排除与锁风格尾注]
```

### 跨风格解耦对照示例（同一原创奇幻餐馆角色，零白毛/零光环偏置）

**共享主体段**：
> 一位深栗色短麻花辫、翡翠绿眼的奇幻餐馆学徒少女，穿奶油白亚麻厨师围裙、橄榄绿短袖衬衣、棕色皮质腰带与绑带短靴，双手端着冒着热气的法式浓汤木盘微笑。

- **套入风格 A（游戏立绘 / 后续转像素原画）**：
  直接粘贴「风格 A 前缀」+ 上述共享主体段 + `竖版全身正面微侧站姿立绘，纯白背景大留白，脚下仅留一层干净淡冷灰投影，轮廓与服饰色块边界极清晰`。
- **套入风格 B（餐馆午后剧情 CG / 主视觉）**：
  直接粘贴「风格 B 前缀」+ 上述共享主体段 + `16:9 横幅七分身近景，站在洒满午后阳光的木质奇幻餐馆大窗旁，窗外斜射明亮丁达尔光束勾出栗色发丝白炽逆光边，前景右侧虚化一只玻璃花瓶做框景，空气中飘浮细微光尘与汤面热气`。
- **套入风格 C（轻小说封面级精致特写）**：
  直接粘贴「风格 C 前缀」+ 上述共享主体段 + `竖版半身浪漫回眸特写，清晨过曝柔白窗光包裹发丝与白亚麻围裙蕾丝边，奶油柔焦氛围与细微星尘光斑，极致刻画翡翠眼眸通透光泽与亚麻织物柔软褶皱`。

### ComfyUI 落地起步参数速查（适配本机 RTX 5060 8GB）

| 底模路线 | 推荐分辨率 | 采样与步数 | CFG / Guidance | 关键手感调校 |
| :--- | :--- | :--- | :--- | :--- |
| **Illustrious-XL / NoobAI-XL**（8GB 本地二次元主力） | 竖 `832×1216` / 横 `1216×832` | `Euler a` 或 `DPM++ 2M SDE` + `Karras` / `SGM Uniform`，`26–30 steps` | 风格 A：`5.5–6.5`<br>风格 B：`5.0–6.0`<br>风格 C：`4.5–5.5` | 风格 A 略高 CFG 让赛璐璐边更利落；风格 C 降 CFG 让半厚涂过渡更奶滑 |
| **FLUX.1 / FLUX.2 klein**（吃自然语言） | 竖 `832×1216` / 横 `1216×832` | `Euler` + `Simple` / `Beta`，`20–28 steps`（Turbo 按模型降步） | `2.5–3.5` | 直接复制各节「FLUX 自然语言版」，无需堆砌 Danbooru 质量前缀 |

- **免训练提纯技巧（ComfyUI）**：在练 LoRA 之前，可先从 [AI生图风格样本归类表.md](AI生图风格样本归类表.md) 标了 `★标杆` 且无水印的同簇图里挑 3–5 张（例如风格 A 挑 `#5, #16, #39, #42, #64`），接 `IP-Adapter Style` 或 `Style Redux`（权重 `0.55–0.75` 起调）配合对应风格词，能立刻逼近原画手手感。
