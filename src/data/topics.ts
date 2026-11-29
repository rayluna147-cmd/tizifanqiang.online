export interface TopicCard {
  slug: string;
  title: string;
  subtitle: string;
  href: string;
  group: '线路' | 'IP' | '协议';
}

export const KNOWLEDGE_TOPICS: TopicCard[] = [
  { slug: 'relay', title: '中转机场', subtitle: '国内入口转发至境外落地，降低跨网丢包', href: '/network/relay/', group: '线路' },
  { slug: 'bgp', title: 'BGP 机场', subtitle: '多运营商动态路由调度，兼顾三网接入体验', href: '/network/bgp/', group: '线路' },
  { slug: 'direct', title: '直连机场', subtitle: '本地直连海外节点，成本较低但受晚高峰影响大', href: '/network/direct/', group: '线路' },
  { slug: 'native', title: '原生 IP', subtitle: '注册地与广播地一致，适合流媒体与区域服务', href: '/ip/native/', group: 'IP' },
  { slug: 'home-broadband', title: '家宽 IP', subtitle: '家庭宽带 ISP 归属，风控识别度更贴近真实用户', href: '/ip/home-broadband/', group: 'IP' },
  { slug: 'residential', title: '住宅 IP', subtitle: '住宅网络段分配，常见于账号与高风控业务场景', href: '/ip/residential/', group: 'IP' },
  { slug: 'ss', title: 'Shadowsocks (SS)', subtitle: '轻量加密代理协议，生态成熟、客户端覆盖广', href: '/protocols/ss/', group: '协议' },
  { slug: 'ssr', title: 'ShadowsocksR (SSR)', subtitle: '早期衍生分支，目前已逐步被现代协议替代', href: '/protocols/ssr/', group: '协议' },
  { slug: 'v2ray', title: 'V2Ray / VMess / VLESS', subtitle: '模块化代理体系，支持多种传输与伪装方式', href: '/protocols/v2ray/', group: '协议' },
  { slug: 'trojan', title: 'Trojan', subtitle: '基于标准 TLS 流量特征设计，结构简洁高效', href: '/protocols/trojan/', group: '协议' },
];

export const PLATFORM_GUIDES = [
  {
    id: 'windows',
    name: 'Windows',
    tagline: '桌面主力平台',
    href: '/platforms/windows/',
    recommended: ['Clash Verge Rev', 'v2rayN'],
    summary: '覆盖系统代理、TUN 虚拟网卡模式与开机自启配置，适合办公、开发与日常浏览。',
  },
  {
    id: 'macos',
    name: 'macOS',
    tagline: 'Apple Silicon 与 Intel 兼容',
    href: '/platforms/macos/',
    recommended: ['Clash Verge Rev', 'Stash'],
    summary: '兼顾低功耗与精细规则分流，支持增强模式与终端代理环境变量配置。',
  },
  {
    id: 'android',
    name: 'Android',
    tagline: '灵活分应用代理',
    href: '/platforms/android/',
    recommended: ['v2rayNG', 'sing-box'],
    summary: '支持按应用分流、局域网共享与多协议订阅导入，适配主流安卓机型。',
  },
  {
    id: 'ios',
    name: 'iOS / iPhone',
    tagline: '规则引擎生态成熟',
    href: '/platforms/ios/',
    recommended: ['Shadowrocket', 'Quantumult X', 'Stash'],
    summary: '通过非中国区 Apple ID 在 App Store 获取正版客户端，支持 iCloud 配置同步。',
  },
];
