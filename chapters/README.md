# 多语言章节目录规范（Multilingual Chapters Guide）

> **快速上手导言**：《喵次元》以**中文（`zh/`）为主、英文（`en/`）并列**，并为日语、法语、西班牙语等其他语言预留统一扩展目录。每篇故事拥有唯一的 `story_id`，让不同语言译本自动对应关联。

---

## 目录结构约定

```text
chapters/
├── README.md                 # 本说明文档
├── zh/                       # 中文正文（主语言）
│   ├── _template.md          # 中文投稿标准模板
│   └── 00-pilot-example.md   # 中文示范样章
├── en/                       # 英文正文（并列双语）
│   ├── _template.md          # English Chapter Template
│   └── 00-pilot-example.md   # English Pilot Example
└── <lang>/                   # 其他语言扩展目录（按 ISO 639-1 命名，如 ja/ fr/ es/ ko/）
```

---

## 多语言对应规则

1. **同一故事共用 `story_id`**：例如中文原稿 `chapters/zh/00-pilot-example.md` 的 `story_id: "00-sun-warmed-brick"`，英文译本放在 `chapters/en/00-pilot-example.md`，同样填写 `story_id: "00-sun-warmed-brick"`，并注明 `lang: "en"` 与 `translator: "译者署名"`。
2. **支持任意语言首发**：虽然项目以中文为主、英文并列，但任何作者都可以直接用英文或其他语言创作首发故事（`source_lang: "en"`），欢迎社区反向翻译为中文。
3. **翻译工具**：可使用 [`prompts/translate-and-adapt.md`](../prompts/translate-and-adapt.md) 中的文学童话翻译提示词，保持童话朗读韵律与“猫眼视角”。
