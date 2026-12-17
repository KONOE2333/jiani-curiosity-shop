import skyLiveOverviewImg from '../assets/real/sky-balance/live-overview.jpg';
import skyLiveCapacityImg from '../assets/real/sky-balance/live-capacity.jpg';
import skyLiveRiskImg from '../assets/real/sky-balance/live-risk.jpg';
import skyLiveComprehensiveImg from '../assets/real/sky-balance/live-comprehensive.jpg';
import skyVoxelImg from '../assets/real/sky-balance/voxel-diagram.jpg';
import skyProfileImg from '../assets/real/sky-balance/profile-chart.jpg';

import tmwConceptImg from '../assets/generated/travel-my-way-concept.jpg';
import tmwMapMarkImg from '../assets/real/travel-my-way/travel-map-mark.png';
import tmwWebTripsImg from '../assets/real/travel-my-way/web-trips.jpg';
import tmwWebPlacesImg from '../assets/real/travel-my-way/web-places.jpg';
import tmwWebPlanImg from '../assets/real/travel-my-way/web-plan.jpg';
import tmwNezuSvg from '../assets/real/travel-my-way/nezu-museum.svg';
import tmwFuglenSvg from '../assets/real/travel-my-way/fuglen.svg';

import xlLiveHomeImg from '../assets/real/xianglin-station/live-home.jpg';
import xlLiveTimelineImg from '../assets/real/xianglin-station/live-timeline.jpg';
import xlLiveStagesImg from '../assets/real/xianglin-station/live-stages.jpg';
import xlLiveWallImg from '../assets/real/xianglin-station/live-wall.jpg';
import xlReviewImg from '../assets/real/xianglin-station/03-review.jpg';
import xlCabinDayImg from '../assets/real/xianglin-station/04-cabin-day.jpg';

import ljPdfCoverImg from '../assets/real/luojia-walk/pdf-p1-cover.jpg';
import ljPdfPaperImg from '../assets/real/luojia-walk/pdf-p2-paper-campus.jpg';
import ljPdfTerrainImg from '../assets/real/luojia-walk/pdf-p3-terrain-studies.jpg';
import ljPdfPostcardImg from '../assets/real/luojia-walk/pdf-p4-postcard.jpg';
import ljVisitorImg from '../assets/real/luojia-walk/04-visitor.jpg';
import ljGeoImg from '../assets/real/luojia-walk/05-geography.jpg';

import pinkAuraConceptImg from '../assets/generated/pink-aura-concept.jpg';

export type FilterCategory =
  | 'ALL'
  | 'DIGITAL PRODUCTS'
  | 'AI EXPERIENCES'
  | 'CREATIVE DESIGN'
  | 'BRAND & CAMPAIGN';

export type ProjectStatus =
  | 'LIVE'
  | 'PROTOTYPE'
  | 'IN DEVELOPMENT'
  | 'COMPETITION PROJECT'
  | 'CAMPAIGN CONCEPT';

export interface GalleryMedia {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  provenance: 'real' | 'concept' | 'specimen';
  provenanceLabel: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface BenchmarkRow {
  method: string;
  score: string;
  percent: number;
  note: string;
}

export interface ProjectActionLink {
  label: string;
  href: string;
  external?: boolean;
  downloadName?: string;
  hint?: string;
  variant?: 'primary' | 'dark';
}

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  subtitleEn: string;
  year: string;
  status: ProjectStatus;
  statusDetail: string;
  categories: Exclude<FilterCategory, 'ALL'>[];
  primaryCategoryLabel: string;
  oneLiner: string;
  role: string;
  coreFeatures: string[];
  posterTheme: {
    mode: 'atlas' | 'travel' | 'dreamcore' | 'botanical' | 'y2k' | 'dictionary';
    bg: string;
    ink: string;
    accent: string;
    tagBg: string;
    tagInk: string;
  };
  provenanceSummary: {
    badge: string;
    shortCaption: string;
    isReal: boolean;
    note: string;
  };
  coverImage?: string;
  hoverImage?: string;
  actions?: ProjectActionLink[];
  featuredDetailDepth: 'flagship' | 'standard';
  metrics: ProjectMetric[];
  benchmarks?: {
    title: string;
    subtitle: string;
    rows: BenchmarkRow[];
  };
  pendingMediaSlots?: string[];
  sections: {
    theIdea: { title: string; paragraphs: string[] };
    theProduct: { title: string; paragraphs: string[]; modules?: string[] };
    myRole: { title: string; bullets: string[] };
    behindTheScenes: { title: string; paragraphs: string[] };
    theResult: { title: string; bullets: string[]; honestyDisclaimer: string };
  };
  gallery: GalleryMedia[];
}

export const FILTER_CATEGORIES: FilterCategory[] = [
  'ALL',
  'DIGITAL PRODUCTS',
  'AI EXPERIENCES',
  'CREATIVE DESIGN',
  'BRAND & CAMPAIGN',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'sky-balance',
    code: 'NO. 001',
    title: '空域智衡',
    subtitleEn: 'SKY BALANCE · 3D LOW-ALTITUDE RISK & CAPACITY SYSTEM',
    year: '2026',
    status: 'COMPETITION PROJECT',
    statusDetail: '第十二届中国研究生智慧城市技术与创意设计大赛全国总决赛晋级（决赛待举行）',
    categories: ['DIGITAL PRODUCTS'],
    primaryCategoryLabel: '城市低空三维协同决策系统',
    oneLiner: '让城市低空空间可计算、飞行风险可量化、航路方案可比较的三维协同决策系统。',
    role: '独立主导需求梳理、系统架构、交互设计与 AI 辅助工程实现',
    coreFeatures: [
      '空域总览与三维城市体素切片（25m × 25m × 25m）',
      '8 个高度层（0–200m）动态容量分布评估',
      '基于风速气象与人口暴露的坠落模拟风险计算',
      '容量约束下的同层/跨层航路绕行优化与剖面联动',
      'CRITIC 法多维评估与调度比选面板',
    ],
    posterTheme: {
      mode: 'atlas',
      bg: '#142622',
      ink: '#F5F1E7',
      accent: '#BDDB68',
      tagBg: '#BDDB68',
      tagInk: '#142622',
    },
    provenanceSummary: {
      badge: 'LIVE SYSTEM UI + V6 DECK',
      shortCaption: '本地实机系统截屏',
      isReal: true,
      note: '展示画面采自本地实际启动运行的《空域智衡》前后端系统实屏截图（含卫星影像底图、体素热力渲染与 CRITIC 多维评估雷达），辅以第六版完整稿答辩原理图解；不含未授权合作方材料或敏感数据。',
    },
    coverImage: skyLiveComprehensiveImg,
    hoverImage: skyLiveOverviewImg,
    actions: [
      {
        label: '下载决赛答辩完整 PPT (V6 · 42MB) ⬇',
        href: 'downloads/空域智衡_全国总决赛答辩_V6.pptx',
        downloadName: '空域智衡_全国总决赛答辩_V6.pptx',
        hint: '第六版全国总决赛答辩完整 PPT 原件（.pptx）',
        variant: 'dark',
      },
    ],
    featuredDetailDepth: 'flagship',
    metrics: [
      { label: '三维网格规模', value: '268,754', note: '248,624 可航空域体素 + 20,130 障碍阻断（L1–L8 高度层）' },
      { label: '区域坠落模拟', value: '122,800 次', note: '1,228 个评估格各仿真 100 次（CRITIC 含 26 项指标 / 4 维度）' },
      { label: '仿真风险降幅', value: '-84.5%', note: '东湖南岸特定仿真对比案例（非真实事故率）' },
      { label: '业务模块闭环', value: '5 大模块', note: '总览 / 容量 / 风险 / 航路 / 多维评估' },
    ],
    sections: {
      theIdea: {
        title: '城市低空航路为什么不能只看直线距离？',
        paragraphs: [
          '低空物流与城市巡检加速增长，同一片湖岸上空同时面临建筑遮挡、地面人群暴露与配送时效约束。科研领域虽有物理容量公式、落点动力学模型与风险累计函数，但分散在离线脚本里的公式与表格无法被运营调度员在起飞前直接操作与比较。',
          '《空域智衡》的起点就是把复杂地理计算与三维城市数据翻译为调度员看得懂、能点选、能逐段复核的三维决策工作台。',
        ],
      },
      theProduct: {
        title: '从地面体素底座到五模块三维协同工作台',
        paragraphs: [
          '系统以离地 0–200 米空间划分为 25m × 25m × 25m 的立体体素网格（单格 15,625 m³），向上关联 FABDEM 高程、8,896 栋建筑轮廓、253,354 条 10 米人口网格与气象快照，通过 Cesium 三维地图联动剖面图与指标看板完成闭环。',
        ],
        modules: [
          '01 空域总览：城市三维底座、研究区边界与立体航路走廊全局查看。',
          '02 容量评估：支持 L1–L8 单选或矩阵切换，展示零容量/正容量占比（L1 40.3% → L5 83.6%）与用地/人口系数影响。',
          '03 风险计算：框选区域（如 1,228 体素）并设置机型参数（如 Penguin C），筛选前 25% 高风险热点（308 格）并定位主要影响因素（如人口暴露 83.4%）。',
          '04 路径规划：起终点选定 → 初始航路加载 → 扩展两圈搜索走廊进行同层/跨层绕行优化，并在沿程风险与高度剖面联动定位航点。',
          '05 多维评估：接入 CRITIC 法客观赋权，对比不同时限假设（如 5 分钟 vs 6 分钟）下各备选方案的综合取舍。',
        ],
      },
      myRole: {
        title: '把科研算法语言产品化的核心职责',
        bullets: [
          '业务流程定义：梳理“空域可用性判断 → 局部热点排查 → 航路约束寻优 → 多方案比选”的完整调度员操作流。',
          '三维交互与信息降噪：设计顶部五模块胶囊导航、左侧可收起参数抽屉与底部图例，避免大面积表单遮挡 Cesium 3D 视窗。',
          '数据边界表达：明确区分单次仿真的参数假设（如 M300 类容量参数与 Penguin C 风险参数对照）与实际飞行运维边界。',
          '工程协调与验收：推进 Node.js 任务接收、Python/NumPy 批量计算与前端联调验收，完成全国总决赛参赛答辩材料整理。',
        ],
      },
      behindTheScenes: {
        title: '设计取舍：诚实呈现代价，而非隐瞒绕行成本',
        paragraphs: [
          '在武汉东湖南岸的示范对比中，绕行优化虽然将累计运行风险估算值从 9.81 × 10⁻¹⁰ 降至 1.52 × 10⁻¹⁰（下降 84.5%），但同时也使航程从 2,775.6m 增加到 3,592.8m（+29.4%）、飞行时间从 3 分 27 秒延长至 5 分 48 秒。',
          '因此系统故意不在界面上自动替调度员“一锤定音”，而是把 5 分钟时限超时 48 秒与 6 分钟时限可按时完成并列呈现，把权衡决策权留给真实业务场景中的调度员。',
        ],
      },
      theResult: {
        title: '参赛进展与可核验示范结果',
        bullets: [
          '已完整落地 5 个核心业务模块，本地系统实时载入 268,754 个网格体素（其中 248,624 个为可航空域体素，20,130 个为障碍阻断），支持 CRITIC 法 26 项指标 / 4 个维度综合安全评分与雷达图分析。',
          '风险计算示范完成 122,800 次坠落仿真；东湖南岸航路走廊搜索覆盖 1,183 格（118,300 次有效模拟、8,038 条候选航段）。',
          '作品已晋级第十二届中国研究生智慧城市技术与创意设计大赛全国总决赛（定向赛道：低空经济与空天科技，决赛待举行）。',
        ],
        honestyDisclaimer:
          '事实边界：84.5% 降幅来源于特定模型参数下的仿真对比算例，不代表真实民航或商用无人机飞行事故率下降；页面仅展示已确认可公开的系统实机画面与参赛答辩图解，未公开合作项目内部源码或受限数据。',
      },
    },
    gallery: [
      {
        id: 'sb-live-comprehensive',
        src: skyLiveComprehensiveImg,
        alt: '空域智衡多维评估实机界面',
        caption: '图 01｜多维评估实机界面：卫星影像底图、CRITIC 26 项指标 / 4 维度权重计算、综合安全评分 65 与四维风险雷达',
        provenance: 'real',
        provenanceLabel: '实机系统截图',
      },
      {
        id: 'sb-live-overview',
        src: skyLiveOverviewImg,
        alt: '空域智衡总览模块',
        caption: '图 02｜空域总览模块实机截图：268,754 总网格（248,624 空域 / 20,130 障碍）与 L1–L8 高度层分级切换',
        provenance: 'real',
        provenanceLabel: '实机系统截图',
      },
      {
        id: 'sb-live-capacity',
        src: skyLiveCapacityImg,
        alt: '空域智衡容量评估模块',
        caption: '图 03｜容量评估模块实机截图：L1–L8 分层静态/动态容量计算与空间可用性着色',
        provenance: 'real',
        provenanceLabel: '实机系统截图',
      },
      {
        id: 'sb-live-risk',
        src: skyLiveRiskImg,
        alt: '空域智衡风险计算热点分析',
        caption: '图 04｜风险计算模块实机截图：坠落动能/人口暴露评估热点渲染与高风险因子分解',
        provenance: 'real',
        provenanceLabel: '实机系统截图',
      },
      {
        id: 'sb-voxel',
        src: skyVoxelImg,
        alt: '空域智衡三维体素分层示意图',
        caption: '图 05｜第六版答辩原理图：地形、人口热力、城市建筑与 8 层分层空域体素耦合框架',
        provenance: 'real',
        provenanceLabel: '公开参赛图解',
      },
      {
        id: 'sb-profile',
        src: skyProfileImg,
        alt: '航路优化剖面对比与风险降幅分析',
        caption: '图 06｜路径规划剖面分析：初始航路 vs 优化航路沿程风险及高度剖面联动',
        provenance: 'real',
        provenanceLabel: '公开参赛图解',
      },
    ],
  },
  {
    slug: 'travel-my-way',
    code: 'NO. 002',
    title: 'Travel My Way',
    subtitleEn: 'LOCAL-FIRST TRAVEL INSPIRATION & MULTI-DAY PLANNER',
    year: '2026',
    status: 'PROTOTYPE',
    statusDetail: 'Phase C1.5 MVP 核心闭环已通过 Redmi 真机验收，尚未正式上架',
    categories: ['DIGITAL PRODUCTS', 'AI EXPERIENCES'],
    primaryCategoryLabel: '旅行灵感手帐与多日规划 App',
    oneLiner: '把小红书里刷到的零散旅行灵感，温和而确定地整理成可执行的每日行程。',
    role: '独立产品定义、信息架构、AI 模型评测、多 Agent 护栏制定与真机验收负责人',
    coreFeatures: [
      '「收集与规划解耦」三段式工作区（灵感 / 地点 / 行程）',
      '复制链接 / 纯文本 + 外部多模态 AI 提示词交接粘贴板解析',
      '同城 POI 强校验与分店歧义消解（高德 / Google Places / Nominatim）',
      '四层信息隔离 Place Card（事实 / 博主经验 / 系统建议 / 个人决策）',
      '4000m 空间聚类生成「建议片区」与 Human-in-the-Loop 冲突告警',
    ],
    posterTheme: {
      mode: 'travel',
      bg: '#EBD78C',
      ink: '#1D1E1C',
      accent: '#5E8C68',
      tagBg: '#344B32',
      tagInk: '#F5F1E7',
    },
    provenanceSummary: {
      badge: 'WEB UI + REAL ICON',
      shortCaption: 'Web 原型实屏截图 + 概念手帐',
      isReal: true,
      note: '展示早期 Web 交互原型（TRAVEL PLANNER · Trips / Places / Plan）实屏截图与 Phase C1 手绘地图图标，搭配概念手帐主视觉；Phase C1.5 Redmi Android 16 真机 UI 截屏待从手机导出补入。',
    },
    coverImage: tmwConceptImg,
    hoverImage: tmwWebPlacesImg,
    featuredDetailDepth: 'flagship',
    metrics: [
      { label: '移动端路由', value: '20 页', note: 'React Native + Expo + 9 次 SQLite 迁移' },
      { label: '共享领域包', value: '7 个模块', note: '3,213 LOC TypeScript 核心领域逻辑' },
      { label: '自动化回归', value: '10 组全过', note: '含分店消歧 14/14、粘贴解析 24/24' },
      { label: '真机端到端', value: 'PASS', note: 'Redmi 24117RK2CC Android 16 实机验收' },
    ],
    benchmarks: {
      title: '抽取方案基准评测实测（上野 342 字真实游记 · 5 目标地点）',
      subtitle: '源自 tools/extraction-benchmark/REPORT_UENO_342.md（2026-09-22）——用量化对比否定“盲目上端侧大模型”的依据',
      rows: [
        { method: 'GLiNER (multi-v2.1)', score: '4 / 5 召回', percent: 80, note: '真实游记表现最强，但 390 字北京商业体样本 0/7 且模型重' },
        { method: 'PaddleNLP UIE (base)', score: '3 / 5 召回', percent: 60, note: '北京样本 4/7，单篇耗时 ~3.2s、模型 ~898 MiB' },
        { method: 'Rule v3 确定性规则', score: '0 / 5 (7 基准语料 25/25)', percent: 25, note: '结构化文本 11ms 零误报，散文游记需外部 AI 交接补足' },
        { method: 'HanLP MSRA NER', score: '0 / 5 召回', percent: 10, note: '长尾探店与日英混合店名召回不足，未选用' },
      ],
    },
    pendingMediaSlots: [
      '「灵感」Tab：链接/文本录入与折叠态「用外部 AI 提取地点」交接面板（待从 Redmi 真机补充截屏）',
      '「笔记详情」页：同城分店歧义消解弹窗（待补充真机截屏）',
      '「地点详情」Place Card：点阵手帐底纹、我的备注与四层信息隔离卡片（待补充真机截屏）',
      '「行程」Tab：高德地图 2.0 实景底图、鼠尾草绿标点与「建议片区」聚类卡片（待补充真机截屏）',
    ],
    sections: {
      theIdea: {
        title: '为什么在小红书“收藏了 100 篇攻略”，出发前还是得从头看？',
        paragraphs: [
          '刷小红书的「种草时刻」和做 Excel/地图排期的「规划时刻」处于完全不同的心流里。如果在收藏那一秒就逼用户填第几天、几点去，体验会立刻变成填表；但如果只靠地图收藏夹，又会丢掉“为什么想去这家咖啡馆”和“博主踩了什么坑”。',
          '我因此确立了产品第一性原则：Collect freely, plan thoughtfully（收集与规划解耦），并用 Notes ↔ Places 多对多结构把多篇攻略里的同一个地点合并成一张持续生长的卡片。',
        ],
      },
      theProduct: {
        title: '四层信息隔离 × 外部 AI 交接 × 手帐风轻交互',
        paragraphs: [
          '系统把每一条信息严格切分为「世界客观事实」「博主经验来源」「系统空间/约束建议」「用户个人决策」，保证任何自动抓取或聚合推荐绝不会覆盖用户写下的备注与已锁定的行程。',
        ],
        modules: [
          '灵感收集与外部 AI 交接：在真机发现小红书不开放系统分享且外链常触发登录拦截后，果断把爬虫降级，主推复制文本 + 一键复制提示词调用外部多模态 AI 提取地点，再粘贴回 App 做结构化与无效回复拦截。',
          '同城强校验与分店消解：对高德 POI v5 + Inputtips 实施 ≥1300ms 串行防限流，自动踢除跨城误匹配（如北京行程排除河北涿州门店），同城多门店按同笔记其他地点的邻近度排序交由用户点选。',
          '手帐美学与 4000m 空间聚类：Phase C1 改版采用墨黑 #1D1E1C + 淡鼠尾草绿 #EAF2EC 点阵纸视觉，结合 Haversine 完整链聚类生成「建议片区」与冲突告警，把决策权留在人手里。',
        ],
      },
      myRole: {
        title: '从产品备忘 v0.1 到多 Agent 真机闭环',
        bullets: [
          '撰写核心基线文档《总体思路.docx》与 11 份架构契约，防止 AI 编码助手把产品擅自改写成“黑盒自动生成整天行程”的工具。',
          '亲自设计并执行 3 轮跨模型抽取基准测试与高德/Nominatim 地图源覆盖率审计（大阪小店 Nominatim 仅 1/5，国内高德 5/5）。',
          '手握 Redmi 真机反复连接 Metro 联调，定位并推动修复 WebView 地图加载竞态、高德默认蓝框、跨城同名店误入库及行程安全删除事务（覆盖 16 张 SQLite 关联表）。',
        ],
      },
      behindTheScenes: {
        title: '反脆弱取舍：放弃重型端侧模型与脆弱全自动爬虫',
        paragraphs: [
          '许多同类 AI 旅行概念作品热衷于在 App 内直接套壳大模型一键生成行程，但在真实游记评测中，898 MiB 的本地模型在混合商业体文本上也仅能召回 4/7 且耗时超过 3 秒；同时社媒反爬拦截会让依赖单点抓取的流程随时崩盘。',
          '把重推理交给用户手边已有的强多模态 AI（通过可校验的剪贴板交接协议），把地图校验、并发限流、空间聚类与冲突检测做成 100% 确定性的本地工程逻辑，反而让产品在真实手机上真正稳定跑通。',
        ],
      },
      theResult: {
        title: '阶段完成度与实测验证记录',
        bullets: [
          '截至 2026-12-15 完成 Phase C1.5：20 个移动端路由页、11 个核心 UI 组件、9 个 SQLite 迁移、7 个共享包（3,213 行代码）。',
          '10 组自动化回归测试全部通过，Redmi 24117RK2CC（Android 16）完成真机全量端到端验收 PASS。',
          'Phase C2（离线字体包与独立 Release APK 打包）及 iOS Share Extension 真机联调已规划待续。',
        ],
        honestyDisclaimer:
          '事实边界：本作品为已通过 Android 真机核心闭环验收的个人产品原型，尚未上架应用商店，无虚构线上日活或商业用户量；画册前 3 张为 RedBook-YJN 早期 Web 原型真实运行截图，Phase C1.5 Redmi 真机端页面截屏待后续从设备导出补入。',
      },
    },
    gallery: [
      {
        id: 'tmw-web-places',
        src: tmwWebPlacesImg,
        alt: 'Travel My Way 早期 Web 原型 Places 卡片界面',
        caption: '图 01｜早期 Web 原型实屏：Places I want to go（根津美术馆 Closed Monday 提示、Fuglen Tokyo、AOYAMA 地点流）',
        provenance: 'real',
        provenanceLabel: '原型实机截图',
      },
      {
        id: 'tmw-web-trips',
        src: tmwWebTripsImg,
        alt: 'Travel My Way 早期 Web 原型 Trips 总览界面',
        caption: '图 02｜早期 Web 原型实屏：Trips 多行程卡片总览（Tokyo 2027 / Kyoto Autumn / Seoul Weekend）',
        provenance: 'real',
        provenanceLabel: '原型实机截图',
      },
      {
        id: 'tmw-web-plan',
        src: tmwWebPlanImg,
        alt: 'Travel My Way 早期 Web 原型 Plan 空间片区建议界面',
        caption: '图 03｜早期 Web 原型实屏：Plan 页 Suggested Areas 地理聚类建议（Aoyama/Omotesando · Ginza · Tsukiji）',
        provenance: 'real',
        provenanceLabel: '原型实机截图',
      },
      {
        id: 'tmw-concept',
        src: tmwConceptImg,
        alt: 'Travel My Way 日本旅行杂志风概念主视觉',
        caption: '图 04｜概念视觉：日系手帐纸本与城市折叠地图桌面隐喻（概念生成图）',
        provenance: 'concept',
        provenanceLabel: '概念主视觉',
      },
      {
        id: 'tmw-mark',
        src: tmwMapMarkImg,
        alt: 'Travel My Way 真实应用手绘地图图标',
        caption: '图 05｜真实应用资产：Phase C1 接入移动端的鼠尾草绿手绘折叠地图标记（travel-map-mark.png）',
        provenance: 'real',
        provenanceLabel: '真实应用图标',
      },
      {
        id: 'tmw-nezu',
        src: tmwNezuSvg,
        alt: 'Travel My Way Web 原型插画 Nezu Museum',
        caption: '图 06｜真实仓库插画：Tokyo 2027 原型地点卡片矢量插图（nezu-museum.svg）',
        provenance: 'real',
        provenanceLabel: '原型真实矢量图',
      },
      {
        id: 'tmw-fuglen',
        src: tmwFuglenSvg,
        alt: 'Travel My Way Web 原型插画 Fuglen',
        caption: '图 07｜真实仓库插画：Tokyo 2027 原型咖啡馆地点卡片（fuglen.svg）',
        provenance: 'real',
        provenanceLabel: '原型真实矢量图',
      },
    ],
  },
  {
    slug: 'xianglin-station',
    code: 'NO. 003',
    title: '翔霖小站 · 时间与星光',
    subtitleEn: 'FAN MEMORY ARCHIVE & UGC COMMUNITY WEBSITE',
    year: '2026',
    status: 'LIVE',
    statusDetail: '已正式部署上线 GitHub Pages（konoe2333.github.io/XiangLin6799/）；累计记录 11 年时间节点与 200+ 条同好互动留言',
    categories: ['DIGITAL PRODUCTS', 'CREATIVE DESIGN'],
    primaryCategoryLabel: '垂直兴趣社区与记忆档案',
    oneLiner: '星光粒子入口、11 年记忆时间轴与双 Tab 粉丝留言墙，做一间温和克制的「私人纪念册」小站。',
    role: '产品策划、视觉重塑、内容合规编辑与安全审计重构主导者',
    coreFeatures: [
      'Dreamcore 星光粒子门面与相遇 11 年 / 2,741 天实时计时',
      '2015–2026 年分年记忆时间轴、图库与舞台高光归档',
      '入站同好问答验证 + Messages / Ideas 双 Tab 留言运营分流',
      '去中心化隐藏式站长 RBAC 审核流（Supabase Auth JWT）',
      'Three.js 3D 温暖木屋空间分支探索原型（7 处生活锚点）',
    ],
    posterTheme: {
      mode: 'dreamcore',
      bg: '#0E1422',
      ink: '#EAF3FF',
      accent: '#7FD8FF',
      tagBg: '#DE9ABF',
      tagInk: '#12192A',
    },
    provenanceSummary: {
      badge: 'LIVE GITHUB PAGES + 3D LAB',
      shortCaption: '线上实机界面截屏',
      isReal: true,
      note: '展示画面采自实时上线的翔霖小站（konoe2333.github.io/XiangLin6799/）首页、时间轴、舞台与双 Tab 留言墙实机截图，并保留 3D 木屋分支原型；不公开后台凭据及敏感数据。',
    },
    coverImage: xlLiveHomeImg,
    hoverImage: xlLiveStagesImg,
    actions: [
      {
        label: '打开线上站点 (GitHub Pages) ↗',
        href: 'https://konoe2333.github.io/XiangLin6799/',
        external: true,
        hint: '直接访问翔霖小站公网线上版本（含同好问答门禁与实时留言墙）',
        variant: 'dark',
      },
    ],
    featuredDetailDepth: 'standard',
    metrics: [
      { label: '线上累计时光', value: '11年 / 2,741天', note: '首页粒子字「时间会记得 瞬间即是永恒」实时计时' },
      { label: '记忆档案维度', value: '2015–2026', note: '首页 / 时间轴 / 图库 / 舞台 / 生日 / 双 Tab 留言墙' },
      { label: '版本与校验', value: '89 次提交', note: 'V1 → V2 重构，双端 Playwright 16/16 自动化验收' },
      { label: '空间实验分支', value: '3 套原型', note: '3D 温暖木屋 / 3D 卧室 / 2.2 万手势粒子' },
    ],
    sections: {
      theIdea: {
        title: '把分散在各平台、容易裂图的共同记忆装进一间“私人纪念册”',
        paragraphs: [
          '同好记忆长期散落于长帖与第三方图床，不仅链接易失效，常规后台模板又会让社区显得像冰冷的运营看板。我希望做一个有温度、仪式感克制、又能经受真实匿名投稿冲击的小站。',
        ],
      },
      theProduct: {
        title: '仪式感浏览 × 双 Tab 分流 × 3D 空间化重塑',
        paragraphs: [
          '在 V2 改版中，将原本放在首页首屏的 Visits/Messages 数据条迁出至页脚，新增随机入站问答门禁、跨页面持续黑胶播放器、Messages/Ideas 双 Tab 留言墙、匿名软木板以及隐藏触发的站长审核后台。',
          '同时额外孵化了 `comfort-space` 3D 温暖木屋实验分支，把时间线、图库、舞台、音乐与留言板分别映射进三维房间里的黑板、沙发照片墙、日历与唱片机。',
        ],
      },
      myRole: {
        title: '审美纠偏、内容合规治理与安全门禁重构',
        bullets: [
          '内容合规把关：针对早期涉及未成年阶段的物料制定事实核对原则，重写主观/擦边表述，仅保留公开事实与官方舞台记录。',
          '审计驱动工程停刹：亲自主导审计发现“早期前端明文口令”“E2E 截图只截到弹窗的假阳性”“双写漂移”问题后，立即暂停新功能扩张，推进单源模板编译与 Supabase Auth RBAC 鉴权升级。',
          '性能优化：将 120+ MB 原图直出改造为 44 张 WebP 缩略图与首屏按需加载。',
        ],
      },
      behindTheScenes: {
        title: '审美与工程克制：为什么要把统计指标藏进页脚？',
        paragraphs: [
          '社区最怕一打开就像在看“用户增长 KPI”。通过《AGENT_BRIEF》明确“私人纪念册”基调、把后台入口隐藏至页脚连续点击触发、将功能建议与情感留言分流，让普通同好感受到纯粹的温柔陪伴，同时保证管理员能够高效治理内容。',
        ],
      },
      theResult: {
        title: '实测数据与诚实边界',
        bullets: [
          '主站 8 页双端（1280 / 390）Playwright 自动化验证 16/16 通过、390px 移动端 0 横向溢出；3D 木屋 7 个空间锚点与昼夜切换 WebGL 零报错通过。',
          '个人阶段运行记录曾累计收到 200 余条用户留言（正式对外口径待与云端 Supabase 后台记录再次对齐）。',
        ],
        honestyDisclaimer:
          '事实边界：本项目为非商业粉丝共创个人项目，3D 温暖木屋属于空间化探索原型；页面内不展示任何真实用户留言隐私、管理员邮箱或旧仓库访问凭据。',
      },
    },
    gallery: [
      {
        id: 'xl-live-home',
        src: xlLiveHomeImg,
        alt: '翔霖小站线上首页星光粒子画面',
        caption: '图 01｜线上首页实拍：Dreamcore 星光粒子字「时间会记得 瞬间即是永恒」与相遇 11 年 / 重逢 2,741 天计时',
        provenance: 'real',
        provenanceLabel: '线上实机截图',
      },
      {
        id: 'xl-live-timeline',
        src: xlLiveTimelineImg,
        alt: '翔霖小站 2015-2026 记忆时间轴',
        caption: '图 02｜记忆时间轴页实拍：支持 2015–2026 年份快速筛选与分段时光梳理',
        provenance: 'real',
        provenanceLabel: '线上实机截图',
      },
      {
        id: 'xl-live-stages',
        src: xlLiveStagesImg,
        alt: '翔霖小站舞台高光页',
        caption: '图 03｜舞台高光页实拍：视频舞台索引与跨页面持续音频播放器交互',
        provenance: 'real',
        provenanceLabel: '线上实机截图',
      },
      {
        id: 'xl-live-wall',
        src: xlLiveWallImg,
        alt: '翔霖小站双 Tab 粉丝留言墙',
        caption: '图 04｜粉丝留言墙页实拍：Messages 与 Ideas 双 Tab 运营分流与便签视觉呈现',
        provenance: 'real',
        provenanceLabel: '线上实机截图',
      },
      {
        id: 'xl-cabin-day',
        src: xlCabinDayImg,
        alt: '3D 温暖木屋实验分支日间版',
        caption: '图 05｜comfort-space 3D 温暖木屋实验分支：把时间线、图库、音乐与留言板放进三维木屋锚点',
        provenance: 'real',
        provenanceLabel: '3D 实验原型',
      },
      {
        id: 'xl-review',
        src: xlReviewImg,
        alt: '隐藏式站长 RBAC 审核页',
        caption: '图 06｜Review 站长审核页：升级为 Supabase Auth 邮箱 JWT + RBAC 鉴权入口',
        provenance: 'real',
        provenanceLabel: '后台审核架构',
      },
    ],
  },
  {
    slug: 'luojia-walk',
    code: 'NO. 004',
    title: '珞珈漫游指南',
    subtitleEn: 'LUOJIA WALK · GEOGRAPHIC CAMPUS NARRATIVE',
    year: '2026',
    status: 'COMPETITION PROJECT',
    statusDetail: 'Buddy 比赛「我的校园」主题最新定稿（附 4 页纸雕地理作品介绍与离线单文件HTML，支持 2160×1500 PNG 明信片导出）',
    categories: ['DIGITAL PRODUCTS', 'CREATIVE DESIGN'],
    primaryCategoryLabel: '地理双视角校园交互漫游网页',
    oneLiner: '“一座山，如何长成一所大学？”——从纸雕等高线到四项山地实验室，把樱顶与东湖写进可带走的明信片。',
    role: '创意选题定义、实景摄影、双视角空间叙事与多轮减法重构负责人',
    coreFeatures: [
      'Paper Campus：7 层纸雕等高线山体旋转探索武大七景，樱花大道「树冠疏朗 vs 树冠合拢」切换',
      'Terrain Studies 四项山地实验室（01 剖开山体 / 02 选址建馆 / 03 造樱顶 / 04 借山入景）',
      '春樱到冬夜四季与昼夜时钟切换 + 首页 60 秒可暂停巡游',
      '「零幻觉」模型约束披露（坡度、楼层与视线为概念推演，非实测高程）',
      '游记打印为 PDF，Canvas 合成导出 2160 × 1500 像素纪念明信片 PNG',
    ],
    posterTheme: {
      mode: 'botanical',
      bg: '#F4EFE3',
      ink: '#174E42',
      accent: '#E7B7C5',
      tagBg: '#174E42',
      tagInk: '#F5F1E7',
    },
    provenanceSummary: {
      badge: 'LATEST EDITION · DEC 2026',
      shortCaption: '新版作品介绍与实机页面',
      isReal: true,
      note: '主视觉与画册采自创作者最新定稿《珞珈漫游指南·作品介绍.pdf》（4 页完整版）及真实验收截图，包含「Paper Campus」「Terrain Studies 四项实验」与「2160×1500 PNG 明信片导出」。',
    },
    coverImage: ljPdfCoverImg,
    hoverImage: ljPdfPaperImg,
    actions: [
      {
        label: '在线体验可交互网页 (HTML Demo) ↗',
        href: 'demos/luojia-walk.html',
        external: true,
        hint: '直接在新标签页体验完整可交互山体、Terrain Studies 四项实验室与明信片生成',
        variant: 'dark',
      },
      {
        label: '下载单文件离线网页 (.html) ⬇',
        href: 'demos/luojia-walk.html',
        downloadName: '珞珈漫游指南.html',
      },
    ],
    featuredDetailDepth: 'standard',
    metrics: [
      { label: '核心体验板块', value: '山体 + 四实验', note: 'Paper Campus 七景山体 + Terrain Studies 四项地理实验' },
      { label: '单文件轻量化', value: 'SVG + Canvas', note: '纯 SVG 投影剖面 + Canvas 导出 2160×1500 明信片' },
      { label: '时间维度', value: '四季 + 60s 巡游', note: '春樱到冬夜时钟拨动与可暂停漫游引导' },
      { label: '双重视角卡片', value: '游客 × 地理', note: '7 处武大地标「看风景」与「读地形」双轨切换' },
    ],
    sections: {
      theIdea: {
        title: '用自然地理学的空间眼光，读懂为什么行政楼和老斋舍像是“从山里长出来的”',
        paragraphs: [
          '大多数校园攻略只是一串拍照点清单。站在老图书馆前，脚下是平坦的樱顶；沿台阶走到坡下回头，才发现那片广场正是老斋舍的屋顶。《珞珈漫游指南》希望用人人能亲手拖动的山体与剖面，让校园建筑与地形咬合的秘密一眼被看懂。',
        ],
      },
      theProduct: {
        title: 'Paper Campus × Terrain Studies × A Postcard Home',
        paragraphs: [
          '最新版本围绕三大篇章展开：先通过可旋转的 7 层纸雕等高线山体认识武大七景与「樱花大道树冠疏朗 vs 合拢」；再进入四项交互山地实验室（01 剖开山体 / 02 选址建馆 / 03 造樱顶 / 04 借山入景）亲手验证坡面与视线；最后在「珞珈邮局」记录感想、印盖行迹印章并导出 2160×1500 PNG 明信片。',
        ],
      },
      myRole: {
        title: '专业洞察转译、多轮减法重构与“零幻觉”科学克制',
        bullets: [
          '体验重构：舍弃尖锐硬朗的早期低多边形三角面方案，统一收束为温润的 7 层纸雕等高线语言与交互山地实验室。',
          '“零幻觉”内容边界：删除未获实测验证的伪测量数据，在作品页显著注明“四项实验用于解释空间关系，坡度、楼层变化与视线均为概念推演，未采用实测高程”。',
          '轻量化工程交付：用原生 SVG 绘制山体与地标，JavaScript 计算旋转投影与剖面交点，单 HTML 文件即可离线打开并支持 PDF 打印 / Canvas 明信片导出。',
        ],
      },
      behindTheScenes: {
        title: '为什么在最新的 4 页介绍册里新增 Terrain Studies 四项地理实验？',
        paragraphs: [
          '光看“风景好看”不足以传达自然地理视角。增加「01 剖开山体」「02 选址建馆」「03 造樱顶」「04 借山入景」后，访问者只需拖动剖切线或移动万林艺术博物馆视角，就能直观体会建筑群如何利用山势高差与远山轮框形成空间错位美感。',
        ],
      },
      theResult: {
        title: '最新成果与明确边界',
        bullets: [
          '完成新版全套交互网页与 4 页平面作品介绍册定稿，整合 60 秒自动巡游、四季昼夜时钟及 2160×1500 像素高清明信片导出。',
          '延续多轮自动化验收（1440 / 768 / 390 视口 0 请求 0 Console 报错）与人工美学审校。',
        ],
        honestyDisclaimer:
          '披露与模型边界：四项地理实验中的坡度、楼层与视线变化均为空间概念推演，未采用实测地形高程；当前材料仅记录该项目为 Buddy 比赛「我的校园」主题参赛作品，无公开获奖等级。',
      },
    },
    gallery: [
      {
        id: 'lj-pdf-cover',
        src: ljPdfCoverImg,
        alt: '珞珈漫游指南作品介绍封面',
        caption: '图 01｜作品介绍 P1：樱花与行政楼原创摄影 + 等高线拱门视觉定稿',
        provenance: 'real',
        provenanceLabel: '新版作品介绍',
      },
      {
        id: 'lj-pdf-paper',
        src: ljPdfPaperImg,
        alt: 'Paper Campus 七景纸雕山体与樱花大道两种看法',
        caption: '图 02｜作品介绍 P2（Paper Campus）：7 层纸雕等高线武大七景与樱花大道「树冠疏朗 vs 树冠合拢」空间切换',
        provenance: 'real',
        provenanceLabel: '新版作品介绍',
      },
      {
        id: 'lj-pdf-terrain',
        src: ljPdfTerrainImg,
        alt: 'Terrain Studies 四项交互山地实验室',
        caption: '图 03｜作品介绍 P3（Terrain Studies）：01 剖开山体 / 02 选址建馆 / 03 造樱顶 / 04 借山入景及概念推演声明',
        provenance: 'real',
        provenanceLabel: '新版作品介绍',
      },
      {
        id: 'lj-pdf-postcard',
        src: ljPdfPostcardImg,
        alt: '珞珈邮局明信片导出与四季昼夜时钟',
        caption: '图 04｜作品介绍 P4（A Postcard Home）：四季昼夜时钟切换与 2160×1500 PNG 纪念明信片导出实例',
        provenance: 'real',
        provenanceLabel: '新版作品介绍',
      },
      {
        id: 'lj-visitor',
        src: ljVisitorImg,
        alt: '行政楼普通游客视角卡片实机图',
        caption: '图 05｜系统实机页面：地标卡片「普通游客视角」实景照片与感想持久化交互',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
      },
      {
        id: 'lj-geo',
        src: ljGeoImg,
        alt: '行政楼地理观察者视角卡片实机图',
        caption: '图 06｜系统实机页面：地标卡片「地理观察者视角」与“概念关系，非测量”边界提示',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
      },
    ],
  },
  {
    slug: 'pink-aura-cam',
    code: 'NO. 005',
    title: 'Pink Aura Cam',
    subtitleEn: 'GESTURE AR & LIFE 4-CUT PHOTO STUDIO',
    year: '2025–2026',
    status: 'PROTOTYPE',
    statusDetail: '本地核心可玩原型已完成实拍验证（2026-10 重构），隐私实拍未公开',
    categories: ['AI EXPERIENCES', 'CREATIVE DESIGN'],
    primaryCategoryLabel: '多模态 AI / 趣味摄影应用',
    oneLiner: '对着电脑摄像头比出不同手势，隔空涂鸦、触发 AR 粒子并拍出人生四格与 3D 卡通像。',
    role: '产品创意、场景边界设定与独立工程化重构',
    coreFeatures: [
      'MediaPipe Hands 端侧实时手势识别（4 种活跃手势）',
      '「左右 25% 人脸安全区」防遮挡粒子生成逻辑',
      '食指低阈值（0.4）隔空涂鸦（霓虹 / 水彩 / 蜡笔，5000 点内存封顶）',
      '6 种实时滤镜 × 4 款装饰边框 × 4 款人生四格拍立得底纸',
      '按需触发云端 Gemini 2.5 Flash Image 3D 卡通化',
    ],
    posterTheme: {
      mode: 'y2k',
      bg: '#DE9ABF',
      ink: '#222222',
      accent: '#FFFFFF',
      tagBg: '#222222',
      tagInk: '#DE9ABF',
    },
    provenanceSummary: {
      badge: 'CONCEPT STUDIO VISUAL',
      shortCaption: '概念视觉 · 隐私实拍未公开',
      isReal: false,
      note: '原项目实拍生成的 9 张照片与 2 段视频全部包含创作者本人面容与宿舍实景，已依隐私原则隔离，此处使用韩国照相馆风概念视觉展示。',
    },
    coverImage: pinkAuraConceptImg,
    actions: [
      {
        label: '前往 GitHub 开源仓库 ↗',
        href: 'https://github.com/KONOE2333/pink-aura-cam',
        external: true,
        variant: 'dark',
      },
      {
        label: '下载开源源码包 (ZIP · 已脱敏) ⬇',
        href: 'downloads/pink-aura-cam-gesture-studio.zip',
        downloadName: 'pink-aura-cam-gesture-studio.zip',
        hint: '已剥离 .env.local 私密密钥并附 .env.example（解压或 clone 后 npm install && npm run dev 本地运行）',
      },
    ],
    featuredDetailDepth: 'standard',
    metrics: [
      { label: '端云组合能力', value: '6×4×3×4', note: '6 滤镜 × 4 手势 × 3 画笔 × 4 四格主题' },
      { label: '本地实拍产物', value: '11 份文件', note: '9 张 PNG + 2 段 WebM（约 29.7 MB，已隐私隔离）' },
      { label: '置信度分层', value: '0.4 / 0.45', note: '连续涂鸦更跟手，离散特效 1.5s 防抖冷却' },
      { label: '合成画布', value: '1280×720', note: '3 层 Canvas 镜像校准确保所见即所得' },
    ],
    pendingMediaSlots: [
      '无人物露脸的桌面摆件手势实机截屏（计划补拍：软粉滤镜 + 烟花特效、霓虹隔空涂鸦、4 格底纸预览、卡通化对比）',
    ],
    sections: {
      theIdea: {
        title: '电脑摄像头为什么只能干坐着按鼠标？',
        paragraphs: [
          '对着电脑自拍时，手离鼠标远，想做人生四格连拍或加氛围特效很麻烦；而把照片导出来再丢进第三方 AI 工具转卡通形象流程又太割裂。于是想做一间打开浏览器就能隔空比划的粉嫩照相馆。',
        ],
      },
      theProduct: {
        title: '端侧低延迟手势 × 云端按需风格化',
        paragraphs: [
          '高频实时手势识别完全在端侧 MediaPipe WASM 运行（张开手掌放烟花、点赞喷爱心、比耶放气球、食指隔空涂鸦），只在点击「Cartoonize Me (AI)」时才按需调用云端 Gemini 图像模型，控制延迟与 API 成本。',
        ],
      },
      myRole: {
        title: '真实自拍驱动的稳定性改造与细节打磨',
        bullets: [
          '体验细节：发现普通满屏特效会挡住人脸后，特意划出“左右外侧 25% 粒子安全区”，并把涂鸦手势阈值调低到 0.4。',
          '2026-10 独立重构：脱离 AI Studio 沙盒，修复 React StrictMode 摄像头流泄漏、长笔画路径内存卡顿，补齐无摄像头设备的友好恢复按钮。',
          '坦诚记录已知缺陷：明确记录文案生成接口未接线、录制计时器偏差及预览/导出边框细节差异，留待接入后端密钥代理后修复。',
        ],
      },
      behindTheScenes: {
        title: '隐私边界比作品图更重要',
        paragraphs: [
          '虽然本地已用它实拍出 11 份真实照片和视频产物，但因为画面中包含本人正面照片与宿舍环境，在本轮公开作品集原型中主动选择零曝光，改用概念视觉搭配严谨的规格与工程拆解呈现。',
        ],
      },
      theResult: {
        title: '原型运行成果',
        bullets: [
          'React 19 + TypeScript + Vite 6 本地运行正常，完成 11 份真实媒体产物实拍验证。',
          '尚未部署至公网（待补服务端 API 密钥代理层与持久化本地相册）。',
        ],
        honestyDisclaimer:
          '披露说明：本页面展示图片为 Y2K 照相馆主题概念主视觉；所有功能参数与代码结构均核实自本地源码仓库。',
      },
    },
    gallery: [
      {
        id: 'pa-concept',
        src: pinkAuraConceptImg,
        alt: 'Pink Aura Cam 概念主视觉',
        caption: '图 01｜概念视觉：泡泡糖粉、银色金属箔与人生四格照相馆氛围示意（概念生成图，非本人实拍）',
        provenance: 'concept',
        provenanceLabel: '概念主视觉',
      },
    ],
  },
  {
    slug: 'word-bridge',
    code: 'NO. 006',
    title: 'Word Bridge',
    subtitleEn: 'EN → ZH / JA INLINE DICTIONARY EXTENSION',
    year: '2026',
    status: 'PROTOTYPE',
    statusDetail: 'Chrome / Edge Manifest V3 v1.0.0 代码完成，暂缺运行截图',
    categories: ['DIGITAL PRODUCTS'],
    primaryCategoryLabel: '英文划词即现中日双语卡片',
    oneLiner: '划选英文后轻按空格，在原文旁同时唤醒中文与日文释义的零干扰卡片。',
    role: '产品范围定义、防打扰交互设计及 Manifest V3 轻量实现',
    coreFeatures: [
      '划词后按 Space 原地弹出，拒绝常驻悬浮球遮挡视线',
      '自动避开 input / textarea / contenteditable 编辑区',
      'Closed Shadow DOM（z-index 顶层 + all: initial）彻底防样式污染',
      '基于递增 requestNumber 的过期异步请求竞态丢弃',
      '支持 MyMemory（免 Key 冷启动）/ DeepL / Azure 三种传统 NMT 引擎切换',
    ],
    posterTheme: {
      mode: 'dictionary',
      bg: '#F5F1E7',
      ink: '#222222',
      accent: '#344B32',
      tagBg: '#344B32',
      tagInk: '#BDDB68',
    },
    provenanceSummary: {
      badge: 'SPECIMEN POSTER · CODE ONLY',
      shortCaption: '概念字典排版 · 暂缺实机截图',
      isReal: false,
      note: '仓库为纯原生源码文件，暂未留存扩展截图；严格注明使用传统机器翻译（NMT）接口，未包装为大模型应用。',
    },
    featuredDetailDepth: 'standard',
    actions: [
      {
        label: '前往 GitHub 仓库下载 ↗',
        href: 'https://github.com/KONOE2333/word-bridge',
        external: true,
        variant: 'dark',
      },
      {
        label: '下载 Chrome / Edge 扩展包 (.zip) ⬇',
        href: 'downloads/word-bridge.zip',
        downloadName: 'word-bridge.zip',
        hint: '下载解压后打开 chrome://extensions → 开启右上角「开发者模式」→ 加载已解压的扩展程序即可立刻使用',
      },
    ],
    metrics: [
      { label: '代码体量', value: '7 文件 / 471 行', note: '零构建工具、零第三方运行时依赖' },
      { label: '翻译服务商', value: '3 种 NMT', note: 'MyMemory / DeepL / Azure Translator' },
      { label: '选区防误触', value: '1–500 字符', note: '强制含英文字符且屏蔽可编辑输入框' },
      { label: '安全隔离', value: 'Closed Shadow', note: '纯 textContent 渲染防宿主页 XSS' },
    ],
    pendingMediaSlots: [
      'Chrome/Edge 开发者模式加载后的「英文网页按空格弹出中/日卡片」实机截图（待补充）',
      '扩展选项设置页（MyMemory / DeepL / Azure 引擎切换）截图（待补充）',
    ],
    sections: {
      theIdea: {
        title: '为什么只是想同时看一眼英文词的中文和日文意思，要切换两次翻译？',
        paragraphs: [
          '在同时学英语与日语（JLPT N3）的阅读场景中，常规划词工具要么每次都在鼠标旁塞一颗碍事的悬浮球，要么一次只能翻一种语言。我希望做一件小而顺手的工具：选词，按一下空格，同时看到中/日双语对照，读完即散。',
        ],
      },
      theProduct: {
        title: '极简键盘流交互与渐进式引擎路由',
        paragraphs: [
          '插件以 Manifest V3 编写，包含内容脚本选区监听、Closed Shadow DOM 智能上下翻转卡片、Service Worker 并发翻译调度与本地设置页。内置免费免配置的 MyMemory 冷启动通道，同时允许进阶用户填入自有 DeepL 或 Azure 密钥。',
        ],
      },
      myRole: {
        title: '克制的范围边界与防呆细节',
        bullets: [
          '坚决砍掉生词本、整页翻译、悬浮按钮等臃肿功能，专注「Space 唤起双语浮层 + 一键复制」。',
          '针对快速连续划词可能导致的接口错序回填，采用单调递增 requestNumber 丢弃过期回调。',
          '明确将本项目诚实定位为传统 NMT（机器翻译）效率工具，并规划了未来按需引入 LLM 做语境释义的演进空间。',
        ],
      },
      behindTheScenes: {
        title: '为什么不把它吹成“AI 大模型翻译插件”？',
        paragraphs: [
          '当前版本源码实际对接的是 MyMemory、DeepL 与 Azure 传统机器翻译接口。对于日常词汇和短句速查而言，传统 NMT 反而响应更快、零推理成本；守住技术表达的诚实边界，也是产品经理面对真实场景做取舍的体现。',
        ],
      },
      theResult: {
        title: '完成状态与证据边界',
        bullets: [
          'v1.0.0 全部 7 个源码文件（471 行）已完成，可在 Chrome/Edge 开发者模式直接加载运行。',
          '当前尚未生成扩展图标 PNG 与自动化测试日志，页面内仅展示概念字典排版图与真实代码规格。',
        ],
        honestyDisclaimer:
          '披露说明：本项目基于传统机器翻译（NMT）API 实现，非大语言模型（LLM）应用；当前无实机用户量或性能压测数据。',
      },
    },
    gallery: [],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
