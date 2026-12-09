---
title: NAGA画风风格提示词
status: 定稿
updated: 2026-12-09
owner: Mizuki
tags: [美术, 提示词, 画风, NAGA, 面部头发, 表情]
---

# NAGA 画风风格提示词手册

> 样本来源：本地参考图目录 `AI_creation_style/naga-style/`（不入库；共 40 张无重复 `.jpg` 样本，已分 4 批全量人工级视觉逆向拆解）。
> 配套 40 张全量索引与 LoRA 清洗种子集见：[NAGA风格样本归类表.md](NAGA风格样本归类表.md)。
> 触发约定：以后 Mizuki 明确说「要 NAGA 风格 / 用 NAGA 画风」时，直接原样贴上本手册 §3 A 完整版或 §3 B 模块化注入段，并按需拼接 §5 表情词库（本机同步建有全局技能 `~/.gemini/config/skills/naga-style/SKILL.md` 自动触发）。未明确指定 NAGA 时，游戏项目内角色立绘仍遵守 `AGENTS.md` R10 双轨规范。
> 注：本文件为个人画风记忆定稿，**不覆盖**项目 R10 定稿规范 [AI生图风格提示词.md](AI生图风格提示词.md)。

---

## 0. 总览与使用策略

全量 40 张样本血统 100% 统一，核心审美密码可凝练为一句话：
**「低重心麻糬圆脸 × 针细溶肤齐刘海 × 异色发光宝石眼 × 减法微表情」的高通透轻赛璐璐插画风。**

由于这批样本以白底简易生活插画为主（35/40），而你最核心的诉求是学习她对**头部/面部、头发画法与可爱表情**的刻画，下文刻意拆成两套即用方案：

| 方案 | 定位 | 适用场景 |
| :--- | :--- | :--- |
| **A. 完整版（NAGA 清透轻插画风）** | 头脸/头发/表情 + 光滑细彩线 + 1–2 层轻赛璐璐 + 纯白/极简留白底 | 直接复刻 NAGA 本人日更轻插画、推特生活感单图、纯底角色立绘 |
| **B. 模块化专项注入段（头脸/头发/表情）** | **剥离纯白底与轻平涂限制**，仅锁死 NAGA 的头骨比例、五官结构、发丝语法与微表情 | 将 NAGA 的头脸、头发与表情画法直接嫁接到任意精绘光影、满铺场景或项目风格 B（参考样本 `#22, #24, #25`） |

---

## 1. 画风与题材解耦铁律（必看）

40 张样本存在极强的个人题材偏置，必须在写风格词与未来 LoRA 打标时彻底剥离，只抽“怎么画（Style）”，绝不锁死“画什么（Subject）”：

1. **发色与发型偏置（~85%）**：34/40 为深黑/深蓝黑/深棕齐刘海直发或短波波（仅 6 张银白/浅灰亚麻/奶茶粉棕：`#02, #16, #20, #24, #28, #32`）。风格词只锁**针簇梳齿分绺、下 1/3 溶肤渐隐、零硬天使环、冷暖色偏阴影**，严禁把 `black hair`、`dark blue hair` 写进通用风格前缀。
2. **服饰与场景偏置（~78%）**：约 31/40 为日式 JK 水手服/校服百褶裙 + 黑丝/短袜。严禁混入 `sailor uniform`、`pleated skirt`、`classroom`。
3. **日更小剧场元素（~40%）**：高频出现竖排手写日文拟声词/台词、极简气泡/汗滴、猫耳、智能手机以及画面外第一人称男手（POV 戴猫耳/压帽/偷拍）。纯角色生图时必须在负向词与排除项中显式拦截。

---

## 2. 四大核心视觉指纹拆解

### 2.1 头部与脸型结构（Head & Face Geometry）

- **头身比与颅骨**：主力 **4.3–5.0 头身**（蹲坐/俯视收至 3.8–4.0），头肩比偏大、脖颈纤细短小、省去锁骨与颈肌硬线。颅顶呈饱满光滑的**大圆蛋形穹顶**，占全头高度约 **55%–60%**。
- **麻糬鼓颊（Mochi Cheeks）**：全集第一辨识点。正面为宽圆饱满的柔和 U 形，3/4 视角远侧脸颊刻意鼓出肉感圆弧，**完全抹平颧骨转折与下颌骨硬角**；受托腮/含物挤压时突出软糯弹性（`#01, #08, #09, #15, #23, #29`）。
- **下巴与侧颜**：极短、圆钝柔缓的微收小下巴（圆角 U / 极钝弧），**绝无尖锐 V 字锥子下巴**。70°–90° 侧颜呈婴儿式短促轮廓——微凹鼻根、极短小巧圆翘纽扣鼻、极短人中、内收短圆下巴（`#03, #17, #18, #30`）。
- **低重心五官与宽眼距**：双眼中线落在全头高度的 **下 42%–50%**，**眼距偏宽（1.1–1.25 倍眼宽）**，中庭与下庭极度紧凑；耳朵小巧偏低，内部仅 1–2 笔极简 C 弧。

### 2.2 五官微解剖（Eyes, Brows, Nose, Mouth & Blush）

- **两套固定眼框模具**：
  1. **圆润拱桥无辜眼**：横向舒展的饱满圆拱形，外眼角平收或极微下垂显无辜，**绝不画尖锐上挑猫眼**；
  2. **水平压直半眼（ジト目）**：上眼睑压平为近水平粗线，直接切掉虹膜上 1/3–1/2，呈圆角扁矩形，专攻呆萌/微嫌弃/调皮坏笑（`#12, #13, #15, #31`）。
- **眼睑、睫毛与下眼线**：中粗柔收尖的**彩色上眼睑线**（深紫褐/暖红棕/深灰棕，绝非死黑），外眼角最多带 1–2 根极克制细短睫毛；紧贴上方必画一条**极细单线平行双眼皮褶**；**不画封闭实黑下眼线**，仅靠极淡柔影与腮红界定下眶。
- **4 层异色发光宝石瞳**：① 深饱和上暗帽 → ② 居中偏小柔边深瞳孔 → ③ **下半部高亮度、跨色相偏移的发光月牙反光**（深紫→金橙/樱粉、深蓝→冰青/粉白、青绿→暖黄/薄荷白）→ ④ **克制精准高光**（1 颗清晰实心白圆点主高光 + 1–2 颗极微针尖副高光，绝不堆砌碎钻/心形光污染）；眼白上 1/4 必扫一层淡冷灰紫柔影。
- **100% 透眉法则**：极细单丝微弧眉（无块状填厚），**40/40 全部透画于齐刘海表层**，确保厚刘海下微表情 100% 穿透。
- **极简微点鼻 & 微缩嘴**：正面/3/4 仅在眼下居中点 1 颗极小暖棕点（近景常伴一颗极柔小白光斑）或彻底省略，零鼻梁/鼻翼线；嘴宽仅单眼宽 1/3–1/2，零厚唇妆与成排牙齿，主打微缩符号化嘴型（极小 `o`、封闭小波浪 `﹏`、抖动波浪开口、圆角浅粉小 `D`、微弧 `︶`/`︵`、嘴角迷你吐粉舌）。
- **瓷白肌 & 双层标配腮红**：高明度暖奶油瓷白肌，阴影统一走**暖桃粉/淡珊瑚橘粉**（喷枪柔和过渡为主 + 颈下/刘海投影保利落硬边）；眼下外颊标配**双层腮红**——底层大面积柔和桃粉喷枪晕染 + 表层 **2–5 条极细平行粉色斜排线（`///`）**。

### 2.3 头发画法指纹（Hair Construction & Lighting）

- **光滑蛋顶与零粗呆毛**：发顶紧贴圆润颅骨形成流畅半球廓形，**40/40 无夸张大天线呆毛**；外轮廓干净整洁，仅在外侧/发尾克制飘出 1–3 根极细丝带状游离单丝增加呼吸感。
- **梳齿针簇齐刘海 + 下 1/3 强溶肤渐隐（核心指纹）**：不画厚重三角块状刘海，而是切分为**高密度、极纤细的梳齿/针簇竖向发绺**，发梢收成锋利细针尖并留出窄透肤缝；在刘海覆盖眉眼的下 1/3 区域叠加**暖肤色半透明柔光渐隐**，让深发尖如薄纱般融进皮肤，清晰透出细眉、双眼皮与高光。
- **贴颊修脸鬓角与疏朗内线**：两侧长直微内扣的细针尖鬓角像画框一样弧抱麻糬脸颊；大面积发块保持极净，内部线条高度疏朗，仅在发旋、刘海分缝与发梢转折点缀极细短断线。
- **零硬锯齿天使环（核心差异点）**：**彻底摒弃塑料感硬边锯齿动漫光环**，统一改用三类高级柔光：① 顶弧打碎柔化的**短竖羽状/云雾微光带**；② 一道斜劈头顶的**平行日光暖冷切面**（`#19, #31, #36`）；③ 沿发廓一侧扫出的**强亮白/淡粉紫边缘逆光（Rim Light）**（`#03, #04, #25, #40`）。
- **冷暖色偏阴影与里发反光**：仅 1–2 层简洁明暗，但色相极其通透灵动——深发受光顶面微偏暖褐/干枯玫瑰灰，暗部与贴颈内层里发强烈转向**冷靛蓝/钢蓝/雾霾蓝或淡粉环境反光**；浅发（银白/亚麻/奶茶棕）用冷灰紫蓝塑形，发尾常做**空气感羽化透明渐隐**（`#20`）。

### 2.4 可爱表情刻画密码（减法软萌体系）

NAGA 绝不靠颜艺崩坏或大嘴露牙卖萌，而是靠**「克制的微表情五件套联动」**：
1. **细透眉倾角**决定情绪基调（平缓=呆萌/倦怠、高挑柔弧=惊羞/欣喜、内端微抬八字=委屈求助）；
2. **眼睑睁度与左右不对称**制造反差（半压直眼=腹黑调皮、单眼轻弧闭眼 Wink/挤眼=俏皮娇羞、纵圆睁大=无辜惊慌）；
3. **微缩嘴型**精准定性（小 `o` 放空、封闭 `﹏` 委屈抗议、抖动波浪口慌张、迷你吐舌俏皮、含发圈/发带鼓腮）；
4. **双层腮红浓度与范围**直接放大情绪温度；
5. **10°–20° 微歪头 + 纤细小手贴近脸部/生活微动作**（托腮挤颊、捂嘴、撩耳发、抓发束、双手捧物）收束视线，让静态单图产生“生活抓拍心动感”。

---

## 3. Gemini（Nano Banana / Imagen / Flow）开箱即用提示词

### A. 完整版（NAGA 清透轻赛璐璐简易插画）

#### 英文完整风格前缀

```text
[STYLE SPECIFICATION - NAGA LUMINOUS LIGHT-CEL ANIME ILLUSTRATION]
Render in a refined modern Japanese light-cel anime illustration style inspired by clean daily character sketches, defined by ultra-soft mochi-cheeked facial proportions, needle-fine translucent bangs, dual-hue glowing jewel eyes, and restrained micro-expressions.
Head & Face Geometry: Compact cute anime proportions (4.3–5.0 heads tall) with a large plump egg-dome cranium (top 55–60% of head), slender short neck, and low facial center of gravity (eyes set slightly below vertical midpoint, wide inter-ocular spacing ~1.15x eye width, ultra-compact midface); plush outward-curving "mochi cheeks" with zero sharp cheekbones or angular jawline, tapering into a very short, soft blunt rounded U-shaped chin (never a pointy V-chin); low-set small simplified ears; in 3/4 or profile views, feature a tiny rounded upturned baby button nose and short tucked chin.
Facial Micro-Anatomy: Large wide-set innocent rounded-arch eyes with level or gently sloping outer corners (never sharp upturned cat-eyes), or flat horizontal half-lidded eyes (jitome) when teasing/deadpan; moderately bold soft-tapered colored upper lash line (deep plum-brown or warm reddish-brown, never harsh pure black) with only 1–2 tiny outer lash flicks, a whisper-thin single parallel double-eyelid crease above, and NO closed dark lower lash line; 4-layer dual-hue glowing jewel iris (deep dark upper shadow cap, small soft pupil, luminous color-shifted lower crescent bounce light, and restrained crisp pinpoint highlights: 1 clear small solid white round dot + 1–2 tiny accent specks, no cluttered sparkle soup) with pale cool lavender-grey upper sclera shadow; ultra-thin single-line eyebrows drawn 100% visibly OVER the bangs; pinpoint tiny warm-brown dot nose (optionally with a faint white specular dot, zero nose bridge lines); micro-scale minimalist mouth (1/3–1/2 of one eye's width, no lipstick or detailed teeth); luminous warm ivory porcelain skin with soft peach-pink airbrush shading and signature double-layer blush (wide soft peach-pink under-eye airbrush glow topped with 2–5 fine parallel diagonal pink hatching lines /// on the outer cheeks).
Hair Construction: Smooth plump egg-dome crown silhouette with ZERO oversized chunky ahoge; dense, finely divided comb-tooth needle-tapered bangs with narrow skin-peeking gaps and strong translucent skin-melting fade across the lower third so eyebrows and eyelids clearly show through; slender cheek-hugging needle-tipped side locks and 1–3 ultra-thin floating ribbon-like stray hairs; clean large hair planes with sparse delicate interior lines; strictly NO rigid hard-edged zig-zag anime angel-ring hair highlights—use soft broken feathery crown sheen, a clean diagonal sunlight slash, or crisp luminous white/pastel rim light instead; 1–2 light cel-airbrush shading layers with subtle warm-top to cool-inner hue shift (cool indigo, slate-blue, or soft pastel bounce in inner undersides, and airy feathered fading tips on pale hair).
Lineart, Coloring & Backdrop: Ultra-smooth digital fine round-pen colored lineart (warm brown on skin, deep indigo/plum-charcoal on dark areas, pale slate-blue on whites, zero pencil grain or rough paper texture); crisp-yet-airy 1–2 step light cel shading blended with silky soft airbrush gradients, clean simplified cloth folds; pure clean white background (#FFFFFF) with generous negative space and at most a minimal everyday prop or soft faint cast shadow.
Strict Exclusions: No pointy V-chin, no harsh thick pure-black outlines, no heavy lower eyelashes, no rigid jagged hair halo, no exaggerated grotesque anime face distortion, no lipstick or detailed teeth, no painterly impasto or paper grain, no Japanese text, no handwriting, no speech bubbles, no comic sound effects, no offscreen POV hands, no watermark or signature.
```

#### 中文完整风格前缀

```text
【全局画风规范：NAGA 系高通透轻赛璐璐 · 麻糬圆脸与溶肤发丝插画风】
采用清透精致的现代日系轻赛璐璐单人插画风格，核心围绕软糯低重心圆脸、针细强溶肤刘海、双色发光宝石眼与克制生活化微表情构建。
头部与脸型：4.3–5.0 头身娇小萌系比例，大圆蛋形饱满颅顶（占全头上半 55%–60%）、纤细短颈、低重心五官排布（眼线略低于全头中线，眼距偏宽约 1.15 倍眼宽，中下庭紧凑）；正面与 3/4 视角均呈外凸软糯的「麻糬鼓颊」，零颧骨棱角与下颌硬折角，平滑收束为极短圆钝的 U 形小下巴（严禁尖锥 V 下巴）；低位小巧简笔耳；侧脸呈婴儿式极短微翘小圆鼻与内收短下巴。
五官微解剖：宽距圆润拱桥大眼（外眼角平收或微垂，禁尖锐上挑猫眼），或调皮/呆萌时用水平压直上睑的扁矩形半眼（ジト目）；中粗柔和收尖的彩色上眼睑（深梅紫褐/暖红棕，绝非死黑），外眼角仅 1–2 根克制细短睫毛，紧贴上方画极细单线平行双眼皮，不画封闭实黑下眼线；4 层异色发光宝石瞳（上暗帽+小柔瞳孔+下半高亮度跨色相发光月牙反光+极克制 1 颗清晰小白圆主高光与 1–2 颗针尖副高光，禁碎钻光堆砌），眼白上缘扫极淡冷灰紫柔影；极细单线弯眉 100% 透画于刘海之上；极简暖棕单微点鼻（可带微小白光斑，零鼻梁线）；单眼宽 1/3–1/2 的微缩嘴型（零厚唇妆与排牙）；高明度奶油瓷白肌配暖桃粉柔喷枪阴影，眼下外颊标配双层腮红（大片桃粉柔雾晕染叠 2–5 条极细平行粉色斜排线 ///）。
头发画法：光滑饱满的蛋顶轮廓，零粗大天线呆毛；高密度细碎梳齿/针簇竖分刘海，发梢收锋利针尖，刘海下 1/3 叠加暖肤色半透明溶肤渐隐以清晰透出眉眼；两侧纤细针尖贴颊鬓角与 1–3 根丝带状飘逸游离细发；大面极干净、内部线疏朗；严禁生硬锯齿动漫天使环，改用打碎柔化的羽状微光带、斜向日光切面或清脆亮白/粉紫边缘逆光；1–2 层清透阴影带冷暖色偏（顶面微暖、贴颈内层里发透冷蓝紫或淡粉反光，浅发发尾做空气感羽化透明渐隐）。
线稿质感与背景：极致顺滑的数位细圆笔彩线（肤暖棕、暗部深靛紫灰、白衣冷灰蓝，零铅笔颗粒与纸纹），1–2 层清透赛璐璐骨架融合丝滑喷枪过渡，衣褶简洁利落；纯白背景大留白（最多附极简日常小道具或浅柔投影）。
排除项：禁止尖锥下巴、禁止粗黑死线、禁止浓密下睫毛、禁止生硬锯齿发环、禁止夸张崩坏颜艺、禁止厚涂油画纸纹、禁止任何手写日文台词/拟声词/气泡/画外人手/水印签名。
```

---

### B. 模块化专项注入段（仅抽取「头脸 + 头发 + 表情」，可嫁接任意精绘光影/场景）

> 用法：如果你想要**电影级强逆光、满铺奇幻场景或项目风格 B** 的画面完成度，但希望人物的**头型、脸颊、眉眼、头发和可爱表情**走 NAGA 手感，直接把下面这段插进你的精绘风格前缀中替代原人物五官段即可。

```text
[MODULE - NAGA HEAD, FACE, HAIR & CUTE EXPRESSION GRAMMAR]
Head & Face: Compact cute anime head proportions (4.3–5.0 heads tall, adjustable) with a plump rounded egg-dome cranium, low facial center of gravity, wide eye spacing (~1.15x eye width), ultra-compact midface, plush outward-curving mochi cheeks with zero sharp cheekbones, and a very short soft blunt U-shaped chin (never pointy).
Eyes, Brows & Blush: Wide-set rounded-arch innocent eyes with level/gently sloping outer corners (or crisp flat horizontal half-lidded jitome eyes), soft-tapered warm plum-brown upper lash line with minimal 1–2 outer lash flicks, whisper-thin parallel double-eyelid crease, NO closed dark lower lash line, 4-layer dual-hue glowing lower-crescent jewel iris with restrained pinpoint white highlights (1 crisp small round dot + 1–2 tiny specks), pale lavender-grey upper sclera shadow; ultra-thin single-line eyebrows drawn 100% visibly OVER the bangs; minimal pinpoint dot nose; micro-scale expressive mouth (no lipstick or detailed teeth); double-layer peach-pink cheek blush (soft airbrush base + 2–5 fine parallel diagonal pink hatching lines ///).
Hair Craft: Smooth egg-dome hair crown with zero oversized ahoge; dense comb-tooth needle-tapered bangs with strong lower-third translucent skin-melting fade; slender cheek-hugging needle-tipped side locks and 1–3 floating ribbon-like stray strands; clean hair masses with sparse interior lines; strictly NO hard jagged anime angel-ring highlights—use broken feathery misty crown sheen, diagonal light slashes, or luminous rim light, plus cool-warm chromatic inner-layer hair bounce.
Expression Direction: Subtle, restrained "subtraction-style" cuteness (zero grotesque anime distortion) driven by micro-shifts of thin translucent eyebrows, asymmetric eye openness, micro-mouth shapes, deepened double-layer blush, a 10–15° gentle head tilt, and delicate everyday hands-near-face gestures.
```

---

## 4. ComfyUI 提示词套件

- **SDXL / Illustrious / NoobAI-XL 正向 Style Tag 串**：

```text
masterpiece, best quality, newest, highres, absurdres, clean anime illustration, light cel shading, soft airbrush gradient, fine colored lineart, warm brown lineart on skin, compact cute proportions, round mochi cheeks, blunt soft chin, wide-set eyes, low facial gravity, dual-hue glowing lower iris, jewel eyes, restrained pinpoint eye highlights, no lower eyelashes, thin double eyelid, eyebrow visible through hair, minimal dot nose, tiny expressive mouth, double-layer peach blush, blush lines, fine comb-tooth bangs, translucent skin-melting bangs, finely tapered hair tips, wispy stray hair strands, soft broken hair highlight, chromatic inner hair shading, luminous ivory skin, warm peach skin shadows, simple white background, ultra-clean smooth finish
```

- **SDXL / Illustrious / NoobAI-XL 负向词（Negative Prompt）**：
  *(注：若本次本来就要画水手服，请手动删掉末尾的 `sailor uniform, school uniform`)*

```text
lowres, worst quality, bad quality, old, early, jpeg artifacts, signature, watermark, artist name, text, japanese text, handwriting, speech bubble, comic sound effects, offscreen hand, thick black outlines, sharp pointy chin, gaunt cheeks, upturned cat eyes, thick lower eyelashes, cluttered eye sparkles, rigid jagged hair halo, giant ahoge, lipstick, detailed teeth, exaggerated anime distortion, rough sketch, pencil texture, watercolor paper texture, impasto, muddy grey shadows, 3d render, photorealistic, bad anatomy, bad hands, extra digits, sailor uniform, school uniform
```

- **FLUX 自然语言精简版**：

```text
Clean Japanese light-cel anime character illustration with ultra-smooth fine colored lineart (warm brown on skin, deep slate-indigo on dark areas, zero thick black outlines), compact 4.5-head-tall proportions with a plump egg-dome skull, plush rounded mochi cheeks, a short blunt U-shaped chin, and low-set wide-spaced facial features; large clear rounded-arch eyes with no closed dark lower lash line, thin parallel double eyelids, luminous dual-hue color-shifted lower iris glow, and restrained crisp pinpoint white highlights; ultra-thin single-line eyebrows drawn visibly over dense comb-tooth needle-tapered bangs that fade translucently into the forehead; tiny dot nose, micro-scale cute mouth, and double-layer peach-pink blush with fine diagonal hatching lines; smooth hair without hard jagged angel rings, accented by soft broken feathery crown sheen and cool-warm inner hair shading, clean luminous ivory skin with peach shadows, pure white background, zero paper grain, zero Japanese text or speech bubbles.
```

---

## 5. NAGA 8 大招牌可爱表情模块化词库（直接拼接）

把下表任意一行的「英文自然语言模块」或「Danbooru Tag」直接拼进主体段即可复现对应微表情：

| # | 表情类型（标杆样本） | 眼 / 眉 / 嘴 / 动作联动拆解 | Gemini / FLUX 英文自然语言模块 | SDXL / Illustrious Tag |
|---|---|---|---|---|
| 1 | **害羞上目遣い·托腮轻嗔**<br>`#01, #19` | 微低头抬眼 + 柔弧略压上睑 + 轻八字细透眉 + 重双层斜线腮红 + 小梯形微张口 + 双手挤颊 | `shy upturned gaze (uwamedzukai), gentle slight furrowed thin translucent brows, intensified peach blush with diagonal lines, tiny open trapezoidal pouty mouth, cupping and gently squishing her soft mochi cheeks with both hands` | `upturned eyes, looking up, shy, heavy blush, blush lines, small open mouth, hands on own cheeks, squished cheeks` |
| 2 | **半睁呆萌·调皮腹黑 `ジト目`**<br>`#12, #13, #15, #31` | 水平压直上睑切掉上 1/3 虹膜 + 下虹膜仍高亮发光 + 平缓微弯细眉 + 微歪头 + 极小 `o` 或微露齿坏笑 | `flat horizontal half-lidded eyes (jitome) slicing the upper iris while the lower iris glows brightly, relaxed thin translucent brows, slight head tilt, tiny open 'o' mouth or mischievous tiny smirk, soft peach cheek blush with fine diagonal lines` | `jitome, half-closed eyes, flat upper eyelids, smug or deadpan, head tilt, tiny mouth, blush lines` |
| 3 | **俏皮单眼 Wink + 迷你吐舌**<br>`#02, #15, #28, #32` | 一眼圆睁亮瞳 + 另一眼仅用**单条微弯细睫毛线**自然闭合（禁硬 `>`）+ 嘴角探出迷你圆粉舌尖配小白点 | `playful natural one-eye wink with the closed eye drawn as a single soft curved colored lash line (no sharp '>' angle), bright sparkling open jewel eye, tiny cute pink tongue peeking out at the corner of her small smiling mouth with a tiny white highlight dot, slight lively head tilt` | `one eye closed, wink, soft curved closed eye, :p, tiny tongue out, playful smile, head tilt, blush lines` |
| 4 | **无防备呆萌小 `o` 放空·回眸**<br>`#03, #04, #05, #23, #24, #29, #35` | 大圆无辜亮眼直视或仰望 + 舒缓微抬细透眉 + 针尖/豆粒级极小 `o` 微张口 + 淡粉斜排线颊 + 回眸/轻侧首 | `innocent blank wide-eyed gaze looking back over her shoulder, softly raised thin translucent eyebrows, ultra-tiny pinpoint open 'o' mouth filled with pale pink, soft peach blush with delicate diagonal lines, natural candid everyday stillness` | `looking back, blank stare, innocent, wide-eyed, tiny open mouth, :o, soft blush, blush lines` |
| 5 | **委屈求助八字眉 + 波浪嘴 `﹏`**<br>`#09, #26, #36` | 俯视抬头大圆亮眼 + 清晰透刘海的温柔八字困眉 + 招牌**封闭小波浪嘴 `﹏`**（或委屈小撇嘴）+ 浓粉腮红 | `pitiful pleading upturned gaze from a slight high angle, thin delicate upturned-inner troubled eyebrows clearly visible through bangs, signature tiny closed wavy pouty mouth ('﹏'), flushed peach cheeks with diagonal blush lines` | `troubled eyebrows, v-shaped eyebrows, upturned eyes, wavy mouth, pout, flustered, heavy blush, blush lines` |
| 6 | **慌张害羞抖唇 `え？`·捂嘴**<br>`#07, #16, #18, #20, #27, #37` | 眼框纵向撑圆 + 高挑微斜细透眉 + 波浪抖动小开口 + 广域高饱和脸红 + 缩肩或双手轻捂嘴 | `flustered startled expression with vertically widened bright eyes, high-arched thin translucent brows, tiny trembling wavy open mouth, broad rosy peach cheek flush with fine diagonal lines, slightly hunched shoulders or both small hands gently covering her mouth` | `flustered, startled, wide-eyed, trembling wavy open mouth, heavy blush, blush lines, hands over mouth` |
| 7 | **含物鼓腮·单眼专注挤闭**<br>`#06, #08, #11, #19, #33, #38` | 一眼圆睁或微眯、另一眼轻压暗弧闭眼 + 嘴轻叼发带/发圈令软颊微鼓 + 歪头日常小动作 | `focused candid micro-expression, one eye gently squeezed shut as a soft curved dark lash line while the other peeks clearly, softly puffed mochi cheeks while lightly holding a hair tie or ribbon in her tiny pursed mouth, gentle head tilt` | `one eye closed, hair tie in mouth, slightly puffed cheeks, head tilt, focused expression, blush lines` |
| 8 | **恬静乖巧微弧笑 `︶`**<br>`#21, #34, #40` | 柔和圆拱亮眼 + 舒展微弯细透眉 + 极简短单线微笑弧 `︶`（零露齿）+ 轻撩耳发/提袖歪头 | `gentle serene sweet smile with soft rounded sparkling eyes, relaxed thin curved translucent brows, minimalist tiny single-curve smile ('︶', no teeth), soft peach blush with fine diagonal lines, delicately tucking hair behind her ear with a slight head tilt` | `gentle smile, small closed-mouth smile, soft eyes, head tilt, tucking hair behind ear, blush lines` |

---

## 6. 跨题材解耦实测示例 & LoRA 提纯起步

### 跨题材解耦拼装示例（零黑发 / 零水手服验证）

> 直接复制「**§3 A 完整版前缀**」+ 下方主体段（套入表情 #3 俏皮 Wink+吐舌）：

```text
Subject: A cheerful young fantasy bakery apprentice girl with warm caramel-blonde wavy hair tied in a loose side ponytail (retaining fine comb-tooth translucent bangs melting softly over her forehead and delicate needle-tipped side locks), bright olive-green eyes shifting to luminous warm lemon-gold at the lower crescent, wearing a cream cable-knit cardigan over a sage-green linen pinafore dress and brown leather ankle boots.
Expression & Pose: Playful natural one-eye wink with the closed eye drawn as a single soft curved colored lash line, bright sparkling open jewel eye, tiny cute pink tongue peeking out at the corner of her small smiling mouth with a tiny white highlight dot, intensified peach blush with fine diagonal lines; slight 15-degree head tilt, three-quarter thigh-up view, gently holding a warm freshly baked croissant near her cheek with both slender hands.
Backdrop: Pure clean white background (#FFFFFF) with generous negative space, crisp-yet-airy light cel shading, zero text, zero speech bubbles.
```

### ComfyUI 免训练参考图 & 未来 LoRA 起步建议

- **免训练直出（IP-Adapter Style / Style Redux）**：优先从 [NAGA风格样本归类表.md](NAGA风格样本归类表.md) 挑选**无文字、无气泡、无 POV 手、无猫耳**的高纯度标杆图 4–6 张，且**深浅发色混搭**防漂白/防锁黑发（推荐组合：`#01, #02, #09, #13, #21, #28`），权重 `0.55–0.70` 起调。
- **未来若训练 NAGA 风格 LoRA**：40 张全集质量极高、零重复，可直接作为核心训练集（建议把含手写日文与画外手的样本先做局部无痕修图，或务必在单图 `.txt` 打标中显式写出 `black hair, sailor uniform, japanese text, speech bubble, offscreen hand, cat ears` 让模型将其从画风权重中剥离）。
