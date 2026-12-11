# AI 插图提示词模板（Illustrator Style Guide & Prompts）

> **快速上手导言**：想画出和全书统一风格的童话插图？只需记住一个公式：**「你的画面内容 + 第 1 节的统一画风尾巴」**。
>
> **推荐模型**：本项目创始阶段推荐使用 **Midjourney `--niji 8`**（在童话绘本感、柔和光影、猫咪神态和孩童造型上极其稳定灵动）；同时**完全允许作者使用任意绘图模型**（Imagen、Flux、即梦、可灵、手绘扫描等均可），只需在章节模板的 `ai_models.image` 中注明即可。

---

## 1. 统一画风尾巴（Master Style DNA）

> **一句话用法**：把下面英文提示词直接粘贴到你的画面描述末尾，即可获得温暖、静谧、统一的绘本水彩彩铅画风。

- **英文标准画风词（推荐直接用于 Midjourney `--niji 8` 等主流模型）**：
  ```text
  whimsical children's storybook illustration, hand-painted watercolor and soft colored pencil texture on warm cream cotton paper, golden hour warm light with gentle twilight indigo shadows, poetic and cozy atmosphere, delicate brushwork, soft storybook palette, no text, no watermark, no speech bubbles --niji 8
  ```
- **中文参考画风词（适用于支持中文提示词的模型）**：
  ```text
  治愈系童话绘本插画，手绘水彩与细腻彩铅质感，微微泛黄的暖米色棉纸肌理，柔和的黄昏暖金色光线与静谧的蓝紫色阴影，温暖诗意的构图，柔和边缘，细腻笔触，无文字，无水印，无对话框
  ```

---

## 2. 官方角色视觉锚点（防止画风“变脸”）

> **一句话用法**：如果你画的是**自家小猫**，直接描述你家猫的毛色特征即可；如果你要画**官方角色**，复制下面固定英文短语保持全书外貌一致。
> **图文分工说明**：像圆框黄铜眼镜，甚至绘本风格的人类小服装这类拟人化穿戴，**在插画中都可以自由保留与呈现**，但在故事正文的文字中应尽量自然忽略不写（或向真实宠物外表方向映射）；而项圈、宠物围巾等家养动物装饰则在文字与插画中均可自然出现。

- **呼噜（科学橘猫 · 已公开）**：
  `a fluffy cream-orange tabby cat with a tiny white brush-like tail tip, wearing oversized round brass glasses slipping down its nose (no lenses), curious bright eyes`
- **影子（哲学黑猫 · 已公开）**：
  `a sleek long-haired black cat with luminous amber-gold eyes and a slightly faded deep-blue cloth collar (or loose ribbon) around its neck, serene and thoughtful posture`
- **阿墨（人文三花猫 · 已公开）**：
  `a gentle calico cat with white, warm orange, and ink-black patches, a tiny notch on its left ear, sitting beside a vintage brass button or dried ginkgo leaf`
- **小满（官方常驻小朋友 · 可替换）**：
  `a curious 8-year-old child wearing an oversized warm knitted sweater and a small canvas satchel, soft messy hair, warm expressive eyes, crouching at eye-level with the cat`

---

## 3. “猫眼构图”拼装公式

> **一句话用法**：尽量把镜头压低到“猫的高度”，画面立刻就有童话沉浸感。

```text
[低机位/平视镜头] + [猫与孩子互动动作] + [日常或奇幻小道具] + [光线与情绪] + [统一画风尾巴] + [--ar 比例]
```

**常用视角关键词**：
- `low-angle cat-eye perspective`（猫眼低机位：草丛、书桌、砖缝显得宽广神奇）
- `cozy eye-level side view`（温暖平视侧面：孩子与猫平等对望）
- `warm indoor window sunlight / puddle reflection / rooftop twilight`（窗台暖阳 / 水洼倒影 / 屋顶暮色）

---

## 4. 直接可复制的示范提示词（Midjourney `--niji 8`）

> **一句话用法**：把下面提示词里的角色或道具换成你故事里的细节，就能立刻出图。

### 示范 A：黄昏院子与晒热的红砖（户外/哲学氛围）
```text
Low-angle eye-level view in a quiet sunlit courtyard at late afternoon, a curious 8-year-old child in an oversized warm knit sweater crouching to gently touch a sun-warmed red brick, beside a sleek long-haired black cat with luminous amber-gold eyes and a faded deep-blue neck ribbon watching a tiny ant together, golden hour warm light with gentle twilight indigo shadows, whimsical children's storybook illustration, hand-painted watercolor and soft colored pencil texture on warm cream cotton paper, poetic and cozy atmosphere, delicate brushwork, no text, no watermark --ar 16:9 --niji 8
```

### 示范 B：客厅地毯与发光纸箱（居家宠物/科学氛围）
```text
Cozy eye-level indoor view on a sunlit living room rug, a child and a fluffy cream-orange tabby cat with a white tail tip and round lensless brass glasses peeking together inside a cardboard delivery box glowing softly with tiny floating paper stars and dust motes, warm afternoon window light, whimsical children's storybook illustration, hand-painted watercolor and soft colored pencil texture on warm cream cotton paper, poetic and cozy atmosphere, delicate brushwork, no text, no watermark --ar 4:3 --niji 8
```
