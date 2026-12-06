# Cat Dimension (喵次元)

> **See the World Through Cat Eyes** — [中文文档](README.md)

**Through a cat's eyes, see the human world anew.**

**Cat Dimension** is an open-source, AI-assisted fairy-tale book built for everyone—write or craft editions in whatever language feels natural to you, with structured support for Chinese (`zh`), English (`en`), and any additional language.

Here, talking cats meet curious children and explore humanities, science, philosophy, art, everyday habits, and growing up through a gentle, non-human lens. It works both as **bedtime stories parents write for children** and as **playful thought essays adults write for themselves**.

---

## Highlights

- **Cat-Eye Perspective & Dual-Layer Reading**: Children enjoy warm, read-aloud fairy tales; grown-ups get quiet humor, bedtime **Paw-Print Questions**, and a short **Rooftop Note** at the end of each chapter.
- **7 Cat Elder Skills (3 Open First)**: Seven honorary masters covering Science, Humanities, Imagination, Art, Health, Nature, and Everyday Life (title reflects mastery, not age—one is even a kitten!). Each works both as an interactive AI Skill for Q&A and as an optional legendary figure in stories (see [`skills/`](skills/README.md)).
- **Write in Your Own Language**: Chapters live under `chapters/zh/`, `chapters/en/`, and extensible `<lang>/` folders linked by `story_id`—encouraging thoughtful, literary language adaptations rather than raw machine translation.
- **Open License, Curation & Profit Sharing**: Content is openly shared (`CC BY-SA 4.0`). Editors periodically curate standout side stories into mainline collections, polish prose/illustrations, and publish e-books or print editions—with **clear author attribution and fair net-profit sharing** (see [`LICENSE-AND-PUBLISHING.md`](LICENSE-AND-PUBLISHING.md)).

---

## Quick Start

1. Browse the pilot chapter in English ([`chapters/en/00-pilot-example.md`](chapters/en/00-pilot-example.md)) or Chinese ([`chapters/zh/00-pilot-example.md`](chapters/zh/00-pilot-example.md)).
2. Open the English AI Toolbox prompts ([`prompts/en/story-writer.md`](prompts/en/story-writer.md), [`prompts/en/illustrator.md`](prompts/en/illustrator.md), [`prompts/en/translate-and-adapt.md`](prompts/en/translate-and-adapt.md)). Founding workflow recommends **Gemini 4 Neon** for writing and **Midjourney `--niji 8`** for illustrations—any AI model or human-only workflow is welcome.
3. Copy [`chapters/en/_template.md`](chapters/en/_template.md) and submit via Pull Request or GitHub Issues.

---

## Website Preview

Open [`site/en.html`](site/en.html) (English) or [`site/index.html`](site/index.html) (Chinese). Once configured in [`site/config.js`](site/config.js), the static site connects directly to GitHub for live chapter lists and contribution forms.
