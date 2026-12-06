# 喵次元（Cat Dimension）

> **用猫眼看世界** — [English README](README.en.md)

**用猫的视角，重新看人类世界。**

**喵次元（Cat Dimension）** 是一本面向所有人的、借助 AI 协同创作的**多语言开源童话书**——无论你习惯用中文、英文还是其他任何语言，都可以自由提笔创作，或结合各语言的韵律重新润饰译本。

在这里，会说话的猫与充满好奇心的小朋友相遇。故事透过跳脱人类习俗与偏见的猫眼视角，用轻盈、温暖、充满童趣的对话，聊聊人文、科学、哲学、艺术、健康、安全与日常里的奇妙问题。

它既可以是**家长写给孩子的睡前故事**，也可以是**成年人借猫之口写给自己的一份观点整理**。

---

## 核心特色

- **猫眼视角与双层阅读**：正文给孩子看温暖童话与奇思妙想，文末的「猫爪提问卡」与「屋顶手记」给家长与成年读者留出延伸对话与思考空间。
- **零门槛自由续写**：完全可以用**自家宠物与自家孩子（昵称）**当主角；设定库中还备有几只公用角色与共享场景，按需自取、绝不束缚。
- **以你习惯的语言自由共创**：章节按语言分目录管理（`chapters/zh/`、`chapters/en/` 及更多语言），不同语言版本通过 `story_id` 关联，并鼓励结合语言特色重新润饰而非生硬机翻。
- **开放共享 + 精选出版分成**：鼓励自由续写、翻译与短视频/网文二创；官方会定期挑选优秀故事（含支线）润色配图并出版电子书/纸质书，**为原作者署名并按合理比例分享净利润**（详见 [版权、出版与合规公约](LICENSE-AND-PUBLISHING.md)）。

---

## 目录结构

```text
喵次元/
├── README.md                    # 中文项目总览
├── README.en.md                 # English Project Overview
├── CONTRIBUTING.md              # 共创指南与投稿规范
├── LICENSE-AND-PUBLISHING.md    # 开放共享版权、精选出版、利润分成与合规公约
├── RECRUIT-EDITORS.md           # 官方编辑与共创合作说明
├── bible/                       # 设定集（Story Bible）
│   ├── worldview.md             # 世界观、猫眼视角法则与共享场景
│   ├── characters.md            # 七大“猫长老”（首批公开3位）与公用小朋友小满（Milo）
│   └── tone-and-style.md        # 文风规范与“五拍式”童话节奏
├── skills/                      # 七大猫长老 AI Skill 设定包（问答 + 故事共创双模式）
│   ├── README.md                # Skill 架构与多平台部署说明
│   ├── 01-science-rumble.md     # 科学长老 · 呼噜（已公开）
│   ├── 02-humanities-inky.md    # 人文长老 · 阿墨（已公开）
│   ├── 03-imagination-shadow.md # 幻想长老 · 影子（已公开）
│   └── upcoming-elders.md       # 艺术/健康/自然/生活四位待公开长老蓝图
├── prompts/                     # 提示词底层文档（中英双语，官网工具箱提供交互式表单合成）
│   ├── story-writer.md          # 中文：故事写作、随笔改编与自检提示词
│   ├── illustrator.md           # 中文：统一绘本画风提示词
│   ├── translate-and-adapt.md   # 中文：多语言文学翻译与短片脚本改编提示词
│   └── en/                      # English Prompt Library（story-writer / illustrator / translate-and-adapt）
├── chapters/                    # 多语言故事正文区（以中文为主、英文并列）
│   ├── README.md                # 多语言目录与 story_id 对应规范
│   ├── zh/                      # 中文篇章（含 _template.md 与 00-pilot-example.md）
│   └── en/                      # 英文篇章（含 _template.md 与 00-pilot-example.md）
└── site/                        # 官方网站静态页面（中英双语，零构建直连 GitHub）
    ├── index.html               # 中文官网主页
    ├── en.html                  # English Official Homepage
    ├── config.js                # 唯一配置文件（填入 GitHub 仓库即可全站联动）
    ├── styles.css               # 童话绘本样式
    └── app.js                   # 自动拉取 GitHub 多语言章节与表单逻辑
```

---

## 3 分钟快速开始

1. **选主角与话题**：直接用自家小猫 + 自家孩子（昵称），选一个今天聊到的小问题（科学/哲学/人文/健康/日常均可）。
2. **打开 AI 工具箱**：复制 [`prompts/story-writer.md`](prompts/story-writer.md) 中的提示词开始共创（创始推荐 **Gemini 4 Neon** 写作、**Midjourney `--niji 8`** 画插图，完全欢迎任意模型）。
3. **套模板提交**：复制 [`chapters/zh/_template.md`](chapters/zh/_template.md)（或英文 [`chapters/en/_template.md`](chapters/en/_template.md)）填好故事与所用模型，通过 GitHub PR 或 Issues 提交即可（详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)）。
