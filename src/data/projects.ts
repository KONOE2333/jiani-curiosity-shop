import skyCorridorImg from '../assets/real/sky-balance/corridor-3d.jpg';
import skyVoxelImg from '../assets/real/sky-balance/voxel-diagram.jpg';
import skyCapacityImg from '../assets/real/sky-balance/capacity-ui.jpg';
import skyRiskImg from '../assets/real/sky-balance/risk-ui.jpg';
import skyProfileImg from '../assets/real/sky-balance/profile-chart.jpg';

import tmwConceptImg from '../assets/generated/travel-my-way-concept.jpg';
import tmwMapMarkImg from '../assets/real/travel-my-way/travel-map-mark.png';
import tmwNezuSvg from '../assets/real/travel-my-way/nezu-museum.svg';
import tmwFuglenSvg from '../assets/real/travel-my-way/fuglen.svg';

import xlWallImg from '../assets/real/xianglin-station/02-wall.jpg';
import xlReviewImg from '../assets/real/xianglin-station/03-review.jpg';
import xlCabinDayImg from '../assets/real/xianglin-station/04-cabin-day.jpg';
import xlCabinNightImg from '../assets/real/xianglin-station/05-cabin-night.jpg';

import ljCoverImg from '../assets/real/luojia-walk/01-cover.jpg';
import ljMountainImg from '../assets/real/luojia-walk/02-mountain.jpg';
import ljCompareImg from '../assets/real/luojia-walk/03-comparison.jpg';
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
    isReal: boolean;
    note: string;
  };
  coverImage?: string;
  hoverImage?: string;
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
    categories: ['DIGITAL PRODUCTS', 'CREATIVE DESIGN'],
    primaryCategoryLabel: '复杂业务产品 / B端 / 地理科技',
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
      badge: 'REAL SYSTEM DECK UI',
      isReal: true,
      note: '展示画面均来自参赛答辩文档 V6 中确认可公开的武汉东湖至光谷示范案例系统实机截图与原理图解；不含未授权合作方材料及敏感数据。',
    },
    coverImage: skyVoxelImg,
    hoverImage: skyCorridorImg,
    featuredDetailDepth: 'flagship',
    metrics: [
      { label: '示范区体素规模', value: '24.86 万', note: '31,078 水平格 × 8 高度层（约 19.42 km²）' },
      { label: '区域坠落模拟', value: '122,800 次', note: '1,228 个评估格各仿真 100 次' },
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
          '已完整落地 5 个核心业务模块，覆盖武汉东湖至光谷约 19.42 km² 示范区共 248,624 个空域体素。',
          '风险计算示范完成 122,800 次坠落仿真；东湖南岸航路走廊搜索覆盖 1,183 格（118,300 次有效模拟、8,038 条候选航段）。',
          '作品已晋级第十二届中国研究生智慧城市技术与创意设计大赛全国总决赛（定向赛道：低空经济与空天科技，决赛待举行）。',
        ],
        honestyDisclaimer:
          '披露说明：84.5% 降幅来源于特定模型参数下的仿真对比算例，不代表真实民航或商用无人机飞行事故率下降；页面仅展示已确认可公开的参赛答辩实机画面，未公开合作项目内部源码或受限数据。',
      },
    },
    gallery: [
      {
        id: 'sb-voxel',
        src: skyVoxelImg,
        alt: '空域智衡三维体素分层示意图',
        caption: '图 01｜地形、人口热力、城市建筑与 8 层分层空域体素耦合原理图（答辩公开图解）',
        provenance: 'real',
        provenanceLabel: '公开参赛图解',
      },
      {
        id: 'sb-corridor',
        src: skyCorridorImg,
        alt: '东湖南岸三维航路走廊实机画面',
        caption: '图 02｜武汉东湖南岸低空走廊与 5 模块三维协同系统实机界面',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
      },
      {
        id: 'sb-capacity',
        src: skyCapacityImg,
        alt: '空域智衡容量评估模块',
        caption: '图 03｜容量评估模块：L1–L8 高度层矩阵切换与分层柱状分布直方图',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
      },
      {
        id: 'sb-risk',
        src: skyRiskImg,
        alt: '空域智衡风险计算热点分析',
        caption: '图 04｜风险计算模块：1,228 格三维热力体素、Top-5 热点筛选与单格归因浮窗',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
      },
      {
        id: 'sb-profile',
        src: skyProfileImg,
        alt: '航路优化剖面对比与风险降幅分析',
        caption: '图 05｜路径规划剖面分析：初始航路 vs 优化航路沿程风险及高度剖面联动',
        provenance: 'real',
        provenanceLabel: '系统实机截图',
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
    categories: ['DIGITAL PRODUCTS', 'AI EXPERIENCES', 'CREATIVE DESIGN'],
    primaryCategoryLabel: 'C端旅行规划 App / AI 辅助决策',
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
      badge: 'CONCEPT ZINE + REAL ICON',
      isReal: false,
      note: '使用真实手绘地图图标与早期 Web SVG 插画，搭配日本旅行手帐风概念主视觉；Redmi 真机界面截图待从设备导出补充。',
    },
    coverImage: tmwConceptImg,
    hoverImage: tmwMapMarkImg,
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
          '披露说明：本作品为已通过 Android 真机核心闭环验收的个人产品原型，尚未上架应用商店，无虚构线上日活或商业用户量；由于仓库未保存真机界面截图，本页主视觉采用概念手帐平铺与真实手绘地图图标组合展示，真机界面截图槽位已如实标注待补充。',
      },
    },
    gallery: [
      {
        id: 'tmw-concept',
        src: tmwConceptImg,
        alt: 'Travel My Way 日本旅行杂志风概念主视觉',
        caption: '图 01｜概念视觉：日系手帐纸本、城市折叠地图与咖啡桌面隐喻（概念生成图，非真机截图）',
        provenance: 'concept',
        provenanceLabel: '概念主视觉',
      },
      {
        id: 'tmw-mark',
        src: tmwMapMarkImg,
        alt: 'Travel My Way 真实应用手绘地图图标',
        caption: '图 02｜真实应用资产：Phase C1 接入移动端的鼠尾草绿手绘折叠地图标记（travel-map-mark.png）',
        provenance: 'real',
        provenanceLabel: '真实应用图标',
      },
      {
        id: 'tmw-nezu',
        src: tmwNezuSvg,
        alt: 'Travel My Way Web 原型插画 Nezu Museum',
        caption: '图 03｜真实仓库插画：早期 Tokyo 2027 Web 原型地点卡片矢量插图（nezu-museum.svg）',
        provenance: 'real',
        provenanceLabel: '原型真实矢量图',
      },
      {
        id: 'tmw-fuglen',
        src: tmwFuglenSvg,
        alt: 'Travel My Way Web 原型插画 Fuglen',
        caption: '图 04｜真实仓库插画：早期 Tokyo 2027 Web 原型咖啡馆地点卡片（fuglen.svg）',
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
    statusDetail: '曾部署 GitHub Pages，V2 重构版 8 页完成；个人阶段记录获 200 余条用户留言（统计口径待进一步核对）',
    categories: ['DIGITAL PRODUCTS', 'CREATIVE DESIGN', 'BRAND & CAMPAIGN'],
    primaryCategoryLabel: '垂直兴趣社区 / UGC 互动网站',
    oneLiner: '去掉商业后台感的「私人纪念册」同好共创档案与 3D 温暖木屋空间实验。',
    role: '产品策划、内容合规编辑、信息架构改版与安全审计重构主导者',
    coreFeatures: [
      '8 页响应式档案（68 条时间线 / 44 张图库 / 6 舞台 / 8 年生日）',
      '1.4s 长按蓄力 3D 记忆球 & 2D 灯箱双浏览模式',
      'Messages（情感留言）与 Ideas（建议反馈）双 Tab 运营分流',
      '去中心化隐藏式站长 RBAC 审核流（Supabase Auth JWT）',
      'Three.js 3D 温暖木屋探索分支（7 处生活锚点 + 昼夜照明）',
    ],
    posterTheme: {
      mode: 'dreamcore',
      bg: '#12192A',
      ink: '#EAF3FF',
      accent: '#7FD8FF',
      tagBg: '#DE9ABF',
      tagInk: '#12192A',
    },
    provenanceSummary: {
      badge: 'REAL E2E + 3D CABIN',
      isReal: true,
      note: '展示双 Tab 留言墙、RBAC 站长审核页及 3D 温暖木屋日/夜间真实运行截图；定位为非商业粉丝共创实验项目，已剥离任何令牌及用户隐私信息。',
    },
    coverImage: xlCabinDayImg,
    hoverImage: xlWallImg,
    featuredDetailDepth: 'standard',
    metrics: [
      { label: '版本演进', value: '89 次提交', note: 'V1 (44 commits) → V2 重构 (45 commits)' },
      { label: '社区档案规模', value: '8 页 / 68 条', note: '含 44 张图库 WebP 缩略图与 8 年生日档' },
      { label: 'E2E 自动化', value: '16 / 16 PASS', note: '1280px & 390px 双视口 0 报错 0 溢出' },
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
          '披露说明：本项目为非商业粉丝共创个人项目；页面内不展示任何真实用户留言隐私、管理员邮箱或旧仓库访问凭据。',
      },
    },
    gallery: [
      {
        id: 'xl-cabin-day',
        src: xlCabinDayImg,
        alt: '3D 温暖木屋日间探索版',
        caption: '图 01｜comfort-space 3D 温暖木屋（日间模式）：将 7 大纪念板块转译为房间内可交互生活锚点',
        provenance: 'real',
        provenanceLabel: '3D 原型实拍截图',
      },
      {
        id: 'xl-cabin-night',
        src: xlCabinNightImg,
        alt: '3D 温暖木屋夜间模式',
        caption: '图 02｜comfort-space 夜间氛围模式：暖光吊灯、日历与软木板细节',
        provenance: 'real',
        provenanceLabel: '3D 原型实拍截图',
      },
      {
        id: 'xl-wall',
        src: xlWallImg,
        alt: '双 Tab 粉丝留言与建议墙',
        caption: '图 03｜Wall 页 Messages / Ideas 双 Tab 运营分流界面（E2E 测试空态，零用户隐私暴露）',
        provenance: 'real',
        provenanceLabel: 'E2E 实机截图',
      },
      {
        id: 'xl-review',
        src: xlReviewImg,
        alt: '隐藏式站长 RBAC 审核页',
        caption: '图 04｜Review 站长审核页：升级为 Supabase Auth 邮箱 JWT + RBAC 鉴权入口',
        provenance: 'real',
        provenanceLabel: 'E2E 实机截图',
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
    statusDetail: 'Buddy 比赛「我的校园」主题 V3.2 定稿交付（1695 KiB 离线单文件）',
    categories: ['DIGITAL PRODUCTS', 'CREATIVE DESIGN', 'BRAND & CAMPAIGN'],
    primaryCategoryLabel: '地理文化 / 空间交互 / 创意网页',
    oneLiner: '“一座山，如何长成一所大学？”——普通游客与地理观察者双重视角的武大等高线图鉴。',
    role: '创意选题定义、实景摄影提供、双重视角文案与 6 轮减法迭代负责人',
    coreFeatures: [
      '序章实景摄影 + 建筑轮廓线 2.5D 视差入口',
      '0 三角面片、7 层平滑纸雕等高线可旋转伪 3D 山体',
      '7 处武大地标「普通游客 vs 地理观察者」双重视角切换',
      '「零幻觉」防伪科学标注（概念关系，非测量）',
      '可保存感想并支持打印排版的《我的珞珈游记》',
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
      badge: '100% REAL SCREENSHOTS',
      isReal: true,
      note: '全部 5 张展示图均来自 P3 / P3.2 自动化验收真实渲染截图，序章及行政楼照片为创作者本人原创实景摄影。',
    },
    coverImage: ljCoverImg,
    hoverImage: ljMountainImg,
    featuredDetailDepth: 'standard',
    metrics: [
      { label: '敏捷迭代', value: '4 天 6 轮', note: 'P0 → P3.2 收敛为 3 幕核心叙事' },
      { label: '离线单文件', value: '1695 KiB', note: '0 外部网络请求，file:// 双击即开' },
      { label: '自动化验收', value: '34 PASS', note: '0 FAIL / 4 NOT TESTED（诚实标未测项）' },
      { label: '地标视角库', value: '7 地标 × 2', note: '14 篇双重视角深度阅读' },
    ],
    sections: {
      theIdea: {
        title: '用一双自然地理学的眼睛，重新看懂珞珈山上的绿瓦老楼',
        paragraphs: [
          '大多数校园攻略只是一串拍照打卡点清单。作为武大自然地理学研究生，我每天走在山坡和老建筑之间，想用普通人也能秒懂的视觉语言解释“为什么行政楼看上去像是从山坡里长出来的”。',
        ],
      },
      theProduct: {
        title: '三幕空间叙事与双重视角图鉴卡',
        paragraphs: [
          '全站由“序章实景长卷 → 7 层纸雕等高线可旋转山体舞台 → 《我的珞珈游记》纪念页”三幕组成。点开任意地标，可以一键切换「普通游客视角」与「地理观察者视角」，阅读观察提示并保存个人感想。',
        ],
      },
      myRole: {
        title: '专业迁移、版本减法与“零幻觉”纪律',
        bullets: [
          '结构减法：在 P3 果断把冗长的 6 板块平铺列表砍成 3 幕，在 P3.2 推翻生硬的 371 个三角面低多边形山体，重构为 7 层平滑闭合的纸雕等高线山体。',
          '零幻觉内容审核：删除 6 处没有实测数据支撑的拟科学表达，并在剖面示意图上显式标注“概念关系，非测量”；缺图节点使用原创线稿示意而非 AI 伪造校园照。',
          '引入独立 Reviewer 与视觉走查，一次性修复 5 项 DOM 断言测不出的标签遮挡与层级劫持缺陷。',
        ],
      },
      behindTheScenes: {
        title: '为什么 371 个三角面会被推翻重做？',
        paragraphs: [
          '低多边形三角面虽然常被当作“酷炫 3D”，但视觉走查对比后发现尖锐棱角和随机色差会打断温润的校园书卷气质，甚至还被独立 Reviewer 抓出“文档宣称与实际面片数不一致”。改成 Catmull-Rom 平滑纸雕等高线后，既贴合地理学语境，又让 7 处地标一目了然。',
        ],
      },
      theResult: {
        title: '验收成果与未测边界',
        bullets: [
          'P3.2 终版实现 34 PASS / 0 FAIL / 4 NOT TESTED（0 HTTP 请求、0 Console 报错），覆盖 1440 / 768 / 390 三端视口与 XSS 转义检查。',
          '明确将 Safari/Firefox 跨浏览器实测、物理纸张打印与低端安卓机持续帧率压测标为未测（NOT TESTED），绝不虚标全平台通过。',
        ],
        honestyDisclaimer:
          '披露说明：目前文档仅记录该项目为 Buddy 比赛「我的校园」主题参赛作品，未记录公开主办方获奖等级，故只展示真实版本与验收数据。',
      },
    },
    gallery: [
      {
        id: 'lj-cover',
        src: ljCoverImg,
        alt: '珞珈漫游指南序章实景封面',
        caption: '图 01｜序章「走进珞珈」：原创行政楼樱花实景摄影与建筑轮廓线视差入口',
        provenance: 'real',
        provenanceLabel: '真实渲染截图',
      },
      {
        id: 'lj-mountain',
        src: ljMountainImg,
        alt: '7 层纸雕等高线山体主舞台',
        caption: '图 02｜P3.2 7 层纸雕等高线可旋转山体舞台（0 三角面，纯 SVG + JS 实现）',
        provenance: 'real',
        provenanceLabel: '真实渲染截图',
      },
      {
        id: 'lj-compare',
        src: ljCompareImg,
        alt: 'P3.1 与 P3.2 山体迭代对比',
        caption: '图 03｜迭代对比：P3.1 低多边形三角面片（左）向 P3.2 纸雕等高线（右）的体验重构',
        provenance: 'real',
        provenanceLabel: '真实渲染截图',
      },
      {
        id: 'lj-visitor',
        src: ljVisitorImg,
        alt: '行政楼普通游客视角卡片',
        caption: '图 04｜图鉴卡片「普通游客视角」：实景摄影、双段叙事与感想持久化交互',
        provenance: 'real',
        provenanceLabel: '真实渲染截图',
      },
      {
        id: 'lj-geo',
        src: ljGeoImg,
        alt: '行政楼地理观察者视角卡片',
        caption: '图 05｜图鉴卡片「地理观察者视角」：显式标注“概念关系，非测量”',
        provenance: 'real',
        provenanceLabel: '真实渲染截图',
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
      isReal: false,
      note: '原项目实拍生成的 9 张照片与 2 段视频全部包含创作者本人面容与宿舍实景，已依隐私原则隔离，此处使用韩国照相馆风概念视觉展示。',
    },
    coverImage: pinkAuraConceptImg,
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
    primaryCategoryLabel: '轻量化效率工具 / 浏览器扩展',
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
      isReal: false,
      note: '仓库为 7 个零依赖纯原生源码文件，暂未留存扩展截图；严格注明使用传统机器翻译（NMT）接口，未包装为大模型应用。',
    },
    featuredDetailDepth: 'standard',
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
