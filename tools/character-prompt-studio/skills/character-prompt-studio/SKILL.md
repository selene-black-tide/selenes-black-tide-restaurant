---
name: character-prompt-studio
description: 打开右侧边栏「人物提示词图鉴」面板，或处理来自插件的「拉图反推风格与详细人物提示词」任务（识别画风、服饰拆解、输出 Gemini 中文提示词与英文 Tag 并回传 JSON 到侧边栏）。
---

# 人物提示词图鉴 (Character Prompt Studio)

## 1. 打开右侧边栏面板

当用户要求打开「人物提示词图鉴」「提示词侧边栏」「查服饰图鉴」「挑人物画风」时：
- 如果插件已启用运行，直接输出一个一键打开药丸链接：
  `[人物提示词图鉴](sidecar://character-prompt-studio/prompt_pane/)`
- 如果插件尚未启用，引导用户前往插件管理页开启开关：
  `[人物提示词图鉴](customization://character-prompt-studio)`

## 2. 处理「拉图反推风格与详细提示词」任务 (`[CPS_REVERSE_JOB:<jobId>]`)

当收到包含 `[CPS_REVERSE_JOB:...]`、图片路径 `imagePath` 和结果回传路径 `resultJsonPath` 的消息时，按以下步骤执行：

1. **查看参考图**：
   - 会话上下文较轻时直接用 `read_file` 读取 `imagePath`；若当前会话已超过 150k token，按上下文卫生规则可派只读子代理读取并返回纯文本分析。
2. **输出详尽中文分析**（回复用户时清晰简洁）：
   - 画风流派与渲染媒介（如赛璐璐 / 伪厚涂 / 暗黑哥特 / Hi-Bit 像素等）
   - 线条、上色与质感特征
   - 光影方向与色彩搭配
   - 构图景别、视角与动态
   - 人物外貌与陌生服饰结构逐项拆解（指出具体领型、袖型、配饰名称）
   - 可直接喂给 Gemini 生图的详细中文自然语言提示词
   - 对应英文 Tag 提示词与建议负向避坑词
3. **写回标准 JSON 到 `resultJsonPath`**（让右侧边栏自动轮询渲染并支持一键导入拼装台）：

```json
{
  "styleName": "简洁画风名称（如：暗黑奇幻商业伪厚涂）",
  "styleSummary": "80-120字通俗中文风格总结",
  "visualBreakdown": {
    "artStyle": "画风流派与媒介",
    "lineAndColor": "线条与上色特点",
    "lightingAndPalette": "光影方向与配色方案",
    "composition": "景别构图与视角",
    "characterAndOutfit": "人物外貌与服饰结构拆解"
  },
  "geminiPromptZh": "可直接发给 Gemini 生图的详细中文提示词（120-260字）",
  "englishTags": "comma, separated, english, tags",
  "negativeTags": "bad hands, extra fingers, watermark, text",
  "matchedStyleHint": "最接近的内置风格关键词"
}
```

写回成功后，告知用户右侧边栏已自动同步该结果卡片。
