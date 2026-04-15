// Mock数据

// 首页数据
export const homeData = {
  greeting: "晚上好，小明",
  aiPrescription: {
    id: "rx_20260415_001",
    title: "今日疗愈：温柔拥抱",
    description: "AI检测到你最近情绪偏低，为你准备了温暖的疗愈音乐",
    tracks: [
      { id: "t001", name: "星空下的摇篮曲", artist: "心屿原创", duration: 240 },
      { id: "t002", name: "雨后的森林", artist: "自然之声", duration: 180 },
      { id: "t003", name: "温暖的拥抱", artist: "心屿原创", duration: 300 }
    ],
    moodScore: 45
  },
  sceneRecommendations: [
    { id: "s001", name: "通勤解压", cover: "/assets/commute.png", duration: "20分钟", trackCount: 8 },
    { id: "s002", name: "睡前放松", cover: "/assets/sleep.png", duration: "30分钟", trackCount: 12 },
    { id: "s003", name: "专注工作", cover: "/assets/focus.png", duration: "45分钟", trackCount: 10 }
  ],
  dailyInsight: {
    id: "di_20260415",
    content: "允许自己不完美，是走向内心平静的第一步。",
    author: "心屿心理团队"
  }
}

// 疗愈分类数据
export const therapyCategories = [
  { id: "cat_all", name: "全部", icon: "grid", count: 156 },
  { id: "cat_nature", name: "自然之声", icon: "leaf", count: 42 },
  { id: "cat_meditation", name: "冥想引导", icon: "moon", count: 35 },
  { id: "cat_classical", name: "古典疗愈", icon: "music", count: 28 },
  { id: "cat_whitenoise", name: "白噪音", icon: "cloud", count: 31 },
  { id: "cat_original", name: "心屿原创", icon: "heart", count: 20 }
]

// 播放列表数据
export const playlists = [
  {
    id: "pl_001",
    name: "深夜治愈站",
    description: "给深夜还醒着的你",
    cover: "/assets/pl_001.png",
    trackCount: 10,
    totalDuration: "45分钟",
    playCount: 12580,
    category: "cat_original",
    tracks: [
      { id: "t001", name: "星空下的摇篮曲", artist: "心屿原创", duration: 240, cover: "/assets/t001.png" },
      { id: "t002", name: "月光小夜曲", artist: "心屿原创", duration: 300, cover: "/assets/t002.png" }
    ]
  },
  {
    id: "pl_002",
    name: "海边冥想",
    description: "感受海浪的温柔",
    cover: "/assets/pl_002.png",
    trackCount: 8,
    totalDuration: "30分钟",
    playCount: 8920,
    category: "cat_nature",
    tracks: [
      { id: "t003", name: "海边的风", artist: "自然之声", duration: 300, cover: "/assets/t003.png" },
      { id: "t004", name: "海浪声", artist: "自然之声", duration: 240, cover: "/assets/t004.png" }
    ]
  }
]

// AI对话数据
export const chatData = {
  sessionId: "sess_20260415_001",
  messages: [
    {
      id: "msg_001",
      role: "user",
      content: "今天工作压力好大，感觉喘不过气来",
      mood: "anxious",
      timestamp: "2026-04-15T20:30:00Z"
    },
    {
      id: "msg_002",
      role: "ai",
      content: "听到你说工作压力大，我能感受到你现在的疲惫。长期的紧绷状态确实会让人喘不过气来。\n\n你愿意和我聊聊是什么让你感到特别有压力吗？是工作量太大了，还是有什么具体的困难？",
      mood: "empathetic",
      timestamp: "2026-04-15T20:30:05Z"
    }
  ],
  musicRecommendation: {
    show: true,
    reason: "我感觉到你有些焦虑，为你推荐一些放松的音乐",
    tracks: [
      { id: "t003", name: "海边的风", artist: "自然之声", duration: 300 },
      { id: "t004", name: "森林漫步", artist: "自然之声", duration: 240 }
    ]
  }
}

// 社区帖子数据
export const communityPosts = [
  {
    id: "post_001",
    anonymousId: "用户2827",
    content: "今天终于鼓起勇气和领导沟通了，虽然结果不是最好的，但我为自己骄傲。",
    mood: "happy",
    hugCount: 42,
    whisperCount: 5,
    timestamp: "2026-04-15T18:20:00Z",
    isOwn: false
  },
  {
    id: "post_002",
    anonymousId: "用户1056",
    content: "失眠的第三天，感觉脑子里的想法停不下来...",
    mood: "sad",
    hugCount: 128,
    whisperCount: 23,
    timestamp: "2026-04-15T02:45:00Z",
    isOwn: false
  }
]

// 用户数据
export const userData = {
  userId: "u_001",
  nickname: "小明",
  avatar: "/assets/avatar_default.png",
  healingSymbol: "🌊",
  joinDays: 15,
  stats: {
    totalHealingMinutes: 320,
    totalCheckins: 12,
    totalChatRounds: 45
  },
  thisWeekMood: {
    averageScore: 62,
    trend: "up",
    dailyScores: [55, 58, 60, 65, 70, 68, 72]
  }
}

// 情绪日历数据
export const moodCalendarData = {
  year: 2026,
  month: 4,
  days: [
    { day: 1, mood: "good", score: 72, checkinTime: "08:30" },
    { day: 2, mood: "okay", score: 60, checkinTime: "09:15" },
    { day: 3, mood: "good", score: 75, checkinTime: "08:45" },
    { day: 4, mood: "bad", score: 40, checkinTime: "22:30" },
    { day: 5, mood: "okay", score: 55, checkinTime: "08:00" },
    { day: 6, mood: null, checkinTime: null },
    { day: 7, mood: "good", score: 68, checkinTime: "09:00" }
  ]
}
