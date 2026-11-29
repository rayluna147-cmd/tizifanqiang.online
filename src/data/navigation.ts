export interface NavChild {
  label: string;
  href: string;
  desc: string;
}

export interface NavItem {
  label: string;
  href: string;
  children: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '梯子推荐',
    href: '/airport/',
    children: [
      { label: '机场推荐总览', href: '/airport/', desc: '按场景与预算挑选合适的机场服务' },
      { label: '梯子推荐排行榜', href: '/rankings/', desc: '可配置编辑推荐顺序与评选依据' },
      { label: '性价比梯子', href: '/value/', desc: '关注单价、流量与稳定性的平衡' },
      { label: '稳定梯子指南', href: '/stable/', desc: '晚高峰表现、线路冗余与稳定性判断' },
      { label: '对比指南', href: '/comparisons/', desc: '不同线路、套餐周期与服务形态对比' },
    ],
  },
  {
    label: '品牌档案',
    href: '/brands/',
    children: [
      { label: '机场品牌数据库', href: '/brands/', desc: '无限扩展的品牌档案、筛选与核验记录' },
      { label: '套餐价格总表', href: '/pricing/', desc: '月付、季付、年付及流量套餐横向对比' },
      { label: '品牌深度评测', href: '/reviews/', desc: '区分官方资料与独立测试的评测档案' },
    ],
  },
  {
    label: '线路与 IP',
    href: '/network/',
    children: [
      { label: '线路知识总览', href: '/network/', desc: '中转、BGP、直连与 IPLC/IEPL 架构' },
      { label: '中转机场', href: '/network/relay/', desc: '国内入口转发与跨境链路原理' },
      { label: 'BGP 机场', href: '/network/bgp/', desc: '多线路由调度与三网优化说明' },
      { label: '直连机场', href: '/network/direct/', desc: '成本结构与晚高峰波动特征' },
      { label: 'IP 类型专题', href: '/ip/', desc: '原生 IP、家宽 IP、住宅 IP 与机房 IP' },
      { label: '协议百科', href: '/protocols/', desc: 'SS、SSR、V2Ray 与 Trojan 协议对比' },
    ],
  },
  {
    label: '客户端百科',
    href: '/clients/',
    children: [
      { label: '客户端总览', href: '/clients/', desc: '准确区分客户端、内核、协议与维护状态' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', desc: '主流跨平台桌面端，基于 Mihomo 内核' },
      { label: 'Clash / Meta', href: '/clients/clash/', desc: 'Clash 生态演进与停更说明' },
      { label: 'Shadowrocket', href: '/clients/shadowrocket/', desc: 'iOS 平台最常见的小火箭客户端' },
      { label: 'Quantumult X / Stash', href: '/clients/quantumult-x/', desc: 'iOS 进阶分流与规则客户端' },
      { label: 'v2rayN / v2rayNG / sing-box', href: '/clients/sing-box/', desc: 'Windows、Android 与新一代通用内核' },
    ],
  },
  {
    label: '设备指南',
    href: '/platforms/windows/',
    children: [
      { label: 'Windows 指南', href: '/platforms/windows/', desc: 'Clash Verge Rev、v2rayN 安装与配置' },
      { label: 'macOS 指南', href: '/platforms/macos/', desc: 'Mac 客户端推荐与系统代理设置' },
      { label: 'Android 指南', href: '/platforms/android/', desc: 'v2rayNG、sing-box 与安卓客户端' },
      { label: 'iOS 指南', href: '/platforms/ios/', desc: 'Shadowrocket、Quantumult X 与 Stash' },
    ],
  },
  {
    label: '教程与排障',
    href: '/guides/',
    children: [
      { label: '使用教程中心', href: '/guides/', desc: '新手入门、订阅导入与分流规则' },
      { label: '故障排查指南', href: '/troubleshooting/', desc: '订阅更新失败、连接超时与 DNS 排查' },
      { label: '评测方法论', href: '/methodology/', desc: '我们如何核验资料、区分事实与观点' },
    ],
  },
];

export const FOOTER_GROUPS = [
  {
    title: '核心推荐',
    links: [
      { label: '梯子推荐首页', href: '/' },
      { label: '机场推荐总览', href: '/airport/' },
      { label: '梯子排行榜', href: '/rankings/' },
      { label: '性价比推荐', href: '/value/' },
      { label: '稳定性指南', href: '/stable/' },
    ],
  },
  {
    title: '数据库与百科',
    links: [
      { label: '品牌档案库', href: '/brands/' },
      { label: '套餐价格表', href: '/pricing/' },
      { label: '线路与 IP 知识', href: '/network/' },
      { label: '协议百科', href: '/protocols/' },
      { label: '客户端百科', href: '/clients/' },
    ],
  },
  {
    title: '设备与教程',
    links: [
      { label: 'Windows 指南', href: '/platforms/windows/' },
      { label: 'macOS 指南', href: '/platforms/macos/' },
      { label: 'Android 指南', href: '/platforms/android/' },
      { label: 'iOS 指南', href: '/platforms/ios/' },
      { label: '使用教程与排障', href: '/guides/' },
    ],
  },
  {
    title: '关于梯子研究所',
    links: [
      { label: '关于我们', href: '/about/' },
      { label: '编辑原则', href: '/editorial-policy/' },
      { label: '评测方法论', href: '/methodology/' },
      { label: '推广合作说明', href: '/disclosure/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '服务条款', href: '/terms/' },
      { label: '网站地图', href: '/sitemap/' },
      { label: 'RSS 订阅', href: '/rss.xml' },
    ],
  },
];
