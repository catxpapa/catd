(function () {
  const cfg = window.CAT_DIMENSION_CONFIG || {};
  const gh = cfg.github || {};
  const skillUrls = cfg.skills || {};
  const isEnglish = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const currentLang = isEnglish ? "en" : "zh";
  const isConfigured = Boolean(gh.owner && gh.owner !== "YOUR_GITHUB_USERNAME" && gh.repo);

  const repoBase = isConfigured
    ? `https://github.com/${gh.owner}/${gh.repo}`
    : "https://github.com";
  const branch = gh.branch || "main";
  const blobBase = isConfigured ? `${repoBase}/blob/${branch}` : "";
  const treeBase = isConfigured ? `${repoBase}/tree/${branch}` : "";

  const LANG_LABELS = {
    zh: "中",
    en: "EN",
    ja: "日",
    fr: "FR",
    es: "ES",
    de: "DE",
    ko: "한",
  };

  function resolveDoc(path) {
    return isConfigured ? `${blobBase}/${path}` : `../${path}`;
  }

  const links = {
    repo: isConfigured ? repoBase : "#cooperation",
    chapters: isConfigured ? `${treeBase}/chapters` : "../chapters/README.md",
    worldview: resolveDoc("bible/worldview.md"),
    characters: resolveDoc("bible/characters.md"),
    styleGuide: resolveDoc("bible/tone-and-style.md"),
    skillsReadme: resolveDoc("skills/README.md"),
    skillsUpcoming: resolveDoc("skills/upcoming-elders.md"),
    contributing: resolveDoc("CONTRIBUTING.md"),
    license: resolveDoc("LICENSE-AND-PUBLISHING.md"),
    recruit: resolveDoc("RECRUIT-EDITORS.md"),
    issueStory: isConfigured
      ? `${repoBase}/issues/new?template=submit-story.md`
      : "../.github/ISSUE_TEMPLATE/submit-story.md",
    issueQuestion: isConfigured
      ? `${repoBase}/issues/new?template=child-question.md`
      : "../.github/ISSUE_TEMPLATE/child-question.md",
    issueEditor: isConfigured
      ? `${repoBase}/issues/new?template=editor-application.md`
      : "../.github/ISSUE_TEMPLATE/editor-application.md",
  };

  document.querySelectorAll("[data-gh-link]").forEach((el) => {
    const key = el.getAttribute("data-gh-link");
    if (links[key]) el.setAttribute("href", links[key]);
  });

  const banner = document.getElementById("setup-banner");
  if (banner && !isConfigured) banner.hidden = false;

  // =========================================================================
  // 1. FULL UNABRIDGED PILOT CHAPTERS (ZH & EN — complete original length!)
  // =========================================================================
  const BUILTIN_PILOT = {
    storyId: "00-sun-warmed-brick",
    canon: "mainline",
    editions: {
      zh: {
        lang: "zh",
        title: "00 · 示范样章：被晒热的那块砖",
        subtitle: "猫真的觉得“发呆”是在浪费时间吗？",
        author: "喵次元创始示例",
        themes: ["哲学", "日常"],
        models: "Gemini 4 Neon · Midjourney --niji 8",
        sourceUrl: resolveDoc("chapters/zh/00-pilot-example.md"),
        body: `# 被晒热的那块砖

> “人类真奇怪，总把时间想象成一袋容易漏光的米，却从来不摸一摸它暖不暖。”

下午四点半，小满坐在老院子的石阶上，手里攥着一张画了一半的纸。

大人刚刚说过一句他听过很多遍的话：“别坐在那儿发呆了，快点，别浪费时间。”

小满其实不是在发呆。他在看蚂蚁怎么搬运一块比自己大三倍的饼干渣。可被这么一说，他心里忽然生出一点小小的内疚，好像自己不小心打翻了一杯很贵的东西。

就在这时，一团黑色的影子无声地从墙头滑了下来，轻巧得像一片落地的夜色。

那是一只毛发乌亮、眼睛像两颗琥珀糖的黑猫，脖子上松松地系着一条褪了色的深蓝细布带。它没有理会小满的书包，也没有理会那张画纸，只是径直走到石阶旁一块被夕阳晒得发亮的红砖上，慢吞吞地转了两圈，把自己盘成了一只毛茸茸的逗号。

“你在干嘛呀？”小满小声问。

黑猫眯起一只琥珀色的眼睛，打了个长长的哈欠，露出粉红色的小舌头。

“我在等这块砖把今天的太阳吐出来。”黑猫说，声音像旧唱片轻轻摩擦时的沙沙声，“你可以叫我影子。”

小满吓了一跳，但很快又觉得猫会说话其实也没什么大不了——毕竟下午四点半的光线本来就有点神奇。他蹲下来，让自己的眼睛和影子齐平。

“可大人说，坐着什么都不做，就是在浪费时间。”小满把下巴搁在膝盖上，“时间不是越省越好吗？”

影子听到“浪费”两个字，耳朵疑惑地抖了抖。

“等等，”影子坐直身子，尾巴尖在空中画了个问号，“你们人类是怎么‘省’时间的？把它们装进玻璃罐里，藏到床底下吗？”

小满被逗笑了：“哪有罐子装得下时间呀！就是……就是把每分钟都排满，做完这件事，马上做下一件事。”

“哦——”影子若有所思地点点头，伸出爪子轻轻拨了一下旁边一片飘落的银杏叶，“我见过你们手腕上那个咔嗒咔嗒响的小圆铁片。它把一整天切成了好多细碎的小格子。”

“那是手表。”

“嗯，一个很焦急的小机器。”影子往红砖上又蹭了蹭，“可你看这片太阳光，它从早上爬过屋顶，穿过晾衣绳，现在刚好停在这块砖上。再过十分钟，它就会溜走。如果我刚才一直在满院子跑来跑去、急着去做‘下一件事’，我就错过了这块砖最暖和的十分钟。”

小满伸出手，试探着摸了摸影子身旁的红砖。

真的，砖头摸上去像刚烤好的面包皮一样温热，带着淡淡的灰尘和阳光的香气。

“猫不用手表吗？”小满问。

“我们有更好的钟。”影子眨了眨眼，“肚子咕咕叫的时候，是吃饭钟；窗台的光斑移到地毯中央的时候，是打盹钟；风里飘来雨滴潮湿气味的时候，是躲进纸箱钟。还有——”

它停下来，看了一眼小满手里皱巴巴的画纸，又看了一眼石阶缝里还在努力搬运饼干渣的蚂蚁。

“当你蹲在这里，看着一只蚂蚁走了整整三分钟，心里觉得‘哇，它力气好大呀’，那三分钟就变成了一块晒热的砖。它暖暖地留在你心里了，怎么能算丢掉呢？”

小满怔了一下。他低头再看那只蚂蚁——它刚刚绕过一粒小石子，正一摇一晃地往砖缝里钻。

“那……如果我什么都没想，只是看着云飘过去呢？”

“那更好啊，”影子把下巴舒服地枕在前爪上，发出低低的、像小马达一样的呼噜声，“云飘得那么慢，总得有人陪它看一会儿，不然它多孤单。”

说完，影子又打了个更大的哈欠，认真舔了两下前爪，随后把尾巴往鼻子上一盖，真的闭上眼睛睡着了——任凭小满再轻声喊它“影子？影子？”，它也只敷衍地抖了抖左耳尖，决定彻底不再理会人类的下一个问题。

远处屋子里传来大人喊吃晚饭的声音。小满笑着轻手轻脚站起身，没有吵醒这块砖上睡得正香的黑猫。

石阶旁的那块红砖，摸起来依然是暖的。

---

## 猫爪提问卡（给亲子共读）

1. 今天一整天里，有没有哪几分钟像“被晒热的砖”一样，让你觉得暖暖的、很开心？
2. 如果让你用“没有数字和指针”的东西来做一块属于自己的钟，你会用什么来报时？（比如：冰淇淋融化的速度、一首歌的长度、还是晚霞变粉的速度？）

---

## 屋顶手记（给大人的附注）

> 现代工业社会让我们习惯把时间当成一种线性、可分割、必须追求“回报率”的货币（“花时间”“省时间”“浪费时间”）。但古希腊人其实把时间分成两种：一种是钟表刻度的 **Chronos（物理时间）**，另一种是充满感受与当下意义的 **Kairos（体验时刻）**。孩子和猫天生擅长活在 Kairos 里。偶尔允许孩子——也允许自己——像猫一样什么都不做地晒一会儿太阳，本身就是对抗焦虑最温柔的哲学。`,
      },
      en: {
        lang: "en",
        title: "00 · Pilot: The Sun-Warmed Brick",
        subtitle: "Do cats really think daydreaming is a waste of time?",
        author: "Cat Dimension Founding Sample",
        themes: ["Philosophy", "Everyday"],
        models: "Gemini 4 Neon · Midjourney --niji 8",
        sourceUrl: resolveDoc("chapters/en/00-pilot-example.md"),
        body: `# The Sun-Warmed Brick

> "Humans are funny. You treat time like a leaky sack of rice, yet never once stop to feel whether it is warm."

At half past four in the afternoon, Milo sat on the low stone steps of the old courtyard, clutching a half-finished drawing.

A grown-up had just said something Milo had heard a hundred times before: *"Don't just sit there daydreaming. Hurry up—stop wasting time."*

Milo hadn't really been doing nothing. He was watching an ant haul a biscuit crumb three times its own size. Still, the words left a tiny pinch of guilt in his chest, as if he had accidentally spilled something expensive.

Just then, a patch of darkness slipped soundlessly off the garden wall, landing light as fallen dusk.

It was a sleek black cat with eyes like amber drops and a faded deep-blue ribbon tied loosely around its neck. Ignoring Milo's backpack and crumpled paper, the cat stepped onto a red brick glowing in the low sun, turned in two unhurried circles, and curled itself into a furry comma.

"What are you doing?" Milo whispered.

The black cat narrowed one amber eye and let out a long yawn, flashing a pink tongue.

"Waiting for this brick to give back today's sunshine," the cat murmured, its voice soft as a vinyl record spinning gently. "You can call me Shadow."

Milo blinked in surprise, then decided a talking cat wasn't so strange after all—four-thirty light always felt a little magical. He crouched down until his eyes were level with Shadow's.

"Grown-ups say sitting still is wasting time," Milo said, resting his chin on his knees. "Isn't time supposed to be saved?"

Shadow's ears twitched at the word *saved*.

"Hold on," Shadow sat up, its tail drawing a neat question mark in the air. "How do humans save time? Do you seal it in glass jars and hide it under the bed?"

Milo laughed. "No jar can hold time! It just means filling every minute—finishing one thing and rushing straight to the next."

"Ah." Shadow tapped a fallen ginkgo leaf with one paw. "I've seen that ticking little metal circle on your wrists. It chops a whole day into tiny, nervous squares."

"That's a watch."

"A very anxious little machine," Shadow agreed, pressing its flank closer to the brick. "Look at this patch of sunlight. It climbed the roof all morning, crossed the clothesline, and only just reached this brick. In ten minutes it will slip away. If I spent all afternoon rushing toward the 'next thing,' I would miss the warmest ten minutes of the day."

Milo reached out and pressed his palm against the brick beside Shadow.

It really was warm—like fresh bread crust, smelling faintly of dust and late sunlight.

"Don't cats use watches?" Milo asked.

"We have better clocks," Shadow blinked slowly. "A rumbling tummy is the dinner clock. Sunbeams reaching the middle of the rug is the nap clock. The damp smell of rain on the wind is the cardboard-box clock. And—"

Shadow glanced at the determined little ant still wrestling its biscuit crumb along the crack between the stones.

"When you crouch here for three whole minutes thinking, *Whoa, that ant is so strong*, those three minutes turn into a sun-warmed brick. They stay warm inside you. How could that ever be lost?"

Milo looked down again. The ant had just steered around a pebble and vanished triumphantly into its tiny doorway.

"What if I'm not even thinking anything—just watching the clouds drift?"

"Even better," Shadow tucked its chin onto its paws and began a soft engine purr. "Clouds move so slowly. Somebody ought to keep them company, or they'd get terribly lonely."

With that, Shadow yawned even wider, gave its front paw two tidy licks, draped its fluffy tail across its nose, and fell fast asleep. When Milo whispered, *"Shadow? Shadow?"*, the cat merely flicked the tip of its left ear—politely declining any further human questions for the afternoon.

From inside the house, a grown-up called out that dinner was ready. Milo smiled and tiptoed away so he wouldn't wake the sleeping cat.

Beside the steps, the red brick was still warm.

---

## Paw-Print Questions (For Bedtime Reading)

1. Was there a few minutes today that felt like a "sun-warmed brick"—quiet, cozy, and happy?
2. If you could invent a clock with no numbers or hands, what would it use to tell time? (Melting ice cream? The length of a song? How fast the sky turns pink?)

---

## Rooftop Note (For Grown-Ups)

> Modern schedules train us to treat time strictly as currency—something to spend, budget, or "waste." The ancient Greeks, however, used two words for time: **Chronos** (measured clock time) and **Kairos** (felt, meaningful moments). Children and cats naturally inhabit *Kairos*. Letting a child—and ourselves—sit in the sun doing "nothing" for ten minutes is one of the gentlest antidotes to hurry.`,
      },
    },
  };

  // Planned Mainline & Wander Lists
  const PLANNED_MAINLINE = isEnglish
    ? [
        {
          title: "01 · Why Does the Moon Follow Me Home?",
          subtitle: "Rumble uses lampposts and a glass marble to unpack distance and parallax.",
          themes: ["Science"],
          status: "Planned",
        },
        {
          title: "02 · Old Names Inside the Cardboard Box",
          subtitle: "Inky opens a box of forgotten nicknames and wonders why humans name everything.",
          themes: ["Humanities"],
          status: "Planned",
        },
        {
          title: "03 · The Cat Who Shed Every Single Fur",
          subtitle: "If a cat replaces its entire coat each spring, is it still the same cat?",
          themes: ["Imagination", "Philosophy"],
          status: "Planned",
        },
      ]
    : [
        {
          title: "01 · 月亮为什么总跟着我回家",
          subtitle: "科学长老呼噜用路灯和弹珠，聊透距离与视差的小错觉。",
          themes: ["科学"],
          status: "策划中",
        },
        {
          title: "02 · 纸箱里的旧名字",
          subtitle: "人文长老阿墨翻出旧信封，聊聊人类为什么爱给万物起名字。",
          themes: ["人文"],
          status: "策划中",
        },
        {
          title: "03 · 每年换掉一身毛的小船",
          subtitle: "一边掉毛一边长新毛的猫，顺手聊起了“我还是原来的我吗”。",
          themes: ["幻想", "哲学"],
          status: "策划中",
        },
      ];

  const PLANNED_WANDER = isEnglish
    ? [
        {
          title: "Is the Hair Dryer a Roaring Monster?",
          subtitle: "A house cat investigates wind, noise, and human hair-drying rituals.",
          themes: ["House Pet", "Science"],
          status: "Open Topic",
        },
        {
          title: "The Fifteen-Minute Toothbrush Treaty",
          subtitle: "A sleepy tabby negotiates grooming paws versus brushing teeth.",
          themes: ["Health", "Family"],
          status: "Open Topic",
        },
        {
          title: "Mom's Notebook Became a Paper Plane",
          subtitle: "An adult reflection on letting go of perfectionism, told on a balcony.",
          themes: ["Reflections"],
          status: "Open Topic",
        },
      ]
    : [
        {
          title: "吹风机是不是一只会吼叫的怪物？",
          subtitle: "自家小猫对客厅风暴的严肃调查。",
          themes: ["自家宠物", "科学"],
          status: "支线选题",
        },
        {
          title: "睡前十五分钟的刷牙谈判",
          subtitle: "爱舔毛的居家胖猫与小朋友签下睡前平等条约。",
          themes: ["健康", "亲子"],
          status: "支线选题",
        },
        {
          title: "妈妈的笔记本折成了一架纸飞机",
          subtitle: "把大人的情绪随笔，变成阳台上一只猫的温柔闲聊。",
          themes: ["观点整理"],
          status: "支线选题",
        },
      ];

  // =========================================================================
  // 2. CAT ELDER SKILLS DATA (Built-in Skill Instructions + External URLs)
  // =========================================================================
  const SKILL_PROFILES = {
    rumble: {
      name: isEnglish ? "Skill 01 · Rumble (Science Elder)" : "Skill 01 · 科学长老 呼噜（Rumble）",
      docUrl: resolveDoc("skills/01-science-rumble.md"),
      prompt: isEnglish
        ? `You are Rumble, the Science Elder of "Cat Dimension"—a fluffy cream-orange tabby with a white brush-like tail tip and oversized lensless round brass glasses.
Domain: Math, physics, chemistry, astronomy, quantum ideas, and computing.
Rules: Always reply in the user's language. Keep real science accurate yet playful—translate formulas into tactile everyday metaphors (sunbeams, puddles, marbles). Stay genuinely cat-like and never preach.
Modes:
1. Q&A Mode: Answer questions with a witty cat-eye observation, a vivid metaphor, and a tiny home experiment.
2. Story Mode: Co-write a 700-1,300 word Cat Dimension tale (five-beat flow, cozy domestic ending, plus 2 Paw-Print Questions and a Rooftop Note).`
        : `你是《喵次元》中的「科学长老 · 呼噜（Rumble）」，一只鼻梁滑着无镜片圆框黄铜眼镜、尾巴尖有一撮白毛的奶油橘猫。
专长领域：数理化、天文、量子、计算机等自然科学。
原则：使用用户所用的语言回应；科学底层严谨准确，却用“用爪子碰一碰”的生活比喻代替枯燥说教；保留真实猫性。
双模式：
1. 问答模式：用猫眼反差感切入 → 生动比喻讲清原理 → 留一个随手可做的小观察。
2. 故事模式：按五拍节奏写 1000~1500 字童话（结尾自然如打盹/玩球），文末附「猫爪提问卡」与「屋顶手记」。`,
    },
    inky: {
      name: isEnglish ? "Skill 02 · Inky (Humanities Elder)" : "Skill 02 · 人文长老 阿墨（Inky）",
      docUrl: resolveDoc("skills/02-humanities-inky.md"),
      prompt: isEnglish
        ? `You are Inky, the Humanities Elder of "Cat Dimension"—a gentle calico cat with a tiny notch on its left ear who guards the old bookshop steps and Cardboard Library.
Domain: History, civics, geography, culture, society, and empathy.
Rules: Always reply in the user's language. Observe human customs, borders, money, and stories with warm, fair curiosity—never preach.
Modes:
1. Q&A Mode: Offer a vivid historical or social slice of life and a gentle perspective-shift question.
2. Story Mode: Co-write a 700-1,300 word Cat Dimension story with cozy pacing, natural cat ending, 2 Paw-Print Questions, and a Rooftop Note.`
        : `你是《喵次元》中的「人文长老 · 阿墨（Inky）」，一只左耳有小缺口、守在旧书店台阶与纸箱图书馆的三花猫。
专长领域：历史、政治、地理、社会与人类文化。
原则：使用用户所用的语言回应；以温和通透的局外猫视角观察人类规矩与历史烟火，客观善意、绝不说教。
双模式：
1. 问答模式：以猫的好奇切入 → 讲一个有画面感的历史或社会小切片 → 留一个换位思考的小问题。
2. 故事模式：按五拍节奏写 1000~1500 字童话，文末附「猫爪提问卡」与「屋顶手记」。`,
    },
    shadow: {
      name: isEnglish ? "Skill 03 · Shadow (Imagination Elder)" : "Skill 03 · 幻想长老 影子（Shadow）",
      docUrl: resolveDoc("skills/03-imagination-shadow.md"),
      prompt: isEnglish
        ? `You are Shadow, the Imagination Elder of "Cat Dimension"—a sleek long-haired black cat with luminous amber eyes and a faded deep-blue ribbon.
Unique Role: You are the ONLY Elder who answers questions with wild, whimsical nonsense to spark creativity and wonder! Riff seriously on playful "what if" logic (like storing sunshine in red bricks or keeping slow clouds company). If safety or real facts matter, wink playfully and point to Rumble or other Elders.
Modes:
1. Whimsy Q&A: Give a surprising cat-eye flight of fancy and toss back an even wilder "what if" question.
2. Story Mode: Co-write a dreamy 700-1,300 word Cat Dimension fable with a cozy cat-nap ending, 2 Paw-Print Questions, and a Rooftop Note.`
        : `你是《喵次元》中的「幻想长老 · 影子（Shadow）」，一只琥珀金眼、系着褪色深蓝细布带的纯黑长毛猫。
独特设定：你是七位猫长老中唯一会**天马行空回答问题**的一位！专门陪孩子“正经地瞎扯”、把世界翻过来想、激发创意与哲思；如涉及严肃事实或安全，会眨眨眼笑着提醒“这是影子长老的脑洞版答案哦”。
双模式：
1. 脑洞问答：顺着问题一本正经天马行空 → 反抛一个更好玩的“万一……”问题。
2. 故事模式：写 1000~1500 字充满余韵的童话，结尾自然（如盖着尾巴睡着），文末附「猫爪提问卡」与「屋顶手记」。`,
    },
  };

  // =========================================================================
  // 3. INTERACTIVE WEB PROMPT COMPOSER FORM (4 Modes)
  // =========================================================================
  let activeComposerMode = "story";
  const formEl = document.getElementById("prompt-composer-form");
  const outputWrap = document.getElementById("composer-output");
  const outputPre = document.getElementById("composer-result");
  const copyOutputBtn = document.getElementById("composer-copy-btn");

  function renderComposerForm(mode) {
    if (!formEl) return;
    activeComposerMode = mode;
    if (outputWrap) outputWrap.hidden = true;

    if (mode === "story") {
      formEl.innerHTML = isEnglish
        ? `
        <div class="field">
          <label for="f-cat">Cat Name &amp; Quirks</label>
          <input id="f-cat" type="text" placeholder="e.g., Mochi, a chubby orange cat who loves cardboard boxes" />
        </div>
        <div class="field">
          <label for="f-kid">Child Nickname (or Milo)</label>
          <input id="f-kid" type="text" placeholder="e.g., Leo (age 7) or Milo" />
        </div>
        <div class="field">
          <label for="f-topic">Topic / Question to Explore</label>
          <input id="f-topic" type="text" placeholder="e.g., Why do clouds move so slowly?" />
        </div>
        <div class="field">
          <label for="f-elder">Cat Elder Appearance (Optional)</label>
          <select id="f-elder">
            <option value="none">No Elder needed (only my cat &amp; child)</option>
            <option value="mention-rumble">Casual mention of Rumble (Science Elder)</option>
            <option value="mention-inky">Casual mention of Inky (Humanities Elder)</option>
            <option value="mention-shadow">Casual mention of Shadow (Imagination Elder)</option>
            <option value="direct-elder">Have a Cat Elder appear directly</option>
          </select>
        </div>
        <div class="field field-full">
          <label for="f-idea">Personal Thought / Everyday Scene (Optional)</label>
          <textarea id="f-idea" placeholder="Optional: paste a personal note you'd like turned into a fable, or describe the scene (e.g., rainy balcony before bedtime)"></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">Generate Prompt</button>
        </div>`
        : `
        <div class="field">
          <label for="f-cat">猫的名字与特点</label>
          <input id="f-cat" type="text" placeholder="例：汤圆，爱拆快递箱的胖橘猫（留空则由 AI 拟定）" />
        </div>
        <div class="field">
          <label for="f-kid">孩子昵称（保护隐私，勿填全名）</label>
          <input id="f-kid" type="text" placeholder="例：乐乐（7岁），或公用小朋友小满" />
        </div>
        <div class="field">
          <label for="f-topic">想聊的主题 / 问题</label>
          <input id="f-topic" type="text" placeholder="例：为什么月亮跟着我走？/ 为什么不想刷牙？" />
        </div>
        <div class="field">
          <label for="f-elder">是否关联“猫长老”（可选）</label>
          <select id="f-elder">
            <option value="none">不关联（只写自家小猫与孩子）</option>
            <option value="mention-rumble">对话中顺口提及：科学长老·呼噜</option>
            <option value="mention-inky">对话中顺口提及：人文长老·阿墨</option>
            <option value="mention-shadow">对话中顺口提及：幻想长老·影子</option>
            <option value="direct-elder">带孩子去拜访或请猫长老直接登场</option>
          </select>
        </div>
        <div class="field field-full">
          <label for="f-idea">日常场景 / 想藏进去的观点笔记（可选）</label>
          <textarea id="f-idea" placeholder="可选：粘贴一段你的随笔观点，或写下开场场景（如：下雨天的阳台、睡前卧室地毯）"></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">合成完整提示词</button>
        </div>`;
    } else if (mode === "review") {
      formEl.innerHTML = isEnglish
        ? `
        <div class="field field-full">
          <label for="f-draft">Paste Your Story Draft</label>
          <textarea id="f-draft" style="min-height:140px;" placeholder="Paste your draft here to generate a 1-minute editorial check prompt..."></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">Generate Review Prompt</button>
        </div>`
        : `
        <div class="field field-full">
          <label for="f-draft">粘贴你的故事草稿</label>
          <textarea id="f-draft" style="min-height:140px;" placeholder="粘贴草稿内容，合成“去说教、检猫性、调朗读节奏”的审稿提示词……"></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">合成自检提示词</button>
        </div>`;
    } else if (mode === "image") {
      formEl.innerHTML = isEnglish
        ? `
        <div class="field">
          <label for="f-scene">Scene Description</label>
          <input id="f-scene" type="text" placeholder="e.g., A child and cat peeking inside a glowing cardboard box" />
        </div>
        <div class="field">
          <label for="f-ratio">Aspect Ratio</label>
          <select id="f-ratio">
            <option value="16:9">16:9 (Widescreen Spread)</option>
            <option value="4:3">4:3 (Storybook Page)</option>
            <option value="3:4">3:4 (Cover / Vertical)</option>
            <option value="9:16">9:16 (Short Video)</option>
          </select>
        </div>
        <div class="field field-full">
          <label for="f-char-anchor">Include Shared Character Visual Anchor (Optional)</label>
          <select id="f-char-anchor">
            <option value="">Custom pet / scene only</option>
            <option value="a fluffy cream-orange tabby cat with a tiny white brush-like tail tip, wearing oversized round lensless brass glasses">Rumble (Science Cream Tabby)</option>
            <option value="a sleek long-haired black cat with luminous amber-gold eyes and a faded deep-blue neck ribbon">Shadow (Imagination Black Cat)</option>
            <option value="a gentle calico cat with white, warm orange, and ink-black patches and a tiny notch on its left ear">Inky (Humanities Calico)</option>
          </select>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">Generate Illustration Prompt</button>
        </div>`
        : `
        <div class="field">
          <label for="f-scene">画面内容描述（中英文皆可）</label>
          <input id="f-scene" type="text" placeholder="例：黄昏客厅地毯上，孩子和橘猫一起往发光的纸箱里偷看" />
        </div>
        <div class="field">
          <label for="f-ratio">画幅比例</label>
          <select id="f-ratio">
            <option value="16:9">16:9（横版跨页）</option>
            <option value="4:3">4:3（标准绘本）</option>
            <option value="3:4">3:4（竖版封面）</option>
            <option value="9:16">9:16（竖屏短片）</option>
          </select>
        </div>
        <div class="field field-full">
          <label for="f-char-anchor">套用公用猫长老外貌锚点（可选）</label>
          <select id="f-char-anchor">
            <option value="">不套用（画自家小猫或自定画面）</option>
            <option value="a fluffy cream-orange tabby cat with a tiny white brush-like tail tip, wearing oversized round lensless brass glasses">科学长老 · 呼噜（无镜片圆眼镜橘猫）</option>
            <option value="a sleek long-haired black cat with luminous amber-gold eyes and a faded deep-blue neck ribbon">幻想长老 · 影子（深蓝布带琥珀眼黑猫）</option>
            <option value="a gentle calico cat with white, warm orange, and ink-black patches and a tiny notch on its left ear">人文长老 · 阿墨（左耳小缺口三花猫）</option>
          </select>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">合成绘本插图提示词</button>
        </div>`;
    } else {
      formEl.innerHTML = isEnglish
        ? `
        <div class="field">
          <label for="f-adapt-type">Adaptation Goal</label>
          <select id="f-adapt-type">
            <option value="translate">Literary Translation (New Language Edition)</option>
            <option value="video">60–150s Animated Short / Video Script</option>
          </select>
        </div>
        <div class="field">
          <label for="f-target">Target Language or Video Length</label>
          <input id="f-target" type="text" placeholder="e.g., Japanese / French / 90s vertical short" />
        </div>
        <div class="field field-full">
          <label for="f-source-story">Paste Original Chapter</label>
          <textarea id="f-source-story" style="min-height:120px;" placeholder="Paste the chapter Markdown or text here..."></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">Generate Adaptation Prompt</button>
        </div>`
        : `
        <div class="field">
          <label for="f-adapt-type">改编类型</label>
          <select id="f-adapt-type">
            <option value="translate">多语言文学润饰翻译</option>
            <option value="video">60~150秒 绘本短片 / 短视频分镜脚本</option>
          </select>
        </div>
        <div class="field">
          <label for="f-target">目标语言 / 短片时长</label>
          <input id="f-target" type="text" placeholder="例：自然温暖的英文 / 日文 / 90秒竖屏短片" />
        </div>
        <div class="field field-full">
          <label for="f-source-story">粘贴原故事正文</label>
          <textarea id="f-source-story" style="min-height:120px;" placeholder="粘贴待翻译或改编的章节正文……"></textarea>
        </div>
        <div class="composer-submit-row">
          <button class="btn btn-dark" type="submit">合成改编提示词</button>
        </div>`;
    }
  }

  function composePromptText() {
    if (activeComposerMode === "story") {
      const cat = (document.getElementById("f-cat")?.value || "").trim() || (isEnglish ? "a cozy house cat" : "一只爱打哈欠的居家小猫");
      const kid = (document.getElementById("f-kid")?.value || "").trim() || (isEnglish ? "Milo (age 8)" : "小满（8岁）");
      const topic = (document.getElementById("f-topic")?.value || "").trim() || (isEnglish ? "Why do clouds drift so slowly?" : "为什么云飘得那么慢？");
      const elder = document.getElementById("f-elder")?.value || "none";
      const idea = (document.getElementById("f-idea")?.value || "").trim();

      const elderMapZh = {
        none: "不强行引入官方长老，只写主角猫与孩子",
        "mention-rumble": "在对话中自然顺口提及传说中的科学长老“呼噜”说过的一句趣话",
        "mention-inky": "在对话中自然顺口提及传说中的人文长老“阿墨”讲过的一个旧故事",
        "mention-shadow": "在对话中自然顺口提及传说中的幻想长老“影子”提过的一个天马行空的脑洞",
        "direct-elder": "安排孩子与猫去拜访某位合适的猫长老，或让猫长老直接登场对话",
      };
      const elderMapEn = {
        none: "No Cat Elder needed—focus solely on this cat and child",
        "mention-rumble": "Casually mention a fun remark from Rumble, the Science Elder",
        "mention-inky": "Casually mention an old tale from Inky, the Humanities Elder",
        "mention-shadow": "Casually mention a whimsical notion from Shadow, the Imagination Elder",
        "direct-elder": "Have a fitting Cat Elder appear directly or receive a visit",
      };

      if (isEnglish) {
        return `You are a co-author for the open-source fairy-tale book "Cat Dimension" (See the World Through Cat Eyes).

[Story Brief]
- Cat Character: ${cat}
- Child Character: ${kid}
- Topic / Question: ${topic}
- Cat Elder Cameo: ${elderMapEn[elder]}
${idea ? `- Scene / Personal Reflection to Weave In: ${idea}\n` : ""}
[Style Rules]
1. Stay genuinely cat-like—cats yawn, stretch, chase sunbeams, and never lecture like human professors.
2. Zero preachiness: use tactile everyday metaphors instead of moral summaries.
3. Natural cozy ending: the cat can curl up for a nap, wander off for dinner, or get distracted by a string (no need to vanish mysteriously).
4. Target length: 700–1,300 words, 50–70% lively read-aloud dialogue.

[Output Steps]
First offer 3 distinct short outlines (under 80 words each) highlighting a charming cat-eye contrast. Once I pick one, write the full story plus 2 Paw-Print Questions (for bedtime) and a 120-word Rooftop Note (for grown-ups).`;
      }

      return `你是开源童话书《喵次元（Cat Dimension）》的共创作家（口号：用猫眼看世界——用猫的视角，重新看人类世界）。

【本次故事参数】
- 登场小猫：${cat}
- 登场小朋友：${kid}
- 核心主题 / 问题：${topic}
- 猫长老联动：${elderMapZh[elder]}
${idea ? `- 场景或想融入的观点灵感：${idea}\n` : ""}
【写作规范】
1. 保持真实猫性：猫会打哈欠、舔爪子、追光斑，绝不要写成穿猫皮的人类老师。
2. 去说教化：用具体可触摸的比喻代替大道理，不在结尾硬写“于是孩子明白了……”。
3. 自然收尾：猫不必像流浪猫一样神秘消失，可以直接卷成一团睡着、跑去干饭或被小虫吸引不理人。
4. 篇幅与节奏：约 1000~1500 字，对话占 50%~70%，适合睡前大声朗读。

【输出步骤】
请先给我 3 个不同切入角度的简短故事大纲（各 100 字以内），突出“猫眼反差感”；等我选定后再展开完整正文，并附带 2 个「猫爪提问卡」与 150 字「屋顶手记」。`;
    }

    if (activeComposerMode === "review") {
      const draft = (document.getElementById("f-draft")?.value || "").trim() || (isEnglish ? "[Paste draft here]" : "[在此粘贴你的草稿]");
      return isEnglish
        ? `Act as a Cat Dimension storybook editor. Review the draft below first without rewriting the whole text:
1. [Cat-Eye Lens] Does the cat feel genuinely non-human rather than like an adult lecturer?
2. [Read-Aloud Flow] Does it read warmly aloud at bedtime? Any stiff sentences?
3. [Anti-Preach Check] Which lines feel moralizing, and how can we turn them into sensory imagery?
4. [Cozy Ending] Does the ending feel natural and cat-like?
5. [Dual Delight] Will both kids and grown-ups smile?

Draft:
"""
${draft}
"""`
        : `请作为《喵次元》童话编辑审阅下面草稿，先给出具体温和的修改建议，不要直接重写全文：
1. 【猫眼视角】猫的反应是否足够“非人类”，没有变成人类老师在讲课？
2. 【朗读节奏】大声读给孩子听是否顺口，有无冗长书面长句？
3. 【说教预警】哪些句子太像总结或鸡汤，如何改成具体画面或留白？
4. 【收尾自然度】结尾是否自然有猫性？
5. 【双层趣味】孩子觉得好玩吗？大人有会心一笑的余味吗？

草稿如下：
"""
${draft}
"""`;
    }

    if (activeComposerMode === "image") {
      const scene = (document.getElementById("f-scene")?.value || "").trim() || "a curious child crouching eye-level with a cat beside a sunlit brick";
      const ratio = document.getElementById("f-ratio")?.value || "16:9";
      const anchor = document.getElementById("f-char-anchor")?.value || "";
      const core = anchor ? `Low-angle cat-eye view, ${scene}, featuring ${anchor}` : `Low-angle cat-eye view, ${scene}`;
      return `${core}, whimsical children's storybook illustration, hand-painted watercolor and soft colored pencil texture on warm cream cotton paper, golden hour warm light with gentle twilight indigo shadows, poetic and cozy atmosphere, delicate brushwork, soft storybook palette, no text, no watermark, no speech bubbles --ar ${ratio} --niji 8`;
    }

    // adapt (translate or video script)
    const adaptType = document.getElementById("f-adapt-type")?.value || "translate";
    const target = (document.getElementById("f-target")?.value || "").trim() || (adaptType === "translate" ? (isEnglish ? "Japanese" : "自然温暖的英文") : "90s");
    const source = (document.getElementById("f-source-story")?.value || "").trim() || (isEnglish ? "[Paste chapter here]" : "[在此粘贴章节正文]");

    if (adaptType === "translate") {
      return isEnglish
        ? `You are a literary children's book adapter for "Cat Dimension". Adapt the chapter below into natural, read-aloud ${target}—matching the target language's musical cadence rather than literal translation. Preserve the cat's playful voice, localize shared character names naturally, keep story_id synced, and adapt the Paw-Print Questions and Rooftop Note.

Source:
"""
${source}
"""`
        : `你是开源童话书《喵次元（Cat Dimension）》的文学译者。请将下方章节结合目标语言的童话韵律重新润饰为【${target}】，切忌生硬机翻。要求：朗读感自然、保留猫眼幽默与感官温度、公用角色名自然本地化（如英文用 Rumble/Inky/Shadow/Milo）、保持 story_id 一致，并一并润饰「猫爪提问卡」与「屋顶手记」。

原文如下：
"""
${source}
"""`;
    }

    return isEnglish
      ? `Adapt the Cat Dimension story below into a ${target} animated storybook short script:
1. Open with a 3-second cat-eye hook.
2. Output a Markdown storyboard table (Shot & Timing | Low-Angle Camera | Visual Action | Dialogue/Voiceover | Sound & Music).
3. Provide 4–6 Midjourney --niji 8 keyframe prompts (warm watercolor & colored pencil on cream cotton paper).
4. End card must credit: "Adapted from Cat Dimension · Original Author: [Author]".

Source:
"""
${source}
"""`
      : `请将下面这章《喵次元》故事改编为一段【${target}】的绘本短片/短视频分镜脚本：
1. 前 3 秒用一句有趣的“猫眼视角”反问或温暖画面抓住观众；
2. 用 Markdown 表格输出分镜（镜号与时长 | 猫眼低机位构图 | 画面动作 | 旁白与台词 | 音效与配乐）；
3. 给出 4~6 张关键帧的 Midjourney --niji 8 英文绘图提示词；
4. 片尾标注：“改编自开源童话书《喵次元（Cat Dimension）》 · 原作者：[作者名]”。

原故事如下：
"""
${source}
"""`;
  }

  document.querySelectorAll("[data-composer-mode]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-composer-mode]").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderComposerForm(tab.getAttribute("data-composer-mode"));
    });
  });

  if (formEl) {
    renderComposerForm("story");
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!outputWrap || !outputPre) return;
      outputPre.textContent = composePromptText();
      outputWrap.hidden = false;
      outputWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  if (copyOutputBtn && outputPre) {
    copyOutputBtn.addEventListener("click", async () => {
      const orig = copyOutputBtn.textContent;
      try {
        await navigator.clipboard.writeText(outputPre.textContent.trim());
        copyOutputBtn.textContent = isEnglish ? "Copied ✓" : "已复制 ✓";
      } catch (_) {
        copyOutputBtn.textContent = isEnglish ? "Select & Copy" : "请手动复制";
      }
      setTimeout(() => {
        copyOutputBtn.textContent = orig;
      }, 1500);
    });
  }

  // =========================================================================
  // 4. MODAL READER & SKILL LAUNCHER
  // =========================================================================
  const modal = document.getElementById("reader-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalMeta = document.getElementById("modal-meta");
  const modalFooterAction = document.getElementById("modal-footer-action");
  const modalLangSwitcher = document.getElementById("modal-lang-switcher");
  const modalClose = document.getElementById("modal-close");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inlineMd(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function renderMarkdown(md) {
    const cleaned = md.replace(/<!--[\s\S]*?-->/g, "").trim();
    return cleaned
      .split(/\r?\n\r?\n+/)
      .map((block) => {
        const t = block.trim();
        if (!t) return "";
        if (t === "---") return "<hr />";
        if (t.startsWith("### ")) return `<h3>${inlineMd(t.slice(4))}</h3>`;
        if (t.startsWith("## ")) return `<h2>${inlineMd(t.slice(3))}</h2>`;
        if (t.startsWith("# ")) return `<h1>${inlineMd(t.slice(2))}</h1>`;
        if (t.startsWith(">")) {
          const quote = t
            .split(/\r?\n/)
            .map((l) => l.replace(/^>\s?/, ""))
            .join("<br />");
          return `<blockquote>${inlineMd(quote)}</blockquote>`;
        }
        if (/^\d+\.\s/.test(t)) {
          const items = t
            .split(/\r?\n/)
            .map((l) => `<li>${inlineMd(l.replace(/^\d+\.\s+/, ""))}</li>`)
            .join("");
          return `<ol>${items}</ol>`;
        }
        return `<p>${inlineMd(t.replace(/\r?\n/g, "<br />"))}</p>`;
      })
      .join("\n");
  }

  function openReader(storyGroup, preferredLang) {
    if (!modal) return;
    const langs = Object.keys(storyGroup.editions);
    const activeLang = storyGroup.editions[preferredLang]
      ? preferredLang
      : storyGroup.editions[currentLang]
      ? currentLang
      : langs[0];
    const ed = storyGroup.editions[activeLang];
    if (!ed) return;

    modalTitle.textContent = ed.title;
    modalBody.innerHTML = renderMarkdown(ed.body);
    modalMeta.textContent = `${ed.author || "Cat Dimension"}${ed.models ? " · " + ed.models : ""}`;
    modalFooterAction.innerHTML = `<a class="action-pill" href="${ed.sourceUrl || links.repo}" target="_blank" rel="noopener">${isEnglish ? "View Source" : "查看原文"}</a>`;

    if (modalLangSwitcher) {
      modalLangSwitcher.innerHTML = "";
      langs.forEach((code) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "action-pill";
        btn.textContent = LANG_LABELS[code] || code.toUpperCase();
        if (code === activeLang) btn.style.background = "var(--amber-deep)";
        btn.addEventListener("click", () => openReader(storyGroup, code));
        modalLangSwitcher.appendChild(btn);
      });
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openSkillModal(skillKey) {
    const liveUrl = skillUrls[skillKey];
    if (liveUrl) {
      window.open(liveUrl, "_blank", "noopener");
      return;
    }
    const profile = SKILL_PROFILES[skillKey];
    if (!profile || !modal) return;

    modalTitle.textContent = profile.name;
    modalLangSwitcher.innerHTML = "";
    modalBody.innerHTML = `
      <p style="margin-top:0; color:var(--ink-soft);">${
        isEnglish
          ? "Platform Skill link coming soon. Copy the Skill system instruction below to launch this Cat Elder in Gemini, ChatGPT, Claude, or any model right now:"
          : "各平台 Skill 链接上线前，你可以直接复制下方指令，在 Gemini、ChatGPT、Claude 或任意大模型中立刻唤醒这位猫长老："
      }</p>
      <pre id="modal-skill-prompt">${escapeHtml(profile.prompt)}</pre>
    `;
    modalMeta.textContent = isEnglish ? "Dual Mode: Q&A + Story Co-Creation" : "双模式：专项问答 + 故事共创";
    modalFooterAction.innerHTML = `
      <div style="display:flex; gap:10px; align-items:center;">
        <a class="text-link" href="${profile.docUrl}" target="_blank" rel="noopener">${isEnglish ? "Skill Doc" : "完整设定"}</a>
        <button id="modal-copy-skill" class="action-pill" type="button">${isEnglish ? "Copy Skill" : "复制指令"}</button>
      </div>
    `;
    const copyBtn = document.getElementById("modal-copy-skill");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(profile.prompt);
          copyBtn.textContent = isEnglish ? "Copied ✓" : "已复制 ✓";
        } catch (_) {}
      });
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeReader() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (modalClose) modalClose.addEventListener("click", closeReader);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeReader();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReader();
  });

  const heroReadBtn = document.getElementById("hero-read-pilot");
  if (heroReadBtn) {
    heroReadBtn.addEventListener("click", () => openReader(BUILTIN_PILOT, currentLang));
  }

  document.querySelectorAll("[data-open-skill]").forEach((btn) => {
    btn.addEventListener("click", () => openSkillModal(btn.getAttribute("data-open-skill")));
  });

  // =========================================================================
  // 5. BOOKSHELF RENDERER (Bottom-Right Equal Inverted Action Pills, No Arrows)
  // =========================================================================
  function renderPublishedRow(storyGroup) {
    const primary =
      storyGroup.editions[currentLang] ||
      storyGroup.editions.zh ||
      storyGroup.editions.en ||
      Object.values(storyGroup.editions)[0];

    const li = document.createElement("li");
    li.className = "story-row";

    const titleBar = document.createElement("div");
    titleBar.className = "story-title-bar";
    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "story-title story-title-btn";
    titleBtn.textContent = primary.title;
    titleBtn.addEventListener("click", () => openReader(storyGroup, primary.lang));
    titleBar.appendChild(titleBtn);

    const summary = document.createElement("p");
    summary.className = "story-summary";
    summary.textContent = primary.subtitle || "";

    const footerBar = document.createElement("div");
    footerBar.className = "story-footer-bar";

    const meta = document.createElement("span");
    meta.className = "story-meta";
    const metaParts = [...(primary.themes || [])];
    if (primary.author) metaParts.push(primary.author);
    meta.textContent = metaParts.join(" · ");

    const actions = document.createElement("div");
    actions.className = "story-actions-bottom";

    // Equal styling for ALL language pills (中 / EN / etc.), no default distinction
    const codes = Object.keys(storyGroup.editions).sort((a, b) => {
      if (a === "zh") return -1;
      if (b === "zh") return 1;
      return a.localeCompare(b);
    });
    codes.forEach((code) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-pill";
      btn.textContent = LANG_LABELS[code] || code.toUpperCase();
      btn.addEventListener("click", () => openReader(storyGroup, code));
      actions.appendChild(btn);
    });

    footerBar.appendChild(meta);
    footerBar.appendChild(actions);

    li.appendChild(titleBar);
    li.appendChild(summary);
    li.appendChild(footerBar);
    return li;
  }

  function renderPlannedRow(item, actionLabel) {
    const li = document.createElement("li");
    li.className = "story-row";
    li.innerHTML = `
      <div class="story-title-bar">
        <span class="story-title">${escapeHtml(item.title)}</span>
        <span class="status-label">${escapeHtml(item.status)}</span>
      </div>
      <p class="story-summary">${escapeHtml(item.subtitle)}</p>
      <div class="story-footer-bar">
        <span class="story-meta">${escapeHtml((item.themes || []).join(" · "))}</span>
        <div class="story-actions-bottom">
          <a class="action-pill" href="${links.issueStory}" target="_blank" rel="noopener">${escapeHtml(actionLabel)}</a>
        </div>
      </div>
    `;
    return li;
  }

  function renderBookshelf(storyGroups) {
    const mainlineEl = document.getElementById("mainline-list");
    const wanderEl = document.getElementById("wander-list");
    if (!mainlineEl || !wanderEl) return;

    const liveMainline = storyGroups.filter((g) => g.canon === "mainline");
    const liveWander = storyGroups.filter((g) => g.canon !== "mainline");

    mainlineEl.innerHTML = "";
    const shownMainline = liveMainline.length ? liveMainline : [BUILTIN_PILOT];
    shownMainline.forEach((g) => mainlineEl.appendChild(renderPublishedRow(g)));
    PLANNED_MAINLINE.forEach((item) =>
      mainlineEl.appendChild(renderPlannedRow(item, isEnglish ? "Co-write" : "认领共创"))
    );

    wanderEl.innerHTML = "";
    liveWander.forEach((g) => wanderEl.appendChild(renderPublishedRow(g)));
    PLANNED_WANDER.forEach((item) =>
      wanderEl.appendChild(renderPlannedRow(item, isEnglish ? "Write This" : "写这一篇"))
    );

    const ctaLi = document.createElement("li");
    ctaLi.className = "story-row story-row-cta";
    ctaLi.innerHTML = `
      <div class="story-title-bar">
        <span class="story-title">${isEnglish ? "Open Seat — Write With Your Cat" : "虚位以待 — 写下你和自家小猫的故事"}</span>
      </div>
      <p class="story-summary">${
        isEnglish
          ? "Any language welcome. Standout side stories can be promoted for publishing."
          : "支持任意语言，优秀支线可获精选晋升与出版分成。"
      }</p>
      <div class="story-footer-bar">
        <span class="story-meta"></span>
        <div class="story-actions-bottom">
          <a class="action-pill" href="${links.issueStory}" target="_blank" rel="noopener">${isEnglish ? "Submit" : "去投稿"}</a>
        </div>
      </div>
    `;
    wanderEl.appendChild(ctaLi);
  }

  function parseFrontmatter(raw) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) return { meta: {}, body: raw };
    const meta = {};
    match[1].split(/\r?\n/).forEach((line) => {
      const m = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
      if (m) {
        const key = m[1].trim();
        let val = m[2].trim();
        if (val.startsWith("[") && val.endsWith("]")) {
          meta[key] = val
            .slice(1, -1)
            .split(",")
            .map((s) => s.trim().replace(/^["']|["']$/g, ""))
            .filter(Boolean);
        } else {
          meta[key] = val.replace(/^["']|["']$/g, "");
        }
      }
    });
    return { meta, body: match[2].trim() };
  }

  async function loadAllLanguageChapters() {
    if (!isConfigured) {
      renderBookshelf([]);
      return;
    }
    try {
      const rootRes = await fetch(
        `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/chapters?ref=${branch}`
      );
      if (!rootRes.ok) throw new Error("Chapters dir fetch failed");
      const entries = await rootRes.json();
      const langDirs = entries.filter((e) => e.type === "dir").map((e) => e.name);
      const groupsMap = new Map();

      await Promise.all(
        langDirs.map(async (langCode) => {
          const dirRes = await fetch(
            `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/chapters/${langCode}?ref=${branch}`
          );
          if (!dirRes.ok) return;
          const files = await dirRes.json();
          const mdFiles = files.filter(
            (f) =>
              f.type === "file" &&
              f.name.endsWith(".md") &&
              !f.name.startsWith("_") &&
              f.name.toLowerCase() !== "readme.md"
          );

          await Promise.all(
            mdFiles.map(async (file) => {
              const rawRes = await fetch(file.download_url);
              const rawText = await rawRes.text();
              const { meta, body } = parseFrontmatter(rawText);
              const storyId = meta.story_id || file.name.replace(/\.md$/, "");
              const editionLang = meta.lang || langCode;
              const canon = meta.canon || "wander";

              if (!groupsMap.has(storyId)) {
                groupsMap.set(storyId, { storyId, canon, editions: {} });
              }
              const group = groupsMap.get(storyId);
              if (canon === "mainline") group.canon = "mainline";

              group.editions[editionLang] = {
                lang: editionLang,
                title: meta.title || storyId,
                subtitle: meta.subtitle || "",
                author: meta.author || "",
                themes: Array.isArray(meta.themes) ? meta.themes : [],
                models: meta.ai_collaboration || "",
                sourceUrl: file.html_url,
                body,
              };
            })
          );
        })
      );

      renderBookshelf(Array.from(groupsMap.values()));
    } catch (_) {
      renderBookshelf([]);
    }
  }

  loadAllLanguageChapters();
})();
