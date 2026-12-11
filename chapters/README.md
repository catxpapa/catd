# 多语言章节目录规范（Multilingual Chapters Guide）

> **快速上手导言**：《喵次元》以**中文（`zh/`）为主、英文（`en/`）并列**，并为日语、法语、西班牙语等其他语言预留统一扩展目录。每篇故事拥有唯一的 `story_id`，让不同语言译本自动对应关联。

---

## 目录结构约定

```text
chapters/
├── README.md                  # 本说明文档
├── zh/                        # 中文正文（主语言）
│   ├── _template.md           # 中文投稿标准模板
│   ├── 01-sun-warmed-brick.md # 第一章：被晒热的那块砖
│   └── 02-apple-in-the-dark.md# 第二章：眼皮后面的苹果
├── en/                        # 英文正文（并列双语）
│   ├── _template.md           # English Chapter Template
│   ├── 01-sun-warmed-brick.md # Chapter 1: The Sun-Warmed Brick
│   └── 02-apple-in-the-dark.md# Chapter 2: The Apple Behind Closed Eyes
└── <lang>/                    # 其他语言扩展目录（按 ISO 639-1 命名，如 ja/ fr/ es/ ko/）
```

---

## 多语言对应规则

1. **同一故事共用 `story_id`（章节顺序可随时重排）**：例如中文原稿 `chapters/zh/01-sun-warmed-brick.md` 的 `story_id: "sun-warmed-brick"`，英文译本放在 `chapters/en/01-sun-warmed-brick.md`，同样填写 `story_id: "sun-warmed-brick"`，并注明 `lang: "en"` 与 `translator: "译者署名"`。`story_id` 不绑死章节序号，方便后续成书时自由调整章节编排顺序。
2. **支持任意语言首发**：虽然项目以中文为主、英文并列，但任何作者都可以直接用英文或其他语言创作首发故事（`source_lang: "en"`），欢迎社区反向翻译为中文。
3. **翻译工具**：可使用 [`prompts/translate-and-adapt.md`](../prompts/translate-and-adapt.md) 中的文学童话翻译提示词，保持童话朗读韵律与“猫眼视角”。
