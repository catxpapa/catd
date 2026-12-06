/**
 * 《喵次元（Cat Dimension）》官方静态站点唯一配置文件
 *
 * 1. 填入 github.owner 和 github.repo 后，书架列表与投稿入口自动同步 GitHub。
 * 2. 在各大模型平台发布「猫长老 Skill」后，将分享链接填入 skills 对应位置即可直达使用。
 */
window.CAT_DIMENSION_CONFIG = {
  projectName: "喵次元",
  projectEnName: "Cat Dimension",
  taglineZh: "用猫眼看世界",
  taglineEn: "See the World Through Cat Eyes",

  github: {
    owner: "YOUR_GITHUB_USERNAME",
    repo: "cat-dimension",
    branch: "main",
  },

  // 七大猫长老 Skill 平台链接（留空时点击将打开内置 Skill 设定指令供直接复制使用）
  skills: {
    rumble: "", // 科学长老 · 呼噜（如 Gemini Gem / GPT / Coze 分享链接）
    inky: "",   // 人文长老 · 阿墨
    shadow: "", // 幻想长老 · 影子
    lyric: "",  // 艺术长老 · 小调（待公开）
    sunny: "",  // 健康长老 · 暖暖（待公开）
    moss: "",   // 自然长老 · 青苔（待公开）
    biscuit: "" // 生活长老 · 团子（待公开）
  },

  recommendedModels: {
    text: "Gemini 4 Neon",
    image: "Midjourney --niji 8",
  },
};
