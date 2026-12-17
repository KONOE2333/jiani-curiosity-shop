export interface ResumeTrack {
  id: string;
  track: string;
  version: string;
  targetRoles: string[];
  summary: string;
  highlights: string[];
  pdfUrl: string;
  pdfFileName: string;
}

export const CREATOR_PROFILE = {
  nameCn: '姚嘉妮',
  nameEn: 'Jiani Yao',
  handle: "JIANI'S CURIOSITY SHOP",
  graduation: '预计 2028 年 6 月毕业 · 自然地理学硕士研究生',
  tagline: '收集我喜欢的，创造我想要的。',
  bioShort:
    '武汉大学自然地理学硕士在读，本科保研自兰州大学地理学基地班。游走于空间科学、数字产品设计、AI 评测与消费品牌观察之间，相信「LOVE → NOTICE → MAKE」的创作路径。',
  education: [
    {
      school: '武汉大学（985）',
      degree: '自然地理学 · 硕士研究生',
      period: '2025.09 — 2028.06（预计）',
      details: '平均成绩 92.45 / 100，15 门课程获 A 及以上；日语 JLPT N3。',
    },
    {
      school: '兰州大学（985）',
      degree: '地理学基地班 · 本科',
      period: '2021.09 — 2025.06',
      details: '综合测评第一（1/31），推免至武汉大学；英语 CET-6：549 分。',
    },
  ],
  experiences: [
    {
      org: '小红书 REDSCHOOL',
      role: '校园大使',
      period: '2026.12 — 至今',
      category: 'BRAND & CAMPAIGN',
      bullets: [
        '围绕年轻消费者对彩妆使用门槛与审美规则的真实感受，完成「给我点颜色瞧瞧！」品牌快闪提案，设计自主试妆、色彩命名与电子色卡共创机制。',
        '结合校园社群传播路径，设计无需露脸的 UGC 参与机制，并制定冷启动、礼品库存告急与客流爆满三类现场应急预案。',
      ],
    },
    {
      org: 'Hollister',
      role: 'Brand Representative',
      period: '2026.03 — 至今',
      category: 'RETAIL & BRAND',
      bullets: [
        '面向顾客提供个性化商品推荐与穿搭建议，协同卖场陈列维护、试衣间管理、收银及库存流转，积累国际服饰品牌标准化零售运营经验。',
        '结合高峰客流观察理解岗位增援与任务前置流程，参与门店调货、线上订单打包与仓库履约。',
      ],
    },
    {
      org: '茶颜悦色',
      role: '寒假门店实践',
      period: '2025 年寒假',
      category: 'RETAIL & SERVICE',
      bullets: [
        '参与饮品制作、产品试饮推荐、点单收银与库存清点，一线体验新消费品牌的服务流程与现场节奏。',
      ],
    },
    {
      org: '莫干山地信实验室 / 咸宁智慧低空 / 广西平陆运河',
      role: '科研与工程项目实践成员',
      period: '2025 — 2026',
      category: 'RESEARCH & GEO',
      bullets: [
        '参与莫干山低空空域容量与风险课题的标书及合同撰写、合作方需求沟通、技术方案设计、算法系统化迭代与专利技术交底材料修改。',
        '承担咸宁无人机项目申请书全流程撰写与驻场推进，协助广西平陆运河复垦碳效应多源数据分析与阶段报告组织。',
      ],
    },
    {
      org: '武汉大学资环学院研究生会',
      role: '职业发展部部长',
      period: '2025 — 2026',
      category: 'LEADERSHIP',
      bullets: [
        '统筹校园就业服务、跨学院合作与校企参访；部门累计发布 12 期求职快报、汇总 264 条就业资讯，组织第四届面试技巧大赛（初赛 89 人参与）。',
        '参与大湾区企业调研与行业探索社会实践，团队获校级社会实践项目三等奖。',
      ],
    },
    {
      org: '兰州大学资源环境学院学生会',
      role: '主席（历任青年传媒中心部员、文艺部部长）',
      period: '2021 — 2025',
      category: 'LEADERSHIP',
      bullets: [
        '统筹院级文艺与校园大型活动策划、媒体传播与跨部门协作执行。',
      ],
    },
  ],
  skills: [
    '产品需求定义与信息架构',
    'AI 方案基准评测与边界设计',
    '多 Agent 协作与验收质控',
    '消费品牌洞察与快闪策划',
    '零售门店陈列与运营观察',
    '空间地理分析与数据可视化',
    '英语 CET-6 (549) · 日语 JLPT N3',
  ],
};

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: 'product-ai',
    track: '方向一 · 互联网产品 / AI 产品',
    version: 'V1.5',
    targetRoles: ['互联网产品经理实习生', 'AI 产品经理实习生', '空间/地理智能产品'],
    summary:
      '主推《空域智衡》三维协同决策系统与《Travel My Way》本地优先旅行规划 App，突出需求拆解、AI 抽取基准评测、Human-in-the-Loop 护栏设计与真机闭环交付。',
    highlights: [
      '空域智衡：5 大业务模块、24.86 万体素、全国总决赛晋级',
      'Travel My Way：20 移动路由、3 轮抽取评测、Android 真机验收通过',
      '翔霖小站 & 珞珈漫游指南：UGC 社区治理与空间叙事交互',
    ],
    pdfUrl: 'resumes/姚嘉妮_产品与AI产品实习简历_V1.5.pdf',
    pdfFileName: '姚嘉妮_产品与AI产品实习简历_V1.5.pdf',
  },
  {
    id: 'brand-ops',
    track: '方向二 · 品牌市场 / 商业运营 / 商品企划',
    version: 'V1.2',
    targetRoles: ['品牌市场实习生', '商业运营实习生', '商品企划 / 内容运营'],
    summary:
      '围绕消费洞察与活动企划，整合小红书 REDSCHOOL 校园快闪提案、Hollister 门店陈列与履约观察、茶颜悦色一线体验，以及《翔霖小站》UGC 社群共创经验。',
    highlights: [
      '小红书 REDSCHOOL：「给我点颜色瞧瞧！」快闪创意与应急预案',
      'Hollister：个性化搭配推荐、陈列维护与仓店流转观察',
      '校园与社群：89 人面试大赛统筹、8 页共创社区规则设计',
    ],
    pdfUrl: 'resumes/姚嘉妮_品牌市场与商业运营实习简历_V1.2.pdf',
    pdfFileName: '姚嘉妮_品牌市场与商业运营实习简历_V1.2.pdf',
  },
  {
    id: 'pm-general',
    track: '方向三 · 综合商业 / 项目管理',
    version: 'V1.0',
    targetRoles: ['项目管理实习生', '综合商业 / 战略运营实习生'],
    summary:
      '强调复杂跨团队项目推进力、标书/报告体系化撰写、多源数据分析与跨学科资源协调能力，涵盖低空经济与流域生态科研实践及学生组织管理。',
    highlights: [
      '莫干山/咸宁/平陆运河项目：需求沟通、标书撰写、驻场推进与报告统筹',
      '武大研会职发部 & 兰大院学生会主席：跨院企联动与大型活动执行',
      '数字化工具：独立以多 Agent 协作落地多款可运行数字原型',
    ],
    pdfUrl: 'resumes/姚嘉妮_综合商业与项目管理实习简历_V1.0.pdf',
    pdfFileName: '姚嘉妮_综合商业与项目管理实习简历_V1.0.pdf',
  },
];

export const PRIVACY_PREVIEW_NOTE =
  '三份不同投递方向的完整 PDF 简历已由本人确认接入在线预览与下载；对外公网分享链接前，若希望仅向陌生访客隐藏个人手机号，可随时替换为脱敏联系版 PDF。';
