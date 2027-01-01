/* ==========================================================================
   专属陪伴与隐藏彩蛋文案配置（可随时直接修改下方文字与落款）
   ========================================================================== */
window.LOVE_LETTER_CONFIG = {
  recipient: "陆佳欣",
  badgeText: "For 陆佳欣",
  modalTitle: "给陆佳欣的小纸条",
  formulaCaption: "r = a(1 − sin θ)",
  salutation: "亲爱的佳欣：",
  paragraphs: [
    "当你点开这个藏在积分号里的小彩蛋时，希望它能替我给你一个轻轻的拥抱。",
    "期末复习的日子偶尔会有些疲惫，公式和定理也难免让人头疼，但你认真写下的每一道题，都在悄悄把努力积分成满分的面积。",
    "累了就抬头歇一歇，喝口温水，别给自己太大压力。无论考场上遇到什么题，你身后永远都有我替你加油。",
    "愿你下笔有神，所求皆收敛，高数期末顺顺利利，永远开心。",
  ],
  signature: "一直陪在你身边的人",
  dateLabel: "2027 · 期末伴学季",
  closeButtonText: "收好小纸条，继续加油",
};

/* ==========================================================================
   高等数学期末复习（BF-1 / F-1）· 元旦迎新护眼刷题系统配置
   ========================================================================== */
window.SITE_CONFIG = {
  // 科目基础信息
  subject: {
    name: "高等数学期末复习（BF-1/F-1）",
    shortTitle: "高数期末",
    dedication: window.LOVE_LETTER_CONFIG.badgeText,
    pageTitle: "高等数学期末复习（BF-1/F-1）· For 陆佳欣",
    searchPlaceholder: "搜索题干、公式、考点、真题年份或答案…",
    headerBadge: "🎊 2027 元旦冲刺",
  },

  // 独立本地存储前缀（本科目唯一，防止同域多科目数据串台，严禁改动以保持兼容）
  storagePrefix: "advmath_bf1_2027_ny_v1",

  // 主题标签与浏览器地址栏颜色（与 style.css 元旦护眼双模式同步）
  theme: {
    presetName: "new-year-warm",
    lightLabel: "元旦暖宣纸（浅色）",
    darkLabel: "跨夜墨金（深色）",
    lightThemeColor: "#FBF7F2",
    darkThemeColor: "#141112",
  },

  // 公式渲染模式：KaTeX + 离线纯 HTML 双保险
  formulaMode: "katex",

  // 元旦迎新轻量动效与正向鼓励语（顶栏支持一键关闭）
  effects: {
    ambient: "particles",
    ambientToggleLabel: "迎新光点",
    ambientToggleIcon: "✨",
    sparkles: true,
    sparkleIcons: ["✨", "🎊", "🏮", "⭐"],
    celebrationModal: true,
    encouragements: [
      "新年开门红，这题稳稳拿下！",
      "思路丝滑，微积分功力再涨一格！",
      "漂亮！考场遇到同款直接秒杀！",
      "跨年冲刺状态在线，继续高歌猛进！",
      "导数积分全打通，满分就在前方！",
    ],
    streakMilestone: 5,
  },

  // 题型配置（严格对齐 2026-2027-1 考纲与历年真题）
  questionTypes: ["选择题", "判断题", "填空题", "计算题", "证明解答题"],
  subjectiveTypes: ["填空题", "计算题", "证明解答题"],
  typeShortLabels: {
    选择题: "选择",
    判断题: "判断",
    填空题: "填空",
    计算题: "计算",
    证明解答题: "证明/解答",
  },

  // 错因归类标签（贴合高等数学复习诊断）
  errorReasons: [
    { key: "concept", label: "概念/定理条件记混" },
    { key: "formula", label: "求导/积分公式用错" },
    { key: "reading", label: "上下限/端点/区间漏看" },
    { key: "careless", label: "符号/系数计算粗心" },
  ],

  // 轻量间隔重复复习节奏（单位：分钟）
  spacedRepetitionMin: {
    wrong: 20,
    review: 120,
    clearing: 720,
    mastered: 4320,
  },

  // 章节排序与模拟考权重（按 2026-2027-1 考纲高频考点加权）
  chapterOrder: [
    "第一章 极限、连续与无穷小",
    "第二章 导数与微分的计算",
    "第三章 中值定理与导数的应用",
    "第四章 不定积分",
    "第五章 定积分及其应用",
    "第六章 2025-2026-1 期末真题（A/B卷）",
    "第七章 2024-2025-1 期末真题（A/B卷）",
    "第八章 2023-2024-1 期末真题（A/B卷）",
    "第九章 2021-2022-1 期末真题（A/B卷）",
  ],
  chapterWeights: {
    "第一章 极限、连续与无穷小": 22,
    "第二章 导数与微分的计算": 20,
    "第三章 中值定理与导数的应用": 26,
    "第四章 不定积分": 20,
    "第五章 定积分及其应用": 24,
    "第六章 2025-2026-1 期末真题（A/B卷）": 18,
    "第七章 2024-2025-1 期末真题（A/B卷）": 14,
    "第八章 2023-2024-1 期末真题（A/B卷）": 12,
    "第九章 2021-2022-1 期末真题（A/B卷）": 10,
  },
  defaultExpandedChapters: 2,

  // 模拟考场组卷预设（对齐 2026-2027-1 最新考纲 100 分结构）
  examPresets: [
    {
      key: "standard_2027",
      name: "📝 2027 最新考纲全真模拟卷",
      desc: "严格按 2026-2027-1 考纲结构组卷：填空 2×15 + 选择 3×10 + 计算 8×3 + 证明/解答 8×2 = 100 分，限时 120 分钟。",
      durationMin: 120,
      rules: [
        { type: "填空题", count: 15, points: 2 },
        { type: "选择题", count: 10, points: 3 },
        { type: "计算题", count: 3, points: 8 },
        { type: "证明解答题", count: 2, points: 8 },
      ],
    },
    {
      key: "past_style",
      name: "📜 历年经典结构模拟卷",
      desc: "按历年 BDF-1 试卷结构组卷：填空 3×10 + 选择 3×10 + 计算 7×4 + 证明/解答 6×2 = 100 分，限时 120 分钟。",
      durationMin: 120,
      rules: [
        { type: "填空题", count: 10, points: 3 },
        { type: "选择题", count: 10, points: 3 },
        { type: "计算题", count: 4, points: 7 },
        { type: "证明解答题", count: 2, points: 6 },
      ],
    },
    {
      key: "sprint",
      name: "⚡ 元旦考前 35 分钟速测卷",
      desc: "精选高频客观题与 2 道必考大题快速摸底，适合碎片时间检验冲刺状态。",
      durationMin: 35,
      rules: [
        { type: "填空题", count: 6, points: 5 },
        { type: "选择题", count: 6, points: 5 },
        { type: "计算题", count: 1, points: 20 },
        { type: "证明解答题", count: 1, points: 20 },
      ],
    },
  ],

  // 知识库文档 Tab 配置
  knowledgeDocs: [
    { id: "summary", label: "📘 核心考点与公式", mobileLabel: "核心考点" },
    { id: "sop", label: "📗 大题解题 SOP 模板", mobileLabel: "解题SOP" },
  ],

  // 右侧悬浮工具栏组件配置（微积分专属快捷按键）
  tools: {
    sop: { enabled: true, icon: "📖", label: "速查", tabLabel: "📖 公式&SOP" },
    reference: { enabled: true, icon: "📋", label: "公式表", tabLabel: "📋 微积分速查" },
    calc: {
      enabled: true,
      icon: "🧮",
      label: "计算",
      tabLabel: "🧮 计算器",
      quickKeys: [
        { label: "π", insert: "π" },
        { label: "e", insert: "e" },
        { label: "ln(x)", unary: "ln" },
        { label: "√x", unary: "sqrt" },
      ],
    },
    scratch: { enabled: true, icon: "✏️", label: "草稿" },
  },
};
