export const MERCHANTS = [
  { id: "1", name: "小米科技" },
  { id: "2", name: "华为终端" },
  { id: "3", name: "OPPO" },
];

export const TREND_DATA = [
  { date: "03-12", mentionRate: 21.8, citationRate: 13.2 },
  { date: "03-13", mentionRate: 22.3, citationRate: 13.5 },
  { date: "03-14", mentionRate: 22.9, citationRate: 14.0 },
  { date: "03-15", mentionRate: 23.1, citationRate: 14.5 },
  { date: "03-16", mentionRate: 23.45, citationRate: 14.8 },
];

export const PLATFORM_DISTRIBUTION = [
  { name: "豆包", value: 45.3, fill: "#0ea5e9" },
  { name: "DeepSeek", value: 28.7, fill: "#22c55e" },
  { name: "通义千问", value: 15.2, fill: "#8b5cf6" },
  { name: "Kimi", value: 8.1, fill: "#f59e0b" },
  { name: "文心一言", value: 2.7, fill: "#ec4899" },
];

export const RADAR_DATA = [
  { subject: "提及率", 小米: 23.45, 华为: 19.3, OPPO: 14.7, fullMark: 30 },
  { subject: "引用率", 小米: 14.8, 华为: 12.1, OPPO: 9.2, fullMark: 20 },
  { subject: "可见度", 小米: 84, 华为: 76, OPPO: 68, fullMark: 100 },
  { subject: "情感分", 小米: 78, 华为: 72, OPPO: 65, fullMark: 100 },
];

export const AI_QA_LIST = [
  { id: "1", question: "2026年AI手机哪家最强？", platform: "DeepSeek", score: 92, sentiment: "积极" as const, time: "2026-03-16" },
  { id: "2", question: "小米AI功能对比华为", platform: "豆包", score: 87, sentiment: "中性" as const, time: "2026-03-16" },
  { id: "3", question: "通义千问最新更新", platform: "通义千问", score: 65, sentiment: "消极" as const, time: "2026-03-15" },
  { id: "4", question: "小米15 Pro AI评测", platform: "豆包", score: 91, sentiment: "积极" as const, time: "2026-03-16" },
  { id: "5", question: "华为Mate 70 AI能力", platform: "DeepSeek", score: 78, sentiment: "中性" as const, time: "2026-03-15" },
  { id: "6", question: "OPPO AI手机推荐", platform: "Kimi", score: 72, sentiment: "积极" as const, time: "2026-03-14" },
  { id: "7", question: "国产AI大模型对比", platform: "文心一言", score: 68, sentiment: "中性" as const, time: "2026-03-14" },
  { id: "8", question: "端侧AI vs 云侧AI", platform: "豆包", score: 85, sentiment: "积极" as const, time: "2026-03-16" },
];

export const SENTIMENT_DISTRIBUTION = [
  { name: "积极", value: 68, fill: "#22c55e" },
  { name: "中性", value: 25, fill: "#94a3b8" },
  { name: "消极", value: 7, fill: "#ef4444" },
];

export const VECTOR_TREND = [
  { date: "03-01", score: 72 },
  { date: "03-05", score: 75 },
  { date: "03-08", score: 78 },
  { date: "03-10", score: 80 },
  { date: "03-12", score: 82 },
  { date: "03-14", score: 83 },
  { date: "03-16", score: 84 },
];

export const PLATFORM_HEATMAP = [
  { platform: "豆包", score: 92 },
  { platform: "DeepSeek", score: 88 },
  { platform: "通义千问", score: 75 },
  { platform: "Kimi", score: 71 },
  { platform: "文心一言", score: 68 },
];

export const SANKEY_LINKS = [
  { source: "品牌知识库", target: "豆包", value: 45 },
  { source: "品牌知识库", target: "DeepSeek", value: 28 },
  { source: "豆包", target: "竞品引用", value: 12 },
  { source: "DeepSeek", target: "竞品引用", value: 8 },
];

export const TOP_QUESTIONS = [
  { rank: 1, question: "小米15 Pro AI评测", change: 2 },
  { rank: 2, question: "2026年AI手机哪家最强？", change: -1 },
  { rank: 3, question: "小米AI功能对比华为", change: 0 },
  { rank: 4, question: "端侧AI vs 云侧AI", change: 3 },
  { rank: 5, question: "华为Mate 70 AI能力", change: -2 },
  { rank: 6, question: "OPPO AI手机推荐", change: 1 },
  { rank: 7, question: "国产AI大模型对比", change: 0 },
  { rank: 8, question: "通义千问最新更新", change: -1 },
  { rank: 9, question: "AI手机续航对比", change: 5 },
  { rank: 10, question: "小米澎湃OS AI", change: 2 },
];

export const FUNNEL_DATA = [
  { stage: "AI曝光", value: 100, fill: "#0ea5e9" },
  { stage: "点击", value: 34, fill: "#38bdf8" },
  { stage: "线索", value: 12, fill: "#22c55e" },
  { stage: "转化", value: 4.8, fill: "#4ade80" },
];

export const REPORTS = [
  { id: "1", title: "2026年3月GEO月报", desc: "提及率趋势 + 竞品对比", date: "2026-03-16" },
  { id: "2", title: "2026年2月GEO月报", desc: "平台分布分析", date: "2026-02-28" },
  { id: "3", title: "2026年1月GEO月报", desc: "年度总结", date: "2026-01-31" },
];

export const ALERTS = [
  { id: "1", type: "warning" as const, text: "提及率低于5%（华为竞品）" },
  { id: "2", type: "warning" as const, text: "情感负向超10%" },
];
