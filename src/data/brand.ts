export interface IssueConfig {
  issueNumber: string;
  seasonLabel: string;
  headlineEn: string;
  headlineCn: string;
  subline: string;
  intro: string;
}

export const CURRENT_ISSUE: IssueConfig = {
  issueNumber: 'ISSUE 001',
  seasonLabel: 'WINTER / 2026',
  headlineEn: 'NOT JUST ONE THING.',
  headlineCn: '我不止一种可能。',
  subline: 'A little bit of everything I love. · Life in beta.',
  intro:
    '一家不真正出售商品的独立个人创意商店。在这里，三维空域系统、旅行灵感手帐、校园地理图鉴、社区站点与趣味实验，都被当作同一位创作者的好奇心系列陈列。',
};

export interface NavItem {
  label: string;
  path: string;
  badge?: string;
  isArchive?: boolean;
}

export const LEFT_NAV_ITEMS: NavItem[] = [
  { label: 'NEW IN', path: '/new-in', badge: '001' },
  { label: 'SHOP ALL', path: '/shop' },
  { label: 'COLLECTIONS', path: '/collections' },
  { label: 'LOOKBOOK', path: '/lookbook', isArchive: true },
  { label: 'MY PICKS', path: '/my-picks', isArchive: true },
  { label: 'JOURNAL', path: '/journal', isArchive: true },
];

export const PHILOSOPHY_STEPS = [
  {
    step: '01 / LOVE',
    word: 'LOVE',
    cn: '喜欢',
    detail:
      '一切往往从纯粹的偏好开始：独立服装店橱窗、日系旅行杂志、城市步行尺度、胶片颗粒感与让人会心一笑的小工具。',
    example: '“喜欢逛城市小店、看地图和用镜头记录校园四季。”',
  },
  {
    step: '02 / NOTICE',
    word: 'NOTICE',
    cn: '观察',
    detail:
      '喜欢久了就会留意到断层与真实需求——攻略和行程排期为什么总割裂？校园导览为什么只讲打卡却不讲山形？低空风险如何被调度员看懂？',
    example: '“地理学训练出对空间关系和真实约束的敏感度。”',
  },
  {
    step: '03 / MAKE',
    word: 'MAKE',
    cn: '创造',
    detail:
      '用产品定义、规则边界、多 Agent 协作与反复迭代把好奇心落地成真实可运行的东西，在真机与评审反馈里不断修正。',
    example: '“收集我喜欢的，创造我想要的。Always in beta.”',
  },
];
