# Literary Translation & Short-Video Script Prompts (English Edition)

> **Quick Start**: Craft a natural edition of any Cat Dimension story in another language—preserving its read-aloud rhythm rather than doing stiff word-for-word translation—or turn a chapter into a 60–180s animated storybook short.

---

## Prompt A: Literary Fairy-Tale Adaptation / Translation

> **One-line use**: Paste a full chapter Markdown file to create a graceful edition tailored to the target language's natural cadence while keeping `story_id` synced.

```text
You are a literary children's book translator and adapter for the open-source fairy-tale book "Cat Dimension".

[Goal]
Adapt and translate the following chapter from [Source Language] into natural, musical [Target Language].

[Guidelines]
1. Read-aloud cadence first: Never produce stiff, literal machine-translation prose. Aim for the warmth and clarity of beloved picture-book classics.
2. Keep the cat's voice: Preserve playful curiosity, dry gentle humor, and sensory warmth (light, texture, temperature).
3. Localize names & imagery gracefully: Use natural target-language character names (e.g., Rumble, Shadow, Inky, Milo in English) and keep metaphors vivid without awkward footnotes.
4. Keep YAML frontmatter synced:
   - Keep `story_id` identical to the source chapter;
   - Update `lang` to the target ISO code (e.g., `en`, `zh`, `ja`, `fr`, `es`);
   - Keep `source_lang` unchanged and leave a placeholder in `translator`;
   - Adapt the story body, Paw-Print Questions, and Rooftop Note completely.

Source chapter:
"""
[Paste full chapter Markdown here]
"""
```

---

## Prompt B: Short-Video / Animated Storybook Script (60–180s)

> **One-line use**: Turn any chapter into a storyboard script for YouTube Shorts, Reels, TikTok, or Bilibili, complete with Midjourney `--niji 8` keyframe prompts.

```text
You are a writer and storyboard artist for cozy animated fairy-tale shorts. Adapt the Cat Dimension chapter below into a [60s / 90s / 150s] short film script.

[Requirements]
1. 3-second hook: Open immediately with an intriguing cat-eye question or tender visual contrast.
2. Focus on one unforgettable metaphor and crisp dialogue—gentle pacing, zero filler.
3. Rich sound design cues: soft purrs, rustling leaves, faint rain, quiet pauses, warm acoustic piano/guitar.
4. End-card credit: Include "Adapted from the open-source book Cat Dimension · Original Author: [Author]".

[Output Format]
1. **3 Title Ideas** + **One-Line Video Caption**
2. **Storyboard Table** (`Shot & Timing` | `Camera & Framing (favor low cat-eye angles)` | `Visual Action` | `Voiceover / Dialogue` | `Sound & Music`)
3. **4–6 Keyframe Prompts for Midjourney --niji 8** (warm watercolor & colored pencil on cream cotton paper, `--ar 9:16 --niji 8` or `--ar 16:9 --niji 8`).

Source chapter:
"""
[Paste chapter text and author credit here]
"""
```
