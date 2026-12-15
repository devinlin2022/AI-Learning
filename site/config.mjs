/**
 * Site-wide configuration: categories, UI strings, and navigation metadata.
 * Everything user-facing exists in both Chinese and English.
 */

export const SITE = {
  zh: {
    title: 'AI 学习工作台',
    subtitle: 'Agent 与大模型 · 从入门到求职的系统化知识库',
    description:
      '汇集 Agent、上下文工程、RAG、后训练、评测与面试求职的中文学习资料，一站式学习工作台。',
  },
  en: {
    title: 'AI Learning Workbench',
    subtitle: 'Agents & LLMs · A structured path from basics to job-ready',
    description:
      'A bilingual workbench covering Agents, context engineering, RAG, post-training, evaluation, and interview prep.',
  },
};

/**
 * Categories map to the numbered folders under docs/.
 * `order` keeps the sidebar stable; `icon` is an inline SVG path id.
 */
export const CATEGORIES = [
  {
    id: '00-getting-started',
    icon: 'rocket',
    zh: { name: '快速开始', desc: '学习地图、前 7 天计划与资源筛选标准' },
    en: { name: 'Getting Started', desc: 'Learning map, first-7-days plan, resource quality bar' },
  },
  {
    id: '01-theory',
    icon: 'atom',
    zh: { name: '基础理论', desc: 'Agent 原理、ReAct、评测指标与主流基座模型' },
    en: { name: 'Foundations', desc: 'Agent principles, ReAct, evaluation metrics, base models' },
  },
  {
    id: '02-tech-stack',
    icon: 'layers',
    zh: { name: '技术栈', desc: '上下文工程、记忆、MCP、后训练与评估工程' },
    en: { name: 'Tech Stack', desc: 'Context engineering, memory, MCP, post-training, evals' },
  },
  {
    id: '03-practice',
    icon: 'hammer',
    zh: { name: '实践指南', desc: '安全、生产环境挑战与可写进简历的项目' },
    en: { name: 'Practice', desc: 'Security, production challenges, résumé-worthy projects' },
  },
  {
    id: '04-interview',
    icon: 'chat',
    zh: { name: '面试与求职', desc: '题库、面经、简历、谈薪与前沿专题' },
    en: { name: 'Interview & Career', desc: 'Question banks, real cases, résumés, salary, frontier topics' },
  },
  {
    id: '05-roadmaps',
    icon: 'map',
    zh: { name: '学习路线', desc: '开发岗、算法岗、具身智能的完整路线图' },
    en: { name: 'Roadmaps', desc: 'Full tracks for engineering, research, and embodied AI' },
  },
  {
    id: '06-research-frontiers',
    icon: 'sparkle',
    zh: { name: '科研前沿', desc: '值得重投入的研究方向与递归自我改进全景' },
    en: { name: 'Research Frontiers', desc: 'High-conviction research directions and the RSI landscape' },
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

/** UI strings. */
export const UI = {
  zh: {
    home: '首页',
    search: '搜索',
    searchPlaceholder: '搜索标题或正文…',
    progress: '学习进度',
    bookmarks: '收藏',
    allDocs: '全部文档',
    docs: '篇文档',
    readTime: '分钟阅读',
    markRead: '标记为已读',
    markUnread: '取消已读',
    bookmark: '收藏',
    unbookmark: '取消收藏',
    prev: '上一篇',
    next: '下一篇',
    onThisPage: '本页目录',
    contents: '目录',
    type: '类型',
    level: '难度',
    topics: '主题',
    words: '字',
    noResults: '没有找到匹配的内容',
    searchHint: '输入关键词开始搜索',
    completed: '已完成',
    totalRead: '已读文档',
    streak: '连续学习',
    days: '天',
    continueLearning: '继续学习',
    startHere: '从这里开始',
    browseByCategory: '按分类浏览',
    recentlyRead: '最近阅读',
    nothingYet: '还没有学习记录，从一篇文档开始吧。',
    resetProgress: '重置进度',
    toggleTheme: '切换主题',
    langSwitch: 'English',
    langSwitchHint: 'Switch to English',
    backToTop: '回到顶部',
    source: '查看上游原文',
    updated: '同步于',
    untranslated: '本篇部分内容暂未翻译',
    filterAll: '全部',
    results: '条结果',
    categories: '分类',
    expandAll: '展开全部',
    collapseAll: '收起全部',
  },
  en: {
    home: 'Home',
    search: 'Search',
    searchPlaceholder: 'Search titles and content…',
    progress: 'Progress',
    bookmarks: 'Bookmarks',
    allDocs: 'All docs',
    docs: 'docs',
    readTime: 'min read',
    markRead: 'Mark as read',
    markUnread: 'Mark as unread',
    bookmark: 'Bookmark',
    unbookmark: 'Remove bookmark',
    prev: 'Previous',
    next: 'Next',
    onThisPage: 'On this page',
    contents: 'Contents',
    type: 'Type',
    level: 'Level',
    topics: 'Topics',
    words: 'words',
    noResults: 'No matching content',
    searchHint: 'Type a keyword to search',
    completed: 'completed',
    totalRead: 'Docs read',
    streak: 'Study streak',
    days: 'days',
    continueLearning: 'Continue learning',
    startHere: 'Start here',
    browseByCategory: 'Browse by category',
    recentlyRead: 'Recently read',
    nothingYet: 'No study history yet — open a doc to begin.',
    resetProgress: 'Reset progress',
    toggleTheme: 'Toggle theme',
    langSwitch: '中文',
    langSwitchHint: '切换到中文',
    backToTop: 'Back to top',
    source: 'View upstream source',
    updated: 'Synced',
    untranslated: 'Parts of this page are not translated yet',
    filterAll: 'All',
    results: 'results',
    categories: 'Categories',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
  },
};

/** Badge colour classes keyed by difficulty level. */
export const LEVEL_CLASS = {
  入门: 'lv-beginner',
  进阶: 'lv-intermediate',
  高阶: 'lv-advanced',
  通用: 'lv-general',
  Beginner: 'lv-beginner',
  Intermediate: 'lv-intermediate',
  Advanced: 'lv-advanced',
  General: 'lv-general',
};

export const UPSTREAM = {
  repo: process.env.UPSTREAM || 'adongwanai/AgentGuide',
  branch: process.env.UPSTREAM_BRANCH || 'main',
};

export const UPSTREAM_BLOB = `https://github.com/${UPSTREAM.repo}/blob/${UPSTREAM.branch}`;
