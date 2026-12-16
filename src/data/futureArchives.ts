export interface ArchiveColumnMeta {
  slug: 'lookbook' | 'my-picks' | 'journal';
  navTitle: string;
  cnTitle: string;
  statusTag: string;
  accentColor: string;
  subtitle: string;
  description: string;
  plannedTypes: string[];
  schemaExample: string;
}

export const FUTURE_ARCHIVES: Record<'lookbook' | 'my-picks' | 'journal', ArchiveColumnMeta> = {
  lookbook: {
    slug: 'lookbook',
    navTitle: 'LOOKBOOK',
    cnTitle: '个人摄影、旅行与穿搭视觉志',
    statusTag: 'ARCHIVE IN PREPARATION · 栏目已预留',
    accentColor: '#DE9ABF',
    subtitle: 'Things I see through a lens, on foot, or in the mirror.',
    description:
      '未来用于收录个人旅行摄影、城市步行街头片段、日常穿搭与胶片随拍。遵循内容真实性原则，本轮尚未导入创作者本人筛选授权的摄影原片，不以概念生成图冒充真实旅行照片。',
    plannedTypes: [
      '旅行胶片与数码随拍（按城市 / 季节编号）',
      '日常 OOTD 与独立买手店单品搭配记录',
      '校园四季光线观察（如武大樱花季实景延伸）',
    ],
    schemaExample: `{
  id: "lb-2026-001",
  season: "WINTER / 2026",
  city: "Wuhan",
  type: "city-walk" | "travel" | "outfit",
  images: string[],
  cameraNote: string,
  published: boolean
}`,
  },
  'my-picks': {
    slug: 'my-picks',
    navTitle: 'MY PICKS',
    cnTitle: '私人审美收藏与买手店选品',
    statusTag: 'ARCHIVE IN PREPARATION · 栏目已预留',
    accentColor: '#9D87CE',
    subtitle: 'Objects, garments, color palettes, books, music & films.',
    description:
      '像一间不卖货的日系买手店选品架，记录真正打动我的品牌、中古服饰、设计小物、配色灵感、书影音清单。本轮遵循「不虚构个人收藏」原则，等待创作者本人逐件上架。',
    plannedTypes: [
      '服饰与独立品牌单品观察（面料 / 剪裁 / 包装吊牌）',
      '中古小物、文具、纸品与咖啡店纪念票根',
      '季度色彩切片与书 / 影 / 音私藏索引',
    ],
    schemaExample: `{
  id: "pick-001",
  category: "brand" | "vintage" | "stationery" | "color" | "media",
  title: string,
  whyILoveIt: string,
  noticedDetail: string,
  tags: string[]
}`,
  },
  journal: {
    slug: 'journal',
    navTitle: 'JOURNAL',
    cnTitle: '城市观察、创作过程与人生试营业',
    statusTag: 'ARCHIVE IN PREPARATION · 栏目已预留',
    accentColor: '#EBD78C',
    subtitle: 'Field notes from geography, consumer observation & life in beta.',
    description:
      '这里会存放以地理学和消费者观察视角写下的碎碎念：一次步行体验、一次零售门店动线观察、一个新产品的诞生记录，以及「Life in beta」的成长手记。本轮未虚构任何个人日记正文。',
    plannedTypes: [
      '城市空间与步行尺度田野笔记',
      '零售门店与年轻消费行为观察随笔',
      '产品从 LOVE → NOTICE → MAKE 的幕后拆解',
    ],
    schemaExample: `{
  id: "jrn-001",
  date: "2026-12",
  topic: "spatial-note" | "consumer-note" | "maker-log",
  title: string,
  excerpt: string,
  readingMinutes: number
}`,
  },
};

export interface CollectionSeries {
  id: string;
  issueTag: string;
  title: string;
  cnTitle: string;
  accent: string;
  description: string;
  projectSlugs: string[];
}

export const COLLECTION_SERIES: CollectionSeries[] = [
  {
    id: 'spatial-systems',
    issueTag: 'SERIES 01 / SPATIAL & GEO',
    title: 'SPATIAL CURIOSITY',
    cnTitle: '空间尺度与地理视角系列',
    accent: '#344B32',
    description:
      '把自然地理学的空间思维迁移到三维城市低空调度、校园地形叙事与旅行地理聚类之中。',
    projectSlugs: ['sky-balance', 'luojia-walk', 'travel-my-way'],
  },
  {
    id: 'everyday-ai-tools',
    issueTag: 'SERIES 02 / TOOLS & PLAY',
    title: 'EVERYDAY BETA LAB',
    cnTitle: '日常灵光与轻交互实验系列',
    accent: '#DE9ABF',
    description:
      '围绕拍照乐趣与跨语种阅读等微切口需求打造的工具，在边界感、延迟和趣味性之间做克制取舍。',
    projectSlugs: ['pink-aura-cam', 'word-bridge', 'travel-my-way'],
  },
  {
    id: 'community-archive',
    issueTag: 'SERIES 03 / COMMUNITY & ZINE',
    title: 'MEMORY & COMMUNITY',
    cnTitle: '社群记忆与情感档案馆系列',
    accent: '#6384B5',
    description:
      '既讲究「私人纪念册」式的视觉氛围与仪式感，也把 UGC 审核、权限隔离和内容真实性放到台前。',
    projectSlugs: ['xianglin-station', 'luojia-walk'],
  },
];
