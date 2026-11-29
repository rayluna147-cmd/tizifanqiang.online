export interface StaticPageEntry {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  parentLabel?: string;
  parentHref?: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  relatedLinks: { label: string; href: string }[];
  faq?: { question: string; answer: string }[];
}

export const STATIC_PAGES: StaticPageEntry[] = [
  {
    slug: 'value',
    eyebrow: 'VALUE RECOMMENDATIONS',
    title: '性价比梯子推荐与筛选指南',
    description: '聚焦单位有效流量成本、1x 倍率透明度与晚高峰可用性，帮助预算敏感用户避开超售与低价陷阱。',
    parentLabel: '梯子推荐',
    parentHref: '/airport/',
    sections: [
      {
        heading: '什么是真正的性价比？',
        body: [
          '高性价比不是全网最低的标称月费，而是“你每月实际能稳定用完的有效流量 ÷ 实际支付价格”。许多极低价套餐看似流量高达 500GB 甚至 1TB，但通过 3x–5x 节点倍率、晚高峰限速或频繁掉线，把真实可用流量压缩到标称值的零头。',
          '在评估性价比时，应先把自己的真实月均流量需求算清楚：日常查阅资料、网页浏览、邮件与 AI 工具对话通常在 30GB–80GB/月；高频观看 1080P/4K 视频或下载镜像的用户才需要 200GB 以上档位。',
        ],
        bullets: [
          '优先选择 1x 倍率为主的均衡中转方案，避免被高倍率节点悄悄消耗流量',
          '轻度用户（月耗 100GB 以内）不必为用不完的大流量包支付溢价',
          '把“晚高峰不卡顿”纳入性价比权重，白天快但晚上打不开网页没有实际价值',
          '首次体验一律从月付或小流量一次性包开始，验证本地宽带兼容性后再考虑季付',
        ],
      },
      {
        heading: '低价套餐最常见的四个隐性陷阱',
        body: [
          '市场中存在大量“几元包年”或“一元机场”类宣传，这类方案在带宽成本结构上几乎不可能覆盖稳定的国内中转与多线 BGP 入口。预算有限时，认清成本底线比盲目比价更重要。',
          '即使同样是平价中转，不同服务商在超售比例、单用户并发限制和节点维护频率上也有明显差距，不能只看首页价格表。',
        ],
        bullets: [
          '隐性高倍率：常用香港、新加坡、日本节点标注 2x–5x，实际流量折半甚至打二折',
          '严苛限速与连接数封顶：标称不限速但单线程被压到极低，或仅允许 1–2 台设备在线',
          '纯公网直连包装成中转：晚高峰跨网丢包严重，视频频繁缓冲、网页反复转圈',
          '长期预付诱导：用极低年付/多年付吸引一次性付款，一旦线路劣化或停运几乎无从止损',
        ],
      },
      {
        heading: '不同预算与用量的务实选型策略',
        body: [
          '与其寻找“全能且极便宜”的不可能方案，不如按自己的使用时段与业务场景做组合。例如日常办公与 AI 工具需要低延迟和稳定不断流，而大文件下载或偶尔备用则更看重单位流量成本。',
        ],
        bullets: [
          '轻度办公 / 查资料：优先选月流量 50GB–150GB、1x 倍率为主的入门中转月付套餐',
          '多设备家庭 / 流媒体用户：关注不限设备数或支持 5 台以上并发的均衡中转套餐',
          '极低频备用需求：选择不限时长或有效期较长的一次性流量包，避免每月过期浪费',
          '主力 + 备用双方案：主力选稳定中转，备用配一个低成本按量包，比单押一家高价年付更稳妥',
        ],
      },
      {
        heading: '下单前的五项快速核对清单',
        body: [
          '在支付任何套餐前，花两分钟核对以下公开参数，可以过滤掉绝大多数名不副实的低价方案。',
        ],
        bullets: [
          '核对节点倍率表：主力地区（港/日/新/美）是否为 1x 或清晰标明倍率',
          '核对协议与客户端：是否支持 Mihomo（Clash Verge Rev）、sing-box 或 Shadowrocket 原生订阅',
          '核对重置规则：流量是按自然月 1 号重置，还是按购买日顺延 30 天重置',
          '核对设备与速率限制：是否限制同时在线 IP 数，以及单账号峰值带宽上限',
          '核对公告与工单渠道：是否有可查的维护通知渠道，而非完全失联',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读：性价比梯子选择指南', href: '/articles/value-tizi-selection-guide/' },
      { label: '阅读：便宜梯子购买指南', href: '/articles/cheap-tizi-buying-guide/' },
      { label: '查看套餐价格总表', href: '/pricing/' },
      { label: '稳定梯子判断指南', href: '/stable/' },
    ],
    faq: [
      {
        question: '几块钱一月的“一元机场”能当主力使用吗？',
        answer: '一般不建议作为主力。这类极低价方案大多采用普通公网直连且超售比例高，晚高峰丢包与断流风险明显，更适合作为临时备用或测试用途。',
      },
      {
        question: '同样是 200GB 流量，为什么有的套餐贵一倍？',
        answer: '价格差异主要来自底层线路成本（普通直连 vs 国内中转 vs 多线 BGP vs IPLC/IEPL 专线）、超售控制程度、节点倍率设置以及上游带宽冗余。',
      },
      {
        question: '性价比选型时，月付和年付怎么选？',
        answer: '任何新接触的服务商都建议先月付体验 1–2 个周期，确认晚高峰在自家电信/联通/移动宽带下稳定可用后，再考虑季付或半年付，尽量避免首次直接购买多年付。',
      },
    ],
  },
  {
    slug: 'stable',
    eyebrow: 'STABILITY GUIDE',
    title: '稳定梯子判断与选购指南',
    description: '从晚高峰丢包、多入口冗余、BGP/中转架构与运维透明度四个维度判断梯子长期稳定性。',
    parentLabel: '梯子推荐',
    parentHref: '/airport/',
    sections: [
      {
        heading: '衡量稳定性的四个关键信号',
        body: [
          '真正的稳定不是凌晨三点测速能跑多高，而是每天 20:00–23:30 晚高峰时段依然保持低丢包、不频繁断流，并在上游机房波动或维护时具备备用入口可快速切换。',
          '对于远程办公、代码拉取、视频会议与 AI 接口调用等场景而言，延迟抖动（Jitter）和丢包率对体感的影响远大于峰值下载速度。',
        ],
        bullets: [
          '具备国内多线中转、BGP 或 IPLC/IEPL 专线架构，减少公网跨境拥堵',
          '同地区提供多条独立入口与落地节点，避免单一机房故障导致全线中断',
          '支持 Mihomo / sing-box 等现代协议内核（如 SS-2022、Trojan、VLESS）',
          '提供清晰公告渠道、及时维护通报与可预期的工单响应',
        ],
      },
      {
        heading: '为什么晚高峰最容易暴露线路短板？',
        body: [
          '国内三大运营商（电信、联通、移动）在晚间国际出口负载激增，普通直连线路极易出现严重的路由绕路与丢包。此时单看“白天能看 4K”毫无参考价值。',
          '优质中转与 BGP 架构通过在国内侧就近接入高优先级带宽，再经优化跨境通道转发至境外落地，能显著压平晚高峰的延迟波动。',
        ],
        bullets: [
          '测试务必安排在工作日或周末 20:30–22:30 进行，持续观察至少 3–7 天',
          '同时在家庭 Wi-Fi 与手机 4G/5G 蜂窝网络下测试，确认跨运营商表现一致',
          '关注长连接稳定性（如 SSH、WebSocket、实时语音），而不仅是单次网页打开速度',
        ],
      },
      {
        heading: '多入口冗余与运维透明度的价值',
        body: [
          '没有任何上游机房能保证全年 100% 不维护、不波动。区分“稳定服务商”与“脆弱服务商”的核心，在于遇到上游线路波动时的容灾能力与处理速度。',
        ],
        bullets: [
          '多入口设计：至少覆盖华东、华南或华北多个入口，单入口维护时可无缝切到备用组',
          '落地多样性：香港、日本、新加坡、台湾、美国均有可用节点，避免单一地区被集中影响',
          '运维透明度：维护前有通知、故障后有说明、订阅链接变更时有清晰迁移指引',
        ],
      },
      {
        heading: '个人侧提升连接稳定性的实用习惯',
        body: [
          '即便选择了底子扎实的服务商，本地客户端配置不当也可能导致“假性不稳定”，例如 DNS 泄漏、旧版内核不兼容或分流规则过时。',
        ],
        bullets: [
          '使用仍在积极维护的现代客户端（Clash Verge Rev、v2rayN、sing-box、Shadowrocket 等）',
          '开启自动测速或故障转移（Fallback）策略组，但避免过于频繁的测速轮询',
          '重要工作环境常备一套低成本按量备用订阅，主线路维护时可 10 秒切换',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读：稳定梯子应该如何判断', href: '/articles/stable-tizi-evaluation-guide/' },
      { label: '了解中转机场原理', href: '/network/relay/' },
      { label: '了解 BGP 机场', href: '/network/bgp/' },
      { label: '连接故障排查中心', href: '/troubleshooting/' },
    ],
    faq: [
      {
        question: '为什么白天测速很快，一到晚上就打不开网页？',
        answer: '这通常是国际出口晚高峰拥堵或上游带宽超售导致的。普通公网直连线路最容易出现此现象，建议优先考察具备多线中转或 BGP 入口的方案。',
      },
      {
        question: '节点延迟越低就一定越稳定吗？',
        answer: '不一定。低延迟只代表单次往返时间短，如果伴随高丢包或剧烈抖动，实际使用仍会频繁卡顿。稳定性应综合看延迟、抖动、丢包率与连续在线时长。',
      },
      {
        question: '有必要同时准备两个不同服务商的订阅吗？',
        answer: '对远程办公、跨境业务或高频开发者非常有必要。通常建议“一家主力月付/季付 + 一家按量不限时备用”，成本增加有限但抗中断能力大幅提升。',
      },
    ],
  },
  {
    slug: 'pricing',
    eyebrow: 'PRICING MATRIX',
    title: '机场套餐价格与计费周期总表',
    description: '横向对比月付、季付、半年付、年付、多年付、一次性套餐与流量套餐的真实成本与风险边界。',
    parentLabel: '品牌档案',
    parentHref: '/brands/',
    sections: [
      {
        heading: '套餐核验与分类规范',
        body: [
          '本站套餐价格表严格按“月付 / 季付 / 半年付 / 年付 / 多年付 / 一次性套餐 / 流量套餐”七类结构收录。对于缺少公开可核验资料的价格字段，本站统一标注“暂未核验”，绝不编造虚假促销价或过时折扣。',
          '同一品牌的同一套餐若存在不同计费周期或历史版本，系统会自动去重重复记录，但完整保留不同周期的价格与流量口径，方便读者横向比对。',
        ],
        bullets: [
          '价格对比必须统一折算为“每 100GB 有效流量成本”或“月均实际支出”',
          '选购前同步核对节点倍率、每月重置日、峰值速率与并发设备数限制',
          '遇到“不限流量”宣传时，务必确认是否存在隐藏的公平使用原则（FUP）或降速阈值',
        ],
      },
      {
        heading: '七种常见计费周期的优缺点对比',
        body: [
          '计费周期本质上是“单价折扣”与“资金锁定期风险”之间的权衡。周期越长，折算月均单价通常越低，但一旦后续线路劣化、运营商策略变化或服务商停运，沉没成本也越高。',
        ],
        bullets: [
          '月付：试错成本最低，最适合首次体验或对长期稳定性尚未验证的服务商',
          '季付 / 半年付：在经过 1–2 个月实测认可后，兼顾适度折扣与可控风险的折中选项',
          '年付 / 多年付：单价通常最低，但资金锁定周期长，仅适合长期口碑稳定且风险承受力高的用户',
          '一次性套餐 / 流量套餐：按总流量计费、不按月清零（或有效期较长），非常适合低频备用与轻度用户',
        ],
      },
      {
        heading: '容易被忽略的隐性计费条款',
        body: [
          '许多用户在续费或使用中途才发现实际开销高于预期，往往是因为忽略了套餐详情页里的附属规则。',
        ],
        bullets: [
          '流量重置机制：部分平台在每月固定日期重置，部分按购买日每 30 天重置，临时加购可能不顺延周期',
          '倍率扣费：2x 节点消耗 1GB 实际扣除 2GB 套餐额度，高倍率专线节点需配合分流规则使用',
          '套餐升级与折算：中途升级套餐是否按剩余天数/流量折抵，不同面板（如 Xboard / V2Board）策略差异很大',
          '退款政策：绝大多数虚拟网络服务不支持无理由退款，下单前务必先确认试错成本',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读：机场套餐价格与计费周期指南', href: '/articles/airport-pricing-billing-guide/' },
      { label: '浏览品牌档案库', href: '/brands/' },
      { label: '性价比梯子筛选指南', href: '/value/' },
    ],
    faq: [
      {
        question: '一次性流量包（按量计费）一定比月付划算吗？',
        answer: '取决于你的月均用量。如果每月用量不到 30GB 或仅作备用，一次性流量包通常更划算；如果每月稳定消耗 150GB 以上，常规月付或季付的单位流量单价往往更低。',
      },
      {
        question: '为什么本站部分套餐字段显示“暂未核验”？',
        answer: '本站坚持不虚构、不猜测未公开的价格与参数。当服务商调整套餐或未明确披露某项限制时，我们会标注“暂未核验”，待核实后再更新。',
      },
      {
        question: '流量用完后买重置包划算，还是直接升级套餐划算？',
        answer: '如果只是偶发某个月下载大文件导致超额，购买一次性重置包更灵活；如果连续两三个月都提前用完流量，直接升级到更高一档套餐通常单位成本更低。',
      },
    ],
  },
  {
    slug: 'reviews',
    eyebrow: 'BRAND REVIEWS',
    title: '机场品牌深度评测档案',
    description: '坚持区分服务商公开说明、本站独立测试与第三方信息，拒绝将营销宣传冒充实测结论。',
    parentLabel: '品牌档案',
    parentHref: '/brands/',
    sections: [
      {
        heading: '评测呈现与信息分层规范',
        body: [
          '每份品牌评测档案均采用统一的结构化框架，包含品牌基础档案、各周期套餐价格、线路架构信息、客户端兼容性、IP 与协议资料、优势与不足以及最近核验时间。',
          '我们严格区分三类信息来源：服务商公开说明、本站独立核验记录、第三方社区反馈，绝不把商家宣传文案直接包装成实测结论。',
        ],
        bullets: [
          '未完成基础资料核验的品牌仅以内部草稿模板保存，不对外公开展示',
          '明确标注最近核验日期，方便读者判断信息的时效性',
          '同时呈现适用人群与明确短板，不写“零缺点”软文',
        ],
      },
      {
        heading: '如何正确阅读一份机场评测？',
        body: [
          '网络代理体验高度依赖用户所在地区、宽带运营商（电信/联通/移动）与使用时段。因此，看评测不能只看结论或排行名次，更要看底层架构与你的实际环境是否匹配。',
        ],
        bullets: [
          '先看线路架构：确认是普通直连、国内中转、多线 BGP 还是专线架构',
          '再看套餐与倍率：结合自己的月均流量与预算，核算真实有效单价',
          '再看协议与客户端：确认是否支持你手头设备的常用客户端（如 Clash Verge Rev、Shadowrocket）',
          '最后看风控与 IP 属性：如有流媒体或高风控账号需求，重点核对落地 IP 类型',
        ],
      },
      {
        heading: '为什么我们拒绝“9.9 分”式主观打分？',
        body: [
          '市面上充斥着毫无评分依据的“9.8 分”“五星满分”榜单，这类数字往往与推广佣金挂钩，无法反映真实差异。梯子研究所坚持用可核验的事实维度替代模糊打分。',
        ],
        bullets: [
          '所有价格、协议、倍率、客户端兼容项均尽量追溯至可核验来源',
          '对已停运、长期失联或客户端停更的项目及时标注状态警示',
          '发现品牌参数变更或用户反馈勘误时，按编辑规范复核并更新档案',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看评测方法论', href: '/methodology/' },
      { label: '查看品牌档案库', href: '/brands/' },
      { label: '编辑原则与核验标准', href: '/editorial-policy/' },
    ],
    faq: [
      {
        question: '评测中标注了推广链接，会影响结论客观性吗？',
        answer: '不会。本站明确披露所有推广链接，没有推广合作的服务商同样可以建档；我们不会为了佣金隐瞒已知风险或虚构测试数据。',
      },
      {
        question: '如果我发现某份品牌档案里的套餐价格过时了怎么办？',
        answer: '欢迎通过联系我们页面的编辑部邮箱提交勘误线索，我们会核实最新公开资料并更新页面的最近核验时间。',
      },
      {
        question: '为什么有些热门品牌在档案库里搜不到？',
        answer: '只有完成基础公开资料核验的品牌才会上线展示；处于草稿阶段或缺乏可核验信息的品牌不会提前发布。',
      },
    ],
  },
  {
    slug: 'comparisons',
    eyebrow: 'COMPARISONS',
    title: '梯子与网络方案横向对比指南',
    description: '系统对比直连与中转、原生 IP 与住宅 IP、Clash Verge Rev 与 v2rayN、Shadowrocket 与 Stash 等高频选择分歧。',
    parentLabel: '梯子推荐',
    parentHref: '/airport/',
    sections: [
      {
        heading: '高频对比主题总览',
        body: [
          '在做出付费决定前，先理清底层技术路线差异能大幅降低试错成本。绝大多数“买错梯子”或“软件难用”的体验，都源于选型阶段没有分清核心概念。',
        ],
        bullets: [
          '线路架构对比：直连机场 vs 中转机场 vs BGP 机场 vs IPLC/IEPL 专线',
          'IP 属性对比：原生 IP vs 广播 IP；机房 IP vs 住宅 IP vs 家宽 IP',
          '桌面客户端对比：Clash Verge Rev vs v2rayN（Mihomo 与 Xray/sing-box 生态）',
          'iOS 客户端对比：Shadowrocket（小火箭）vs Quantumult X vs Stash',
        ],
      },
      {
        heading: '线路选型对比：预算与晚高峰的平衡',
        body: [
          '直连与中转的最大分水岭在于国内入口成本。直连机场省去了国内服务器带宽费用，价格更低但受晚高峰国际出口波动影响大；中转与 BGP 机场通过国内入口优化转发，显著提升晚高峰可用性。',
        ],
        bullets: [
          '追求极低预算或白天轻度使用：可考虑优化直连，但需接受晚高峰波动预期',
          '追求三网通用与晚高峰稳定：优先中转或 BGP 多线入口',
          '对低延迟、抗干扰有极高要求（如实时会议、高频交易）：再考虑高成本专线',
        ],
      },
      {
        heading: 'IP 与客户端选型对比：按需匹配而非盲目追高',
        body: [
          '在 IP 选择上，不要把“原生 IP”与“住宅 IP”混为一谈；在客户端选择上，也不要盲目追求最贵或配置最复杂的软件，适合自己设备生态和折腾意愿的才是好工具。',
        ],
        bullets: [
          '日常网页与常见流媒体：干净的原生机房 IP 已足够，无需为高价住宅 IP 买单',
          '高风控账号注册与跨境运营：再针对特定域名分流使用静态住宅或家宽 IP',
          'Windows / macOS 新手：首选开源免费的 Clash Verge Rev；偏好极简多内核可选 v2rayN',
          'iPhone 新手：首选性价比高的 Shadowrocket；重度规则与苹果全生态同步可选 Stash 或 Quantumult X',
        ],
      },
    ],
    relatedLinks: [
      { label: '直连机场与中转机场区别', href: '/articles/direct-vs-relay-airport/' },
      { label: '原生 IP、家宽 IP、住宅 IP 区别', href: '/articles/native-home-residential-ip-guide/' },
      { label: 'Quantumult X 与 Stash 对比', href: '/articles/quantumult-x-vs-stash/' },
      { label: '代理协议百科', href: '/protocols/' },
    ],
    faq: [
      {
        question: 'Clash Verge Rev 和 v2rayN 应该选哪一个？',
        answer: '如果你习惯使用机场提供的 Clash/Mihomo 订阅、偏好现代图形界面和可视化分流规则，首选 Clash Verge Rev；如果你经常使用通用节点链接（如 VLESS/VMess 分享链接）或需要灵活切换 Xray/sing-box 内核，v2rayN 更顺手。',
      },
      {
        question: 'Shadowrocket 和 Stash 在 iOS 上差距大吗？',
        answer: 'Shadowrocket 价格更低、协议兼容面极广，适合绝大多数普通用户；Stash 完整兼容 Clash/Mihomo 规则体系并支持 iCloud 多端同步，适合已经在桌面端深度使用 Clash 配置的用户。',
      },
      {
        question: '原生 IP 一定比机房 IP 高级吗？',
        answer: '这是两个不同维度的概念。“原生 vs 广播”说的是 IP 注册地与使用地是否一致，“机房 vs 住宅”说的是 ASN 网络归属。一个 IP 完全可以同时是“原生机房 IP”。',
      },
    ],
  },
  {
    slug: 'network',
    eyebrow: 'NETWORK ARCHITECTURE',
    title: '机场线路知识总览：中转、BGP、直连与专线',
    description: '全面解析中转机场、BGP 机场、直连机场与 IPLC/IEPL 专线的传输路径、成本结构与晚高峰表现。',
    sections: [
      {
        heading: '常见线路架构分类',
        body: [
          '不同线路架构决定了数据从你本地宽带到达目标网站的路径质量，也直接决定了套餐的底层带宽成本与晚高峰可用性。理解这四类架构，就能看懂市面上 90% 的机场宣传术语。',
        ],
        bullets: [
          '直连机场：本地宽带直接连接境外服务器，省去国内入口成本，但易受晚高峰国际出口拥堵影响',
          '中转机场：先连国内入口服务器，再由入口转发至境外落地，显著改善跨网与晚高峰丢包',
          'BGP 机场：采用多运营商动态路由的国内入口，自动适配电信、联通、移动三网用户',
          'IPLC / IEPL 专线：点对点跨境内网传输，不走普通公网国际出口，延迟低且抗波动强，但单价最高',
        ],
      },
      {
        heading: '一段完整代理链路是怎么工作的？',
        body: [
          '很多新手以为“选了日本节点就是直连日本”，其实在中转或专线架构下，你的流量会经历“本地设备 → 国内入口服务器 → 跨境传输通道 → 境外落地服务器 → 目标网站”四个环节。',
          '入口决定了你连上去快不快、稳不稳；落地决定了目标网站看到的 IP 归属地和解锁能力。',
        ],
        bullets: [
          '入口质量决定：本地到入口的延迟、三网兼容性与晚高峰丢包率',
          '跨境通道决定：高峰期是否拥堵、长连接是否容易中断',
          '落地质量决定：IP 所在地（港/日/新/美）、流媒体解锁与目标站风控友好度',
        ],
      },
      {
        heading: '如何根据自己的宽带运营商选线路？',
        body: [
          '中国电信、中国联通、中国移动的国际出口路由策略各不相同，同一条线路在不同运营商下的表现可能天差地别。',
        ],
        bullets: [
          '电信用户：普通 163 骨干网晚高峰拥堵明显，建议优先中转、BGP 或明确优化的线路',
          '联通用户：国际出口相对宽裕，但跨网到部分单线入口仍会绕路，BGP 多线体验更均衡',
          '移动用户：对香港、新加坡部分线路友好，但跨网电信入口延迟高，同样受益于多线 BGP 入口',
          '多网络切换用户（家/公司/5G 混用）：强烈建议优先考虑具备多线 BGP 入口的中转方案',
        ],
      },
    ],
    relatedLinks: [
      { label: '中转机场专题', href: '/network/relay/' },
      { label: 'BGP 机场专题', href: '/network/bgp/' },
      { label: '直连机场专题', href: '/network/direct/' },
      { label: '直连机场与中转机场区别', href: '/articles/direct-vs-relay-airport/' },
    ],
    faq: [
      {
        question: '普通用户有必要一定买 IPLC/IEPL 专线吗？',
        answer: '不一定。对于绝大多数日常浏览、视频和办公用户，运维良好的多线中转或 BGP 机场已经能提供足够稳定的体验，专线更适合对极低延迟和抗波动有刚性需求且预算充足的用户。',
      },
      {
        question: '怎么判断一家机场是不是真的中转？',
        answer: '可以通过查看订阅中节点解析出的服务器地址归属地（国内入口 IP 通常归属国内机房或云厂商）以及晚高峰三网丢包表现综合判断，但最终仍以服务商透明披露和实际体验为准。',
      },
      {
        question: '“落地”和“入口”哪个更重要？',
        answer: '两者缺一不可。入口差会导致根本连不上或频繁卡顿；落地差会导致虽然连得上，但目标网站频繁弹验证码、拒绝访问或无法解锁区域服务。',
      },
    ],
  },
  {
    slug: 'network/relay',
    eyebrow: 'RELAY ARCHITECTURE',
    title: '中转机场专题：原理、优势与选购要点',
    description: '解析中转机场如何通过国内入口服务器转发流量至境外落地，降低晚高峰丢包与延迟抖动。',
    parentLabel: '线路知识',
    parentHref: '/network/',
    sections: [
      {
        heading: '为什么主流稳定梯子普遍采用中转？',
        body: [
          '国内中转入口将原本漫长且易拥堵的普通家宽公网跨境路径，拆分为“本地高速进入国内机房 + 国内机房经优化通道转发至境外落地”两段，显著降低晚高峰丢包与延迟抖动。',
          '此外，中转架构还能把后端落地服务器隐藏在国内入口之后，既方便服务商灵活切换境外落地 IP，也能提升整体抗干扰能力。',
        ],
        bullets: [
          '大幅缓解普通家庭宽带在 20:00–23:30 的国际出口丢包问题',
          '国内入口与境外落地解耦，后端落地维护时可快速切换，减少用户感知中断',
          '在成本与稳定性之间取得最佳平衡，是目前中端主力梯子的主流架构',
        ],
      },
      {
        heading: '单线中转 vs 多线中转的区别',
        body: [
          '同样标称“中转机场”，不同服务商的国内入口配置差异很大。单线中转通常只接入某一家运营商（例如纯移动或纯联通入口），而多线中转则提供多运营商入口或 BGP 入口。',
        ],
        bullets: [
          '单线中转：成本较低，本网用户延迟低，但跨网用户（如电信连移动入口）可能出现明显延迟升高或限速',
          '多线中转：同时部署电信、联通、移动入口或 BGP 多线入口，跨运营商体验更一致',
          '多地区入口：同时拥有华南、华东或华北入口时，能就近接入并互为容灾备份',
        ],
      },
      {
        heading: '选购中转机场时的实操核查点',
        body: [
          '中转架构的带宽成本高于直连，因此选购时要警惕“用直连价格卖中转”的过度超售现象。',
        ],
        bullets: [
          '核对节点倍率：确认常用中转节点是否为 1x，避免高倍率掩盖真实单价',
          '核对入口冗余：同一地区是否提供至少两条独立入口，防止单入口维护时全线不可用',
          '核对协议搭配：中转配合 SS-2022、Trojan 等低开销协议通常效率高、设备耗电低',
        ],
      },
    ],
    relatedLinks: [
      { label: '深度文章：中转机场原理与特点', href: '/articles/relay-airport-principles-guide/' },
      { label: '直连机场与中转机场区别', href: '/articles/direct-vs-relay-airport/' },
      { label: 'BGP 机场专题', href: '/network/bgp/' },
    ],
    faq: [
      {
        question: '中转机场一定会比直连机场延迟更低吗？',
        answer: '在路由合理的情况下通常会更稳、晚高峰丢包更少，但延迟不一定绝对更低（例如北方用户绕道华南入口再去日本，延迟可能略高于本地直连日本）。核心优势在于晚高峰稳定性。',
      },
      {
        question: '中转入口挂了是不是整个机场就不能用了？',
        answer: '如果服务商只有单一入口，确实会影响全部节点；因此成熟的中转机场通常会部署多地、多组入口，单组维护时可切换到其他入口节点。',
      },
      {
        question: '中转机场适合用什么代理协议？',
        answer: '由于跨境段已由中转入口承载，客户端到本地入口之间通常使用 Shadowsocks（含 SS-2022）、Trojan 或 VLESS 即可获得很低的延迟与良好的设备兼容性。',
      },
    ],
  },
  {
    slug: 'network/bgp',
    eyebrow: 'BGP ROUTING',
    title: 'BGP 机场专题：多线路由调度与三网优化',
    description: '通俗解读 BGP 边界网关协议在机场入口中的作用，以及对电信、联通、移动混合网络用户的价值。',
    parentLabel: '线路知识',
    parentHref: '/network/',
    sections: [
      {
        heading: 'BGP 多线入口的核心价值',
        body: [
          'BGP（边界网关协议）是互联网骨干网用来动态交换路由信息的协议。当机场的国内入口机房接入了电信、联通、移动等多家运营商的 BGP 线路后，同一个入口地址就能自动为不同宽带用户分配最优接入路径。',
          '当你在家使用电信宽带、在公司使用联通、外出使用移动 5G 时，多线 BGP 入口能自动避免跨运营商绕路与限速，省去手动切换不同运营商专用节点的麻烦。',
        ],
        bullets: [
          '三网自动优化：电信、联通、移动用户均走本网高速路由接入，减少跨网丢包',
          '故障自动收敛：当某一条上游链路波动时，BGP 路由可动态切换至健康链路',
          '配置极简：无需维护“电信专用”“移动专用”等多套重复节点列表',
        ],
      },
      {
        heading: '如何辨别真多线 BGP 与营销噱头？',
        body: [
          '正经的国内三线 BGP 机房带宽成本较高，部分低价服务商会把普通单线机房或境外普通机房也统称为“BGP 线路”。用户可以通过实际跨网体验来验证。',
        ],
        bullets: [
          '同时用家庭宽带和手机蜂窝网络（不同运营商）测试同一节点，观察延迟与丢包是否都保持平稳',
          '留意套餐定价是否符合基本带宽成本规律，极低价却宣称“全节点三线 BGP 专线”需保持警惕',
          '查看服务商是否清晰说明入口所在地区与上游线路类型',
        ],
      },
      {
        heading: '哪些用户最值得为 BGP 入口付费？',
        body: [
          '如果你固定在单一宽带下使用，且该运营商直连或单线中转已经非常顺畅，未必需要额外溢价；但以下几类人群使用 BGP 入口的体验提升会非常明显。',
        ],
        bullets: [
          '经常在家庭 Wi-Fi、公司网络与手机 5G 之间切换的移动办公用户',
          '家庭成员或合租环境使用不同运营商宽带与手机卡的多设备用户',
          '所在地区存在明显跨网 QOS 限速的宽带用户',
        ],
      },
    ],
    relatedLinks: [
      { label: '深度文章：BGP 机场是什么意思', href: '/articles/bgp-airport-explained/' },
      { label: '中转机场专题', href: '/network/relay/' },
      { label: '机场线路知识总览', href: '/network/' },
    ],
    faq: [
      {
        question: 'BGP 机场和 IPLC 专线是一回事吗？',
        answer: '不是一回事。BGP 指的是入口机房的多运营商动态路由接入方式，解决“你到入口”的三网优化；IPLC/IEPL 指的是“入口到境外落地”的跨境内网传输方式。两者可以组合使用（即 BGP 入口 + 专线跨境）。',
      },
      {
        question: '为什么有些机场写着“境外 BGP”？',
        answer: '境外机房本身也会接入多家国际运营商的 BGP 网络（用于优化到目标网站的路由），但这并不等同于“国内三线 BGP 入口”。看宣传时要注意区分入口 BGP 与落地 BGP。',
      },
      {
        question: '手机 5G 外出使用，BGP 入口真的有帮助吗？',
        answer: '非常有帮助。手机在移动过程中网络环境变化大，BGP 入口能确保无论你切到哪家运营商的 5G 或公共 Wi-Fi，都能维持相对稳定的接入体验。',
      },
    ],
  },
  {
    slug: 'network/direct',
    eyebrow: 'DIRECT ROUTING',
    title: '直连机场专题：成本结构与适用场景',
    description: '客观分析直连机场的优势与局限性，区分普通公网直连与优化线路直连。',
    parentLabel: '线路知识',
    parentHref: '/network/',
    sections: [
      {
        heading: '直连机场为什么价格更低？',
        body: [
          '直连机场省去了国内中转服务器及国内高价 BGP 带宽的采购成本，流量直接从你的本地宽带发往境外落地服务器。因此，直连方案往往能做到更低的月费与更大的标称流量。',
          '不过，直连并不完全等同于“低质”。业内通常把直连分为“普通公网直连”与“优化线路直连（如 CN2 GIA、9929、CMIN2 等）”两类，两者成本与晚高峰表现差距巨大。',
        ],
        bullets: [
          '普通公网直连：成本最低，白天可用，但晚高峰极易遭遇国际出口拥堵与高丢包',
          '优化线路直连：境外机房直接购买运营商高质量回国线路，成本接近甚至高于普通中转',
          '现代协议加持：搭配 VLESS Reality 或 Hysteria2 等协议可一定程度改善直连抗干扰与吞吐表现',
        ],
      },
      {
        heading: '直连机场适合哪些使用场景？',
        body: [
          '如果你清楚直连的物理边界并合理预期，它在特定场景下依然具备不错的实用价值。',
        ],
        bullets: [
          '预算极其有限的学生群体或轻度网页查阅用户',
          '主要在白天非高峰时段使用，对晚高峰视频与实时会议无刚性需求',
          '作为主力中转机场之外的低成本备用订阅，或用于大流量非实时下载任务',
        ],
      },
      {
        heading: '使用直连线路的避坑与优化建议',
        body: [
          '选购和使用直连方案时，应重点关注协议类型、本地运营商匹配度以及端口与流量特征。',
        ],
        bullets: [
          '优先选择支持 VLESS Reality 或 Trojan 等现代加密伪装协议的直连节点',
          '避免在未测试本地晚高峰表现前直接购买年付',
          '若发现特定地区节点晚高峰丢包严重，可尝试切换至冷门地区或与本地运营商路由更匹配的节点',
        ],
      },
    ],
    relatedLinks: [
      { label: '深度文章：直连机场与中转机场区别', href: '/articles/direct-vs-relay-airport/' },
      { label: '便宜梯子购买指南', href: '/articles/cheap-tizi-buying-guide/' },
      { label: '中转机场专题', href: '/network/relay/' },
    ],
    faq: [
      {
        question: '直连机场用 Hysteria2 协议是不是就能完全不卡？',
        answer: 'Hysteria2 基于 QUIC/UDP 并在拥塞控制上做了激进优化，在高丢包环境下确实比传统 TCP 协议更能跑出速度，但如果遇到运营商对 UDP 流量限速（QoS），依然可能出现断流或限速。',
      },
      {
        question: '直连机场和优化线路直连怎么区分？',
        answer: '普通直连通常价格极低且走普通 163/4837 等民用国际出口；优化线路直连（如 CN2 GIA / 9929 / CMIN2）带宽昂贵，通常会在套餐说明中明确标注线路类型，价格也明显高于普通直连。',
      },
      {
        question: '直连机场适合用来打外服游戏或开远程会议吗？',
        answer: '普通公网直连不适合，因为晚高峰丢包和抖动会导致语音卡顿、画面冻结或游戏掉线；这类场景建议选择多线中转、BGP 或专线方案。',
      },
    ],
  },
  {
    slug: 'ip',
    eyebrow: 'IP CLASSIFICATION',
    title: 'IP 知识专题：原生 IP、家宽 IP、住宅 IP 与机房 IP',
    description: '清晰区分地理归属（原生/广播）与网络属性（机房/住宅/家宽）两大维度，按业务场景合理选择。',
    sections: [
      {
        heading: '不要把“原生”与“住宅”混为一谈',
        body: [
          '许多用户在选购节点时容易被营销词汇绕晕。实际上，判断一个落地 IP 的属性必须拆成两个完全独立的维度：一是“地理归属维度”（原生 IP vs 广播 IP），二是“网络类型维度”（机房 IP vs 住宅/家宽 IP）。',
          '把这两个维度分开看，你就能立刻明白：一个数据中心服务器完全可以拥有“原生 IP”（即原生机房 IP），而日常浏览、查资料和绝大多数流媒体使用干净的原生机房 IP 就已经足够。',
        ],
        bullets: [
          '原生 IP vs 广播 IP：看 IP 在区域注册机构（如 APNIC/ARIN）的注册国家与当前实际使用国家是否一致',
          '机房 IP vs 住宅 IP：看 IP 所属 ASN 归属于数据中心（Hosting/DC）还是宽带运营商（ISP/Residential）',
          '纯净度 / 风控值：看该 IP 是否被大量用户共享、是否频繁触发验证码或进入公开黑名单',
        ],
      },
      {
        heading: '不同业务场景该怎么选 IP？',
        body: [
          'IP 越接近真实家庭宽带、共享人数越少，成本就越高。盲目追求“全流量走家宽 IP”既浪费预算，又可能因为家宽上行带宽有限而拖慢日常看视频、下文件的速度。',
        ],
        bullets: [
          '日常搜索、开发文档、GitHub、常规网页：普通干净的机房 IP 即可',
          'Netflix、Disney+、YouTube 区域内容与常规 AI 工具：优先干净的原生机房 IP 或支持解锁的节点',
          '跨境电商后台、社媒矩阵、区域支付与高风控账号注册：再通过分流规则定向使用静态住宅或家宽 IP',
        ],
      },
      {
        heading: '为什么共享机场的 IP 容易弹验证码？',
        body: [
          '机场节点属于多人共享出口。当成百上千名用户同时通过同一个落地 IP 访问 Google、Cloudflare 或 AI 服务时，目标平台的风控系统很容易识别出异常并发流量，从而弹出人机验证甚至临时封禁。',
        ],
        bullets: [
          '优先选择落地数量多、单节点承载人数受控的服务商',
          '遇到频繁验证码时，尝试切换至相对冷门的地区节点（如新加坡、日本冷门段或欧洲节点）',
          '核心高价值账号不要频繁在多个国家 IP 之间反复横跳，尽量固定单一地区节点登录',
        ],
      },
    ],
    relatedLinks: [
      { label: '原生 IP 专题', href: '/ip/native/' },
      { label: '家宽 IP 专题', href: '/ip/home-broadband/' },
      { label: '住宅 IP 专题', href: '/ip/residential/' },
      { label: '深度文章：原生 IP、家宽 IP、住宅 IP 区别', href: '/articles/native-home-residential-ip-guide/' },
    ],
    faq: [
      {
        question: '原生 IP 一定能解锁所有流媒体吗？',
        answer: '不一定。原生 IP 只是基础条件之一，如果该 IP 段被大量代理用户共享使用，流媒体平台依然可能将其标记为代理 IP 并限制非自制剧访问。',
      },
      {
        question: '如何用分流规则兼顾速度与高风控 IP？',
        answer: '可以在 Clash Verge Rev、sing-box 或 Shadowrocket 中，将日常大流量域名（如视频、下载）指向高速普通中转节点，仅将特定高风控域名或账号业务指向静态住宅/家宽节点。',
      },
      {
        question: 'IP 纯净度检测网站的分数可以完全相信吗？',
        answer: '只能作为参考，不能迷信单一网站打分。不同平台（如 Google、Cloudflare、流媒体、银行风控）维护各自独立的风控数据库，最终应以你实际目标服务的访问表现为准。',
      },
    ],
  },
  {
    slug: 'ip/native',
    eyebrow: 'NATIVE IP',
    title: '原生 IP 机场专题：区域识别与流媒体解锁',
    description: '解释原生 IP 的技术含义、与广播 IP 的区别以及在流媒体和区域服务中的实际表现。',
    parentLabel: 'IP 知识',
    parentHref: '/ip/',
    sections: [
      {
        heading: '什么是原生 IP？与广播 IP 有何区别？',
        body: [
          '原生 IP（Native IP）是指 IP 地址在区域互联网注册机构（如 APNIC、ARIN、RIPE）的原始注册国家/地区，与当前实际部署、广播使用的机房所在地完全一致的 IP。',
          '与之相对的是“广播 IP”（Broadcast IP），例如原本注册在欧洲或美国的 IP 段，被机房通过 BGP 广播到香港或日本使用。虽然物理服务器在香港，但部分依赖老旧地理库或严格校验注册信息的平台仍会将其识别为原注册国。',
        ],
        bullets: [
          '原生 IP：注册地与使用地一致，区域定位准确，不易触发跨区误判',
          '广播 IP：物理位置与注册地不一致，可能出现“连日本节点却显示欧洲区内容”的情况',
          '注意区分：原生 IP 绝大多数依然属于数据中心机房 IP，并不等同于住宅/家宽 IP',
        ],
      },
      {
        heading: '原生 IP 在流媒体与日常服务中的实际作用',
        body: [
          '对于绝大多数普通用户而言，原生 IP 最直观的价值在于区域内容识别准确，减少因地理库错位导致的“所在地区不可用”提示。',
        ],
        bullets: [
          '流媒体平台：Netflix、Disney+、YouTube 地区版、TikTok 区域推荐对原生 IP 友好度更高',
          '本地化服务：日本/台湾/香港本地游戏、新闻、电商或软件商店通常依赖准确的区域 IP 归属',
          '常规 AI 工具：干净的原生机房 IP 在多数情况下可正常访问，无需额外购买昂贵家宽',
        ],
      },
      {
        heading: '选购原生 IP 节点时的注意事项',
        body: [
          '即使机场标注了“原生 IP”，多人高并发共享依然会降低 IP 的实际可用性，因此要结合流媒体解锁方式与维护能力综合看。',
        ],
        bullets: [
          '区分“原生 IP 落地”与“DNS 解锁”：部分机场通过后端 DNS 分流实现流媒体解锁，也能正常观看但并非直出原生 IP',
          '关注服务商是否定期更换被风控标记的落地 IP，而非一套 IP 用到黑',
          '若仅用于日常看视频和查资料，不必为“全节点原生”支付过高溢价，主力地区可用即可',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读完整 IP 区分指南', href: '/articles/native-home-residential-ip-guide/' },
      { label: 'IP 知识总览', href: '/ip/' },
      { label: '住宅 IP 专题', href: '/ip/residential/' },
    ],
    faq: [
      {
        question: '广播 IP 就完全不能用吗？',
        answer: '完全不是。对于普通网页浏览、GitHub、软件下载、常规检索等对地理归属不敏感的场景，广播 IP 和原生 IP 在速度和稳定性上没有本质区别。',
      },
      {
        question: '为什么连上标称原生 IP 的节点还是看不了 Netflix 非自制剧？',
        answer: '因为流媒体平台不仅看 IP 是否原生，还会检测该 IP 是否存在大量代理共享行为。如果同一个原生 IP 被过多用户同时使用，仍会被平台封锁非自制剧。',
      },
      {
        question: '原生 IP 会比普通机房 IP 更快吗？',
        answer: '不会。速度由入口线路、跨境带宽与机房负载决定，原生 IP 解决的是“地理归属识别与解锁”问题，而非物理传输速度问题。',
      },
    ],
  },
  {
    slug: 'ip/home-broadband',
    eyebrow: 'HOME BROADBAND IP',
    title: '家宽 IP 机场专题：真实家庭宽带归属与风控特征',
    description: '解析家宽 IP 的来源、风控信任度优势以及带宽成本与动态变动特征。',
    parentLabel: 'IP 知识',
    parentHref: '/ip/',
    sections: [
      {
        heading: '什么是家宽 IP？为什么风控信任度最高？',
        body: [
          '家宽 IP（家庭宽带 IP）是指由当地宽带运营商直接分配给普通家庭用户的真实宽带出口 IP（例如日本 NTT、台湾 HiNet、香港 HKT 等）。其 ASN 类型明确标注为 ISP/家庭宽带，而非数据中心。',
          '由于真实个人用户几乎全部来自家庭宽带或移动蜂窝网络，目标网站的反作弊与风控系统对家宽 IP 的基础信任度天然高于机房 IP。',
        ],
        bullets: [
          'ASN 归属当地民用宽带运营商，极少被误伤为机房爬虫或自动化脚本',
          '对高风控账号注册、跨境平台登录、区域金融验证等场景友好度显著提升',
          '通常伴随真实当地 DNS 与路由特征，区域识别高度一致',
        ],
      },
      {
        heading: '家宽 IP 的天然局限与成本真相',
        body: [
          '家宽 IP 并非“全能神药”。由于民用宽带本身的设计目标不是作为高并发机房服务器，它在带宽稳定性、上行速率和运维成本上都有明显短板。',
        ],
        bullets: [
          '带宽成本高、共享易劣化：一旦被机场大规模共享，家宽 IP 同样会被风控系统标记',
          '动态 IP 变动：许多民用家宽采用动态拨号（DDNS），断线重拨后 IP 会发生变化',
          '不适合大流量消耗：民用宽带上行带宽有限，不建议用来看 4K 视频或下载大型镜像',
        ],
      },
      {
        heading: '何时才真正需要家宽 IP？',
        body: [
          '对于 90% 以上的普通上网用户，根本不需要专门购买昂贵的家宽 IP 套餐。只有在明确遇到以下高风控门槛时，才建议引入家宽或静态住宅方案。',
        ],
        bullets: [
          '对 IP 归属和环境纯净度要求极高的跨境电商后台或广告账户管理',
          '明确拒绝数据中心 IP 的海外区域金融、支付或特定流媒体/游戏服务',
          '配合客户端分流规则，仅让高风控目标域名走家宽节点，日常流量仍走常规中转',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读完整 IP 区分指南', href: '/articles/native-home-residential-ip-guide/' },
      { label: '住宅 IP 专题', href: '/ip/residential/' },
      { label: 'IP 知识总览', href: '/ip/' },
    ],
    faq: [
      {
        question: '家宽 IP 和静态住宅 ISP IP 有什么区别？',
        answer: '家宽 IP 通常部署在真实家庭宽带线路上（多为动态 IP，带宽和在线率受民用线路限制）；静态住宅 ISP IP 则是数据中心向民用 ISP 租赁并广播的住宅属性 IP 段，兼具较高稳定性和住宅 ASN 属性。',
      },
      {
        question: '机场里几块钱的“家宽节点”靠谱吗？',
        answer: '需要理性看待。真实家宽维护成本高，如果被数百上千人同时共享，其风控纯净度会迅速下降，实际体验未必优于低负载的干净机房原生 IP。',
      },
      {
        question: '用家宽 IP 登录账号就不会被封吗？',
        answer: '不是。IP 只是账号风控维度之一，浏览器指纹、Cookie、付款方式、操作频率与地区一致性同样关键，不能把账号安全完全寄托在 IP 上。',
      },
    ],
  },
  {
    slug: 'ip/residential',
    eyebrow: 'RESIDENTIAL IP',
    title: '住宅 IP 机场专题：静态 ISP 住宅与高风控业务适配',
    description: '介绍住宅 IP 与机房 IP 的本质区别，以及如何辨别真假住宅 IP 宣传。',
    parentLabel: 'IP 知识',
    parentHref: '/ip/',
    sections: [
      {
        heading: '住宅 IP 的核心特征与分类',
        body: [
          '住宅 IP（Residential IP）泛指在 IP 地理与 ASN 数据库中被识别为民用宽带运营商（ISP）而非数据中心（Hosting/DC）的 IP 地址。在实际商业应用中，常见为“静态住宅（ISP）”和“动态住宅”两类。',
          '相比普通机房 IP，住宅 IP 在面对严格反代理策略时更容易通过初筛，但其采购与带宽成本也远高于普通机房。',
        ],
        bullets: [
          '静态住宅（Static ISP）：IP 固定不变，托管在机房服务器上但归属 ISP 段，兼顾稳定与低风控',
          '动态住宅：IP 定期轮换，常见于数据采集等特定业务，不适合需要固定登录环境的账号',
          '双 ISP / 纯净住宅：在多套主流 IP 属性库中均被识别为非机房属性',
        ],
      },
      {
        heading: '如何辨别真假住宅 IP 宣传？',
        body: [
          '由于“住宅 IP”成为热门卖点，市面上存在不少把普通原生机房 IP 包装成“住宅 IP”的夸大宣传。核查时应关注 ASN 类型而非仅看国家归属。',
        ],
        bullets: [
          '查 ASN 归属类型：在权威 IP 信息库中查看其组织类型是 ISP 还是 Hosting/Data Center',
          '看并发与共享程度：即使 ASN 是住宅，如果属于公开共享池且高频触发验证码，实际价值依然有限',
          '以实际目标业务验证为准：不要只看第三方检测网站的绿色评分，直接测试你的目标平台表现',
        ],
      },
      {
        heading: '住宅 IP 的合理使用与成本控制',
        body: [
          '住宅 IP 单价较高且往往带有更严格的流量倍率或带宽上限，最合理的用法是“精细化分流”而非“全局代理”。',
        ],
        bullets: [
          '在 Clash Verge Rev、sing-box 或 Shadowrocket 中为高风控域名单独建立规则组指向住宅节点',
          '避免用住宅节点观看高清视频、下载大型软件或同步云盘',
          '尽量保持重要账号长期固定使用同一地区、同一节点的住宅 IP，避免频繁切换',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读完整 IP 区分指南', href: '/articles/native-home-residential-ip-guide/' },
      { label: '家宽 IP 专题', href: '/ip/home-broadband/' },
      { label: '原生 IP 专题', href: '/ip/native/' },
    ],
    faq: [
      {
        question: '日常使用 ChatGPT 或 Claude 必须买住宅 IP 吗？',
        answer: '绝大多数情况下不需要。使用负载合理、未被滥用的干净机房原生 IP 节点通常即可正常使用，只有在频繁遭遇风控拦截时才需要考虑住宅 IP。',
      },
      {
        question: '为什么有的住宅 IP 在一个网站显示住宅，在另一个网站显示机房？',
        answer: '因为不同 IP 数据库（如 MaxMind、IP2Location、ipinfo 等）的更新频率与判定口径不同，部分租用 ISP 段的 IP 在不同库中存在识别差异。',
      },
      {
        question: '共享住宅 IP 和独享住宅 IP 怎么选？',
        answer: '如果只是偶尔解决特定网站拦截，机场提供的共享住宅节点成本更低；如果是高价值跨境店铺或长期主号运营，建议按需评估独立可控的静态住宅方案。',
      },
    ],
  },
  {
    slug: 'protocols',
    eyebrow: 'PROTOCOL ENCYCLOPEDIA',
    title: '代理协议百科：SS、SSR、V2Ray 与 Trojan',
    description: '系统对比 Shadowsocks、ShadowsocksR、V2Ray（VMess/VLESS）与 Trojan 协议的技术架构与客户端兼容情况。',
    sections: [
      {
        heading: '现代代理协议的演进脉络',
        body: [
          '代理协议的发展始终围绕三个核心目标展开：更高的传输效率（低 CPU 与电量开销）、更强的加密安全性，以及在复杂网络环境下的抗干扰与伪装能力。',
          '从早期的轻量加密（Shadowsocks），到模块化多传输生态（V2Ray / Xray 的 VMess 与 VLESS），再到复用标准 HTTPS 特征的 Trojan 以及基于 QUIC 的 Hysteria2，每一代协议都有明确的适用边界。',
        ],
        bullets: [
          'Shadowsocks (SS / SS-2022)：轻量高效、生态最广，搭配中转或专线表现极佳',
          'ShadowsocksR (SSR)：历史衍生分支，已停止维护多年，不再推荐作为新选型',
          'V2Ray / Xray (VMess / VLESS Reality)：高度模块化，VLESS Reality 在直连与抗干扰场景优势突出',
          'Trojan：直接复用标准 TLS 通道，减少重复加密开销，主流客户端原生支持度高',
        ],
      },
      {
        heading: '协议与线路架构如何搭配更合理？',
        body: [
          '普通用户最容易陷入的误区是“脱离线路谈协议”。实际上，协议并不是越复杂就越快，它必须与底层线路架构相匹配。',
        ],
        bullets: [
          '国内中转 / BGP / 专线机场：优先 SS-2022、Shadowsocks 或 Trojan，延迟低、CPU 占用小、手机更省电',
          '境外直连线路：优先 VLESS Reality 或 Trojan，在公网跨境环境下具备更好的抗干扰特征',
          '高丢包直连环境：可辅以 Hysteria2 / TUIC 等基于 UDP/QUIC 的协议，但需留意运营商 UDP 限速',
        ],
      },
      {
        heading: '主流客户端内核与协议兼容性速查',
        body: [
          '如今绝大多数用户无需手动配置复杂协议参数，只需确认所选客户端内核支持机场下发的协议即可。',
        ],
        bullets: [
          'Mihomo 内核（Clash Verge Rev / Stash）：全面支持 SS / SS-2022 / VMess / VLESS Reality / Trojan / Hysteria2',
          'Xray 内核（v2rayN / v2rayNG）：对 VMess / VLESS Reality / Trojan 支持最及时、原汁原味',
          'sing-box 内核（SFA / SFI / 桌面端）：新一代统一内核，几乎通吃全部现代代理协议',
          '旧版停更客户端（如 Clash for Windows）：不支持 SS-2022、VLESS Reality 等新协议，务必升级替代',
        ],
      },
    ],
    relatedLinks: [
      { label: 'SS 协议专题', href: '/protocols/ss/' },
      { label: 'SSR 协议专题', href: '/protocols/ssr/' },
      { label: 'V2Ray 协议专题', href: '/protocols/v2ray/' },
      { label: 'Trojan 协议专题', href: '/protocols/trojan/' },
      { label: '阅读四大协议完整对比', href: '/articles/ss-ssr-v2ray-trojan-protocols/' },
    ],
    faq: [
      {
        question: '普通用户买机场时，需要特别纠结用哪种协议吗？',
        answer: '对于成熟的中转或 BGP 机场，使用其默认提供的 SS/SS-2022、Trojan 或 VLESS 订阅即可，只需确保自己的客户端内核较新且支持对应协议。',
      },
      {
        question: '为什么我的旧版客户端导入订阅后，很多节点连不上或直接消失？',
        answer: '很可能是服务商已升级到 SS-2022、VLESS Reality 或 Hysteria2 等新协议，而旧版客户端（如已停更的 Clash for Windows）无法解析这些新协议。',
      },
      {
        question: '同一条线路下，哪个协议速度最快？',
        answer: '在无丢包的优质中转或专线环境下，Shadowsocks（含 SS-2022）和 Trojan 因为协议开销小、无冗余加解密，通常吞吐效率与延迟表现都很优秀。',
      },
    ],
  },
  {
    slug: 'protocols/ss',
    eyebrow: 'SHADOWSOCKS',
    title: 'Shadowsocks (SS) 协议专题',
    description: '介绍 Shadowsocks 与 SS-2022 加密特性、低开销优势及广泛的客户端兼容性。',
    parentLabel: '协议百科',
    parentHref: '/protocols/',
    sections: [
      {
        heading: 'Shadowsocks 与 SS-2022 的核心特点',
        body: [
          'Shadowsocks（简称 SS）是最早普及的轻量级加密代理协议之一。其设计极其简洁，没有复杂的握手与多层封装，因此在同等硬件条件下 CPU 占用最低、手机端续航更友好。',
          '近年来演进出的 Shadowsocks 2022（SS-2022）在保留轻量优势的同时，彻底修复了早期版本在重放攻击防护与加密规范上的历史短板。',
        ],
        bullets: [
          '协议开销极低，在路由器、老旧手机与低功耗设备上也能轻松跑满带宽',
          '客户端生态最为成熟，几乎所有主流代理软件均原生支持',
          'SS-2022 采用现代 AEAD 加密与严格时间戳校验，安全性显著高于早期老旧加密方式',
        ],
      },
      {
        heading: '为什么中转与专线机场依然偏爱 SS 协议？',
        body: [
          '在公网直连环境下，早期普通 SS 较容易被识别；但在“国内中转 + 境外落地”或 IPLC/IEPL 专线架构中，跨境传输已经过中转入口封装与优化，此时客户端到入口段采用 SS/SS-2022 可以最大化减少延迟和服务器资源消耗。',
        ],
        bullets: [
          '减少双层 TLS 重复加密带来的性能损耗与首包延迟',
          '便于服务商在高并发中转入口上实现更高的吞吐与稳定性',
          '配合现代 Mihomo、sing-box 与 Shadowrocket 客户端几乎零配置门槛',
        ],
      },
      {
        heading: '使用 SS / SS-2022 时的排障要点',
        body: [
          '如果你在使用 SS-2022 节点时遇到无法连接，通常只需排查客户端版本与系统时间两项。',
        ],
        bullets: [
          '确认客户端内核支持 SS-2022（如 Clash Verge Rev、v2rayN/NG 最新版、sing-box、Shadowrocket）',
          'SS-2022 对时间同步有要求，务必开启设备系统的“自动设置时间”',
          '避免在公共环境继续使用已被淘汰的 RC4-MD5 等不安全旧加密方式',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读四大协议完整对比', href: '/articles/ss-ssr-v2ray-trojan-protocols/' },
      { label: '协议百科总览', href: '/protocols/' },
      { label: '中转机场专题', href: '/network/relay/' },
    ],
    faq: [
      {
        question: 'SS 协议是不是已经过时了？',
        answer: '早期老加密方式确实已过时，但现代 AEAD 加密与 SS-2022 在中转与专线场景下依然是非常高效、主流的协议选择。',
      },
      {
        question: 'SS-2022 节点在 Clash for Windows 上为什么不能用？',
        answer: '因为 Clash for Windows 已于 2023 年停止维护，其内置旧内核不支持 SS-2022。建议迁移至仍在维护的 Clash Verge Rev 或 v2rayN。',
      },
      {
        question: 'SS 协议适合直接用于公网直连吗？',
        answer: '普通公网直连场景下，更建议使用 VLESS Reality 或 Trojan 等抗干扰能力更强的现代协议；SS 更适合搭配中转或专线使用。',
      },
    ],
  },
  {
    slug: 'protocols/ssr',
    eyebrow: 'SHADOWSOCKSR',
    title: 'ShadowsocksR (SSR) 协议专题',
    description: '说明 SSR 的历史背景、停更现状以及为什么现代用户应优先选择更新的协议。',
    parentLabel: '协议百科',
    parentHref: '/protocols/',
    sections: [
      {
        heading: 'SSR 的历史背景与停更现状',
        body: [
          'ShadowsocksR（简称 SSR）是早期基于 Shadowsocks 衍生的分支项目，曾通过增加协议插件与混淆参数在特定时期流行一时。但该项目早已停止官方维护多年，核心代码与加密设计长期停滞。',
          '随着网络检测技术与现代代理生态的演进，SSR 的混淆机制已不再具备优势，当前主流机场与新一代客户端内核均已逐步淘汰 SSR。',
        ],
        bullets: [
          '项目长期停更，缺乏现代安全审计与新系统适配',
          '部分新一代内核（如精简配置的 sing-box 或部分新版客户端）默认不再重点维护 SSR',
          '仍在使用纯 SSR 订阅的极少数老旧服务商，往往也伴随基础设施陈旧的问题',
        ],
      },
      {
        heading: '老用户如何平滑迁移到现代协议？',
        body: [
          '如果你目前仍在电脑或手机上使用早年的“小飞机/酸酸乳”客户端，建议尽快完成协议与客户端双升级，以获得更好的安全性与稳定性。',
        ],
        bullets: [
          '优先确认当前服务商是否已提供 Clash/Mihomo、VLESS、Trojan 或 SS-2022 订阅入口',
          'Windows / macOS 迁移至 Clash Verge Rev 或 v2rayN；Android 迁移至 v2rayNG；iOS 使用 Shadowrocket 或 Stash',
          '切勿从非官方第三方下载站寻找所谓“SSR 破解版/绿色版”，防范木马与隐私窃取风险',
        ],
      },
      {
        heading: '为什么本站依然保留 SSR 词条？',
        body: [
          '许多刚重新接触网络工具的用户仍习惯搜索“SSR 机场”或“酸酸乳客户端”。保留本专题的目的，是帮助读者明确 SSR 已停更的客观事实，避免继续在过时工具上浪费时间。',
        ],
        bullets: [
          '清晰区分历史术语与当前主流方案，减少新手被过时教程误导',
          '引导读者转向仍在积极维护的开源客户端与现代加密协议',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读四大协议完整对比', href: '/articles/ss-ssr-v2ray-trojan-protocols/' },
      { label: 'SS 协议专题', href: '/protocols/ss/' },
      { label: 'V2Ray 协议专题', href: '/protocols/v2ray/' },
    ],
    faq: [
      {
        question: '现在还有必要专门找支持 SSR 的机场吗？',
        answer: '完全没有必要。当前主流且运维规范的服务商均已转向 SS-2022、Trojan 或 VLESS，选型时应优先考虑这些现代协议。',
      },
      {
        question: '我手里的老 SSR 订阅链接能直接导入 Clash Verge Rev 吗？',
        answer: 'Mihomo 内核仍保留了部分历史兼容，但长期来看建议联系服务商或切换至提供现代协议订阅的方案，避免后续内核彻底移除支持。',
      },
      {
        question: 'SSR 和 SS 是一样的吗？',
        answer: '不一样。SSR 是早年从 SS 分叉出去的独立分支，加入了额外的混淆参数，但早已停止维护；而 SS 生态仍在持续演进（如 SS-2022）。',
      },
    ],
  },
  {
    slug: 'protocols/v2ray',
    eyebrow: 'V2RAY / VMESS / VLESS',
    title: 'V2Ray (VMess / VLESS) 协议专题',
    description: '解析 V2Ray 生态、VMess 与 VLESS Reality 的区别以及在 Mihomo、v2rayN/NG 与 sing-box 中的支持。',
    parentLabel: '协议百科',
    parentHref: '/protocols/',
    sections: [
      {
        heading: 'V2Ray 生态与核心协议演进',
        body: [
          'V2Ray 最初是一个高度模块化的网络代理核心平台，后来社区衍生出更为活跃的 Xray-core。日常人们口中的“V2Ray 协议”，实际上主要指该生态下的 VMess 与 VLESS 两种核心协议。',
          '凭借灵活的传输层组合（TCP、WebSocket、gRPC、TLS、Reality 等），V2Ray/Xray 生态成为目前直连与复杂网络环境下适配能力最强的协议家族之一。',
        ],
        bullets: [
          'VMess：早期主力协议，自带加密与时间校验机制，但与外层 TLS 叠加时存在一定重复加密开销',
          'VLESS：轻量化演进版本，去除了冗余内部加密，直接依赖外层 TLS 或 Reality，性能更高',
          'VLESS Reality：无需自备域名与证书即可模拟真实大型网站 TLS 握手特征，抗干扰表现突出',
        ],
      },
      {
        heading: 'VMess 与 VLESS Reality 该如何理解？',
        body: [
          '对普通用户而言，如果服务商同时提供 VMess 和 VLESS Reality 节点，在客户端版本支持的前提下，通常可以优先体验 VLESS Reality 或搭配中转的轻量化节点。',
        ],
        bullets: [
          '时间同步敏感：VMess 对本地设备系统时间误差要求极严（通常需在 90 秒内），时间不准会直接无法连接',
          '客户端要求：VLESS Reality 需要较新的 Xray、Mihomo 或 sing-box 内核才能正常解析',
          '适用场景广：既适合高性价比中转，也是目前公网直连与自建方案的首选协议之一',
        ],
      },
      {
        heading: '主流客户端支持情况',
        body: [
          '目前各大主流桌面与移动端客户端对 V2Ray/Xray 生态的支持都已经非常完善。',
        ],
        bullets: [
          'Windows：首选 v2rayN（原生 Xray/sing-box 支持）或 Clash Verge Rev（Mihomo 内核）',
          'Android：首选 v2rayNG 或官方 sing-box（SFA）',
          'iOS：Shadowrocket 与 Stash 均已支持 VMess 与 VLESS Reality',
          'macOS：Clash Verge Rev、sing-box 或 Stash 均可流畅运行',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读四大协议完整对比', href: '/articles/ss-ssr-v2ray-trojan-protocols/' },
      { label: 'v2rayN 百科', href: '/clients/v2rayn/' },
      { label: 'v2rayNG 百科', href: '/clients/v2rayng/' },
      { label: 'sing-box 百科', href: '/clients/sing-box/' },
    ],
    faq: [
      {
        question: '为什么 VMess 节点经常提示连接失败，但换个手机就能连？',
        answer: '最常见的原因是本地设备系统时间不准确。VMess 协议依赖时间戳进行认证，请检查电脑或手机是否开启了“自动设置日期和时间”。',
      },
      {
        question: 'VLESS 和 V2Ray 是什么关系？',
        answer: 'V2Ray 是底层核心平台名称，VLESS 是运行在 V2Ray/Xray 平台上的新一代轻量代理协议，用来替代较重的 VMess。',
      },
      {
        question: 'Clash Verge Rev 支持 VLESS Reality 吗？',
        answer: '支持。Clash Verge Rev 内置的 Mihomo 内核已原生支持 VLESS 与 Reality 传输，只要订阅格式正确即可直接使用。',
      },
    ],
  },
  {
    slug: 'protocols/trojan',
    eyebrow: 'TROJAN PROTOCOL',
    title: 'Trojan 协议专题',
    description: '解析 Trojan 基于标准 TLS 流量特征的设计思路、连接效率与客户端兼容情况。',
    parentLabel: '协议百科',
    parentHref: '/protocols/',
    sections: [
      {
        heading: 'Trojan 协议的设计思路与核心优势',
        body: [
          'Trojan 的核心理念非常务实：与其发明一种容易被识别的自定义加密混淆，不如直接复用互联网上最普遍的标准 HTTPS（TLS）加密通道。',
          '由于完全依托标准 TLS 加密，Trojan 不再在协议内部做二次重复加密，因此在保持良好隐蔽性的同时，也拥有非常出色的传输效率与低延迟表现。',
        ],
        bullets: [
          '复用标准 TLS 流量特征，在常规网络环境下伪装自然',
          '无冗余双层加密，CPU 开销低于传统的 VMess + TLS 组合',
          '协议规范成熟稳定，几乎所有主流现代客户端均原生兼容',
        ],
      },
      {
        heading: 'Trojan 在机场与客户端中的实际表现',
        body: [
          '大量中高端中转机场与多线 BGP 机场至今仍将 Trojan 作为核心主力协议之一，因为它在跨平台兼容性、连接速度和抗干扰之间取得了极佳平衡。',
        ],
        bullets: [
          '桌面端：Clash Verge Rev、v2rayN、sing-box 均开箱即用',
          '移动端：iOS 的 Shadowrocket、Quantumult X、Stash 以及 Android 的 v2rayNG 均原生支持',
          '对路由器等性能受限设备也比较友好，适合家庭旁路由或软路由长期运行',
        ],
      },
      {
        heading: '使用 Trojan 节点的常见注意事项',
        body: [
          'Trojan 依赖标准 TLS 证书校验，因此在极少数配置异常时，排查方向也与普通 HTTPS 连接类似。',
        ],
        bullets: [
          '确保本地系统时间准确，否则 TLS 证书有效期校验可能失败',
          '如无特殊排障需要，不要随意全局开启“跳过证书验证（skip-cert-verify）”',
          '若机场同时提供 Trojan 与 SS-2022 节点，可根据本地网络环境实测选择延迟更低的一组',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读四大协议完整对比', href: '/articles/ss-ssr-v2ray-trojan-protocols/' },
      { label: '协议百科总览', href: '/protocols/' },
      { label: 'Clash Verge Rev 百科', href: '/clients/clash-verge-rev/' },
    ],
    faq: [
      {
        question: 'Trojan 和 VLESS Reality 哪个更好？',
        answer: '两者都是优秀的现代协议。在中转或专线机场中，Trojan 兼容面极广、稳定省心；在纯公网直连场景下，VLESS Reality 省去了证书管理并在抗探测方面更具优势。',
      },
      {
        question: 'Trojan 协议会比 Shadowsocks 更耗电吗？',
        answer: '略高一点（因为涉及标准 TLS 握手），但在现代智能手机和电脑上的差异微乎其微，日常使用几乎感知不到。',
      },
      {
        question: '为什么导入 Trojan 订阅后提示 TLS handshake error？',
        answer: '通常是本地时间不准确、节点域名证书过期、本地网络拦截了对应端口，或订阅地址长期未更新所致，建议先同步时间并更新订阅。',
      },
    ],
  },
  {
    slug: 'platforms/windows',
    eyebrow: 'WINDOWS GUIDE',
    title: 'Windows 机场与客户端使用指南',
    description: '汇总 Windows 平台最推荐的代理客户端（Clash Verge Rev、v2rayN），涵盖系统代理与 TUN 模式配置。',
    parentLabel: '客户端百科',
    parentHref: '/clients/',
    sections: [
      {
        heading: 'Windows 10/11 首选客户端推荐',
        body: [
          '曾经流行的 Clash for Windows 已于 2023 年正式停止维护，继续使用不仅无法支持新协议，还存在潜在安全隐患。目前 Windows 平台建议在以下两款开源活跃客户端中二选一。',
        ],
        bullets: [
          'Clash Verge Rev（综合首选）：基于 Mihomo 内核，界面现代清晰，支持一键导入 Clash 订阅、可视化分流与 TUN 模式',
          'v2rayN（多内核进阶首选）：支持 Xray 与 sing-box 双内核切换，兼容通用分享链接与订阅，轻量稳定',
          '安全下载原则：务必通过对应项目的官方 GitHub Releases 页面下载安装包，避开搜索引擎广告里的仿冒下载站',
        ],
      },
      {
        heading: '系统代理模式 vs TUN 模式怎么选？',
        body: [
          'Windows 新手最常遇到的问题是“浏览器能打开海外网站，但命令行（Git/PowerShell/Python）或桌面客户端连不上”。这通常是因为只开启了系统代理，而部分程序不遵循 Windows 系统代理设置。',
        ],
        bullets: [
          '系统代理模式：开启最简单、无需管理员权限，适合绝大多数浏览器与常规办公软件',
          'TUN 虚拟网卡模式：在系统底层接管所有应用流量，彻底解决终端、游戏、桌面客户端不走代理的问题',
          '开启 TUN 模式前，通常需要在 Clash Verge Rev 中先安装 Service Mode（服务模式）或以管理员身份运行',
        ],
      },
      {
        heading: 'Windows 日常使用避坑清单',
        body: [
          'Windows 系统网络环境相对复杂，以下几项小设置能帮你避开 80% 的莫名断网问题。',
        ],
        bullets: [
          '不要同时开启两个代理软件，也不要在开启代理软件的同时在浏览器里启用冲突的代理插件',
          '关闭代理软件前，尽量先关闭“系统代理”开关，避免异常退出导致系统残留无效代理端口而无法上网',
          '将客户端目录加入 Windows Defender 排除项仅限确认来自官方 Releases 的安装包，切勿信任不明来源程序',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 百科', href: '/clients/clash-verge-rev/' },
      { label: 'v2rayN 百科', href: '/clients/v2rayn/' },
      { label: 'Clash Verge Rev 使用指南', href: '/articles/clash-verge-rev-guide/' },
      { label: '连接故障排查中心', href: '/troubleshooting/' },
    ],
    faq: [
      {
        question: 'Clash for Windows 还能继续用吗？',
        answer: '不建议继续使用。它已停止更新多年，既不支持 SS-2022、VLESS Reality 等新协议，也无法获得安全补丁，建议尽快迁移到 Clash Verge Rev。',
      },
      {
        question: '关掉代理软件后，为什么国内网站也打不开了？',
        answer: '这是因为异常退出时 Windows 系统代理设置未被自动还原。打开“设置 → 网络和 Internet → 代理”，关闭“使用代理服务器”即可恢复正常。',
      },
      {
        question: 'Windows 上用 Git 或 npm 拉取代码很慢怎么办？',
        answer: '最省心的办法是在 Clash Verge Rev 中开启 TUN 模式；或者在终端中手动设置 HTTP_PROXY / HTTPS_PROXY 指向客户端本地混合端口。',
      },
    ],
  },
  {
    slug: 'platforms/macos',
    eyebrow: 'MACOS GUIDE',
    title: 'Mac / macOS 机场与客户端使用指南',
    description: '适配 Apple Silicon（M 系列）与 Intel Mac 的客户端推荐，包含 Clash Verge Rev、Stash 与 sing-box。',
    parentLabel: '客户端百科',
    parentHref: '/clients/',
    sections: [
      {
        heading: 'macOS 客户端选型建议',
        body: [
          'macOS 平台既有完全免费的开源方案，也有深度融入苹果生态的付费买断软件。下载前请先点击屏幕左上角苹果图标 →“关于本机”，确认自己的芯片是 Apple Silicon（M1/M2/M3/M4）还是 Intel。',
        ],
        bullets: [
          'Clash Verge Rev（免费首选）：开源免费，原生适配 Apple Silicon 与 Intel，支持 Mihomo 内核与 TUN 模式',
          'Stash（苹果生态首选）：付费软件，与 iOS/iPadOS 完整兼容 Clash 规则，支持 iCloud 配置同步',
          'sing-box（极客与原生体验）：官方提供 macOS 客户端，资源占用极低，适合偏好原生轻量化工具的用户',
        ],
      },
      {
        heading: '安装开源客户端时的 macOS 权限提示处理',
        body: [
          '部分开源客户端未向苹果支付年度开发者签名费，首次打开时 macOS 可能会弹出“无法验证开发者”或“文件已损坏”提示。',
        ],
        bullets: [
          '务必先确认安装包来自官方 GitHub Releases，核对芯片架构（aarch64/arm64 对应 M 芯片，x64 对应 Intel）',
          '在“系统设置 → 隐私与安全性”底部点击“仍要打开”即可放行未公证的官方开源应用',
          '开启 TUN 增强模式时，按提示输入管理员密码授权安装系统网络扩展或辅助服务',
        ],
      },
      {
        heading: 'Mac 开发者终端与多网络环境优化',
        body: [
          '许多 macOS 用户同时使用 Homebrew、Git、Docker 和各类 IDE，合理配置分流与终端代理能大幅提升工作效率。',
        ],
        bullets: [
          '日常开发建议直接开启 TUN 模式，省去在每个终端窗口反复配置代理环境变量的麻烦',
          '使用规则模式（Rule）而非全局模式（Global），确保国内云盘、微信、企业协作软件直连不绕路',
          '若使用多台苹果设备（Mac + iPhone + iPad），保持统一的分流规则习惯能减少排查成本',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 百科', href: '/clients/clash-verge-rev/' },
      { label: 'Stash 百科', href: '/clients/stash/' },
      { label: 'sing-box 百科', href: '/clients/sing-box/' },
      { label: 'iOS 客户端使用指南', href: '/platforms/ios/' },
    ],
    faq: [
      {
        question: 'M 系列芯片的 Mac 下载错了 Intel 版本会怎样？',
        answer: '虽然可能通过 Rosetta 2 转译运行，但性能与功耗表现不如原生版本，且部分内核扩展可能异常。M1/M2/M3/M4 芯片务必下载 arm64 / aarch64 版本。',
      },
      {
        question: 'macOS 上 Clash Verge Rev 和 Stash 怎么选？',
        answer: '追求免费开源且功能全面，选 Clash Verge Rev；如果已经在 iPhone 上购买了 Stash 且希望通过 iCloud 自动同步配置与规则，选 Stash 更省心。',
      },
      {
        question: 'Mac 合盖休眠唤醒后，网络偶尔卡住怎么办？',
        answer: '这是网络接口切换后旧连接未及时重置导致的，通常只需在客户端内重新切换一次节点或重启一下代理开关即可恢复。',
      },
    ],
  },
  {
    slug: 'platforms/android',
    eyebrow: 'ANDROID GUIDE',
    title: 'Android 安卓机场与客户端使用指南',
    description: '面向安卓手机的客户端推荐与分应用代理配置，重点介绍 v2rayNG 与 sing-box。',
    parentLabel: '客户端百科',
    parentHref: '/clients/',
    sections: [
      {
        heading: 'Android 首选客户端方案',
        body: [
          '安卓生态开放度高，主流开源客户端均完全免费。下载 APK 时请优先选择官方 GitHub Releases，并注意匹配手机 CPU 架构（近几年主流安卓手机几乎全部为 arm64-v8a）。',
        ],
        bullets: [
          'v2rayNG（通用首选）：体积小巧、省电稳定，支持 VLESS Reality、VMess、Trojan、SS 与通用订阅链接',
          'sing-box for Android（SFA，现代内核首选）：官方出品，支持最全的新一代协议与灵活路由规则',
          '安全提示：切勿在第三方应用商店或未知网盘下载改包客户端，避免隐私与订阅链接泄露',
        ],
      },
      {
        heading: '分应用代理：省流量又不影响国内 App',
        body: [
          '安卓客户端的一大优势是原生支持极其精细的“分应用代理（Per-App Proxy）”。合理配置分应用代理，既能让国内视频、网银、导航与外卖软件完全直连，又能避免不必要的套餐流量消耗。',
        ],
        bullets: [
          '白名单模式（仅代理指定应用）：适合只需要少数海外 App（如浏览器、AI 工具、社媒）走代理的用户',
          '黑名单模式（绕过指定应用）：把国内高频大流量 App（微信、抖音、B站、网银、游戏）加入绕过列表',
          '搭配客户端内置的绕过局域网与大陆地址（GeoIP/GeoSite）规则，双重保障不误扣流量',
        ],
      },
      {
        heading: '安卓后台保活与耗电优化建议',
        body: [
          '国产安卓定制系统（如 MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等）对后台进程管理较严格，如果发现锁屏几分钟后代理自动断开，通常只需调整电池策略即可。',
        ],
        bullets: [
          '在系统应用管理中将客户端的电池策略设为“无限制”或“允许后台高耗电”',
          '在多任务视图中锁定客户端卡片，防止一键清理内存时被误杀',
          '开启系统自带的“始终开启的 VPN”选项（如需长期挂机），但注意不要开启“阻断未经 VPN 的连接”以免断连时彻底断网',
        ],
      },
    ],
    relatedLinks: [
      { label: 'v2rayNG 百科', href: '/clients/v2rayng/' },
      { label: 'sing-box 百科', href: '/clients/sing-box/' },
      { label: 'v2rayNG 安卓使用指南', href: '/articles/v2rayng-android-guide/' },
      { label: '连接故障排查中心', href: '/troubleshooting/' },
    ],
    faq: [
      {
        question: '安卓下载 APK 时，arm64-v8a、armeabi-v7a、universal 选哪个？',
        answer: '绝大多数近五年发布的安卓手机都选 arm64-v8a；如果实在不确定设备架构，可以选择 universal（通用包），只是安装包体积会稍大一些。',
      },
      {
        question: '为什么开了代理后，国内银行 App 或打车软件加载很慢？',
        answer: '因为部分国内 App 对代理环境敏感或走代理绕路了。在客户端中开启“绕过大陆地址”并将这些国内 App 加入分应用代理绕过列表即可解决。',
      },
      {
        question: 'v2rayNG 导入机场的 Clash 订阅链接为什么报错？',
        answer: '因为 v2rayNG 默认读取通用订阅格式（Base64 节点列表），而不直接解析 Clash YAML 配置文件。请在机场后台复制“通用订阅 / V2Ray 订阅”链接导入。',
      },
    ],
  },
  {
    slug: 'platforms/ios',
    eyebrow: 'IOS / IPHONE GUIDE',
    title: 'iOS / iPhone 机场与客户端使用指南',
    description: 'iPhone 与 iPad 代理客户端完整指南：Shadowrocket（小火箭）、Quantumult X 与 Stash 正版获取与对比。',
    parentLabel: '客户端百科',
    parentHref: '/clients/',
    sections: [
      {
        heading: 'iOS 主流正版客户端对比与选型',
        body: [
          '由于苹果 App Store 区域政策，iPhone 和 iPad 上的主流代理客户端均需通过非中国大陆地区的 App Store 获取，且多为一次性买断付费软件。',
        ],
        bullets: [
          'Shadowrocket（小火箭，综合首选）：价格亲民、协议支持极全（SS/SS-2022/Trojan/VLESS Reality/Hysteria2），新手上手门槛最低',
          'Stash（Clash 生态首选）：完整兼容 Clash/Mihomo 配置文件，支持 iPhone/iPad/Mac 间通过 iCloud 同步配置',
          'Quantumult X（进阶折腾首选）：规则引擎与脚本复写能力极强，适合有自定义分流与脚本需求的进阶用户',
          'sing-box（SFI）：官方免费上架非国区 App Store，适合熟悉 sing-box JSON 配置的用户',
        ],
      },
      {
        heading: '非国区 Apple ID 安全使用铁律',
        body: [
          '获取正版 iOS 客户端时，账号安全是第一红线。每年都有大量用户因错误登录来历不明的共享 Apple ID 导致手机被远程锁机。',
        ],
        bullets: [
          '强烈建议自己注册并长期持有个人专属的非国区 Apple ID，通过正规礼品卡充值购买正版应用',
          '无论何时，只允许在 App Store 应用内切换登录非国区账号，绝对不要在“系统设置 → Apple ID / iCloud”中登录任何陌生共享账号',
          '警惕 App Store 中名字相似的高仿山寨软件（如仿冒小火箭图标的付费订阅陷阱），下载前务必核对开发者名称',
        ],
      },
      {
        heading: 'iPhone 日常配置与省电技巧',
        body: [
          'iOS 系统对 VPN 扩展内存有严格限制，精简规则与合理设置连接模式能显著减少断连和发热。',
        ],
        bullets: [
          '路由模式优先选择“配置（规则分流）”，避免长期使用“代理（全局）”导致国内 App 绕路与流量暴增',
          '不要在低内存老款 iPhone 上堆砌过多超大规模外部规则集，以免触发 iOS 网络扩展内存上限而被系统自动重启',
          '订阅更新失败时，可先关闭代理或切换至蜂窝网络再点击更新订阅',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Shadowrocket 小火箭百科', href: '/clients/shadowrocket/' },
      { label: 'Quantumult X 百科', href: '/clients/quantumult-x/' },
      { label: 'Stash 百科', href: '/clients/stash/' },
      { label: 'Quantumult X 与 Stash 对比', href: '/articles/quantumult-x-vs-stash/' },
    ],
    faq: [
      {
        question: '新手买 iOS 客户端，Shadowrocket、Stash 和 Quantumult X 选哪个？',
        answer: '90% 的普通用户直接选 Shadowrocket（小火箭）即可，价格最低且兼容绝大多数机场订阅；如果你电脑端深度使用 Clash 规则并希望苹果全家桶同步，可选 Stash。',
      },
      {
        question: '下载完软件后切回自己的国区 Apple ID，软件还能正常用吗？',
        answer: '可以正常使用。只有在后续软件需要更新版本时，才需要临时在 App Store 切回购买该软件的账号点击更新。',
      },
      {
        question: '为什么 iPhone 锁屏一段时间后，小火箭自动断开了？',
        answer: 'iOS 会在设备休眠时自动挂起部分后台网络连接以省电。可在客户端设置中开启“按需连接（On Demand）”功能，解锁亮屏或发起网络请求时会自动无缝重连。',
      },
    ],
  },
  {
    slug: 'troubleshooting',
    eyebrow: 'TROUBLESHOOTING',
    title: '机场订阅与连接故障排查中心',
    description: '快速解决订阅更新失败、全部节点超时、浏览器正常但终端连不上以及 DNS 污染等常见问题。',
    parentLabel: '使用教程',
    parentHref: '/guides/',
    sections: [
      {
        heading: '五步标准排查顺序',
        body: [
          '遇到无法上网、全部节点超时或订阅拉取失败时，不要急着重装系统或反复重装软件。按照“账号状态 → 本地时间 → 订阅格式 → 代理冲突 → 传输模式”的五步顺序排查，能解决 90% 以上的常见故障。',
        ],
        bullets: [
          '1. 核对套餐状态：登录机场官网确认套餐未到期、月度流量未耗尽、未触发并发设备数超限',
          '2. 核对系统时间：开启电脑或手机的“自动设置日期和时间”，时间偏差超过 1 分钟会导致 VMess/SS-2022/TLS 认证失败',
          '3. 更新并核对订阅：重新拉取订阅链接，确认客户端与订阅格式匹配（Clash 用 YAML，v2rayNG 用通用订阅）',
          '4. 排查代理冲突：检查是否同时运行了多个代理软件，或浏览器安装了 SwitchyOmega 等冲突代理插件',
          '5. 切换连接模式：浏览器正常但终端、Git 或特定桌面 App 无法代理时，尝试开启 TUN 模式',
        ],
      },
      {
        heading: '订阅更新失败的常见原因与解法',
        body: [
          '“订阅拉取失败”往往不是节点本身挂了，而是订阅域名在当前本地网络下被干扰，或者服务商更换了新的订阅地址。',
        ],
        bullets: [
          '先尝试开启代理后再点“更新订阅”，或反过来关闭代理用手机 4G/5G 热点拉取一次',
          '登录服务商官网或公告频道，确认是否需要点击“重置订阅链接”或更换备用订阅域名',
          '核对客户端版本是否过旧，已停更的旧客户端（如 Clash for Windows）可能无法解析新协议字段而报错',
        ],
      },
      {
        heading: '能测出延迟但打不开网页怎么办？',
        body: [
          '很多用户看到节点显示绿色延迟（如 80ms），但打开浏览器却一直转圈或提示无法访问，这通常与 DNS 配置、规则模式或浏览器缓存有关。',
        ],
        bullets: [
          '检查是否误选了“直连（Direct）”模式，正常应保持在“规则（Rule）”模式',
          '关闭浏览器里的安全 DNS（DoH）冲突设置，或暂时关闭第三方杀毒软件的 HTTPS 扫描功能',
          '查看客户端日志（Logs）页面，如果出现大量 timeout 或 EOF，尝试切换到同地区其他入口节点',
        ],
      },
    ],
    relatedLinks: [
      { label: '深度文章：订阅与连接失败排查', href: '/articles/subscription-connection-troubleshooting/' },
      { label: 'Windows 客户端指南', href: '/platforms/windows/' },
      { label: 'Android 客户端指南', href: '/platforms/android/' },
      { label: 'iOS 客户端指南', href: '/platforms/ios/' },
    ],
    faq: [
      {
        question: '为什么全部节点都显示 Timeout（超时），但别人用同一家机场正常？',
        answer: '优先检查三件事：本地设备系统时间是否准确、订阅链接是否长期未更新导致入口 IP 已变更、本地是否同时开了其他 VPN/加速器或校园网/公司防火墙拦截。',
      },
      {
        question: '浏览器能打开 Google，但命令行（Git / curl / Python）一直连接超时怎么办？',
        answer: '因为命令行工具默认不读取系统代理。最简单的解决办法是在 Clash Verge Rev 或 v2rayN 中开启 TUN 虚拟网卡模式，或在终端中手动配置代理环境变量。',
      },
      {
        question: '为什么开了代理后连国内网站（如微信、淘宝）也打不开了？',
        answer: '检查是否把代理模式切到了“全局（Global）”，或者客户端规则文件损坏。切换回“规则（Rule）”模式并重新更新一次订阅即可恢复。',
      },
    ],
  },
  {
    slug: 'about',
    eyebrow: 'ABOUT TIZI.',
    title: '关于梯子研究所（TIZI.）',
    description: '梯子研究所是面向中文用户的独立网络选择指南、机场品牌数据库与客户端百科平台。',
    sections: [
      {
        heading: '我们的定位与初衷',
        body: [
          '梯子研究所（tizifanqiang.online）致力于用清晰、克制、可核验的方式整理网络代理、线路架构、IP 属性与多平台客户端知识。',
          '中文互联网上的同类内容长期充斥着夸大宣传、过时软件推荐与毫无依据的“满分榜单”。我们希望建立一个信息结构透明、不制造焦虑、尊重技术事实的独立参考站点。',
        ],
        bullets: [
          '独立内容媒体：我们不是任何机场品牌的官方站点，也不代表任何单一服务商立场',
          '结构化知识库：覆盖线路架构、IP 分类、代理协议、多平台客户端与故障排查全链路',
          '持续更新维护：及时标注已停更客户端（如 Clash for Windows、SSR）并给出安全替代方案',
        ],
      },
      {
        heading: '本站涵盖的五大内容板块',
        body: [
          '为了方便不同经验层级的读者快速找到所需信息，我们将全站内容划分为五个清晰板块：',
        ],
        bullets: [
          '选购与对比指南：性价比、稳定性判断、计费周期风险边界与高频方案横向对比',
          '品牌与套餐档案：按统一字段规范整理的公开资料核验档案与价格矩阵',
          '网络与 IP 百科：中转、BGP、直连、原生 IP、家宽 IP 与住宅 IP 的原理解析',
          '协议与客户端百科：覆盖 Windows、macOS、Android、iOS 主流开源与正版客户端指南',
          '故障排查中心：面向新手与开发者的标准化排障手册',
        ],
      },
      {
        heading: '我们的内容边界',
        body: [
          '本站仅提供公开技术科普、客户端使用说明与结构化信息整理，不直接运营、销售或代理任何网络接入服务，也不提供第三方账号的客服与售后支持。',
        ],
        bullets: [
          '绝不虚构不存在的机场品牌、套餐价格、优惠码或测速截图',
          '绝不提供破解版软件下载或引导用户使用来历不明的共享 iCloud 账号',
          '欢迎读者随时通过编辑部邮箱反馈过时信息与技术勘误',
        ],
      },
    ],
    relatedLinks: [
      { label: '编辑原则', href: '/editorial-policy/' },
      { label: '评测方法论', href: '/methodology/' },
      { label: '推广合作说明', href: '/disclosure/' },
    ],
  },
  {
    slug: 'editorial-policy',
    eyebrow: 'EDITORIAL POLICY',
    title: '编辑原则与内容核验标准',
    description: '公开梯子研究所的内容生产规范、事实核验要求、草稿隔离制度与更新机制。',
    sections: [
      {
        heading: '四项核心编辑底线',
        body: [
          '为确保内容长期可信度，梯子研究所的所有文章、专题页、客户端百科与品牌档案在发布前均须严格遵守以下四项底线：',
        ],
        bullets: [
          '零虚构原则：绝不虚构机场品牌、套餐价格、优惠码、节点数量或测速数据；缺乏核验来源的字段统一标注“暂未核验”',
          '信息来源分层：明确区分“服务商公开说明”“本站独立核验”与“第三方社区反馈”，不将商家宣传冒充实测结论',
          '安全与时效优先：对已停止维护的客户端（如 Clash for Windows）和过时协议（如 SSR）明确标注停更状态并提供替代建议',
          '可追溯更新：所有核心内容保留核验与更新记录，发现资料过时或变动时及时修正',
        ],
      },
      {
        heading: '品牌档案的草稿隔离制度',
        body: [
          '网络服务商的套餐、线路与可用性变化极快。为了避免把未经核实的二手传闻发布给读者，本站对品牌档案实行严格的草稿隔离机制。',
        ],
        bullets: [
          '未完成基础公开信息核验的品牌仅保存在内部草稿模板中，不进入公开站点索引',
          '同一套餐若存在重复采集记录，自动去重但完整保留不同计费周期与版本差异',
          '若已收录品牌出现长期失联、停止运营或重大风险，将第一时间在档案页添加醒目警示',
        ],
      },
      {
        heading: '纠错与勘误响应机制',
        body: [
          '技术生态与服务商政策持续演进，即便经过核验的内容也可能随时间推移而出现偏差。我们把读者勘误视为内容质量体系的重要组成部分。',
        ],
        bullets: [
          '任何读者均可通过编辑部邮箱指出技术表述误差、官方链接变更或套餐变动',
          '收到勘误线索后，编辑团队会对照官方仓库、公开文档或服务商公告进行复核并更新页面',
          '重大安全风险提示（如仿冒下载站、客户端漏洞）将优先处理并置顶标注',
        ],
      },
    ],
    relatedLinks: [
      { label: '评测方法论', href: '/methodology/' },
      { label: '推广合作说明', href: '/disclosure/' },
    ],
  },
  {
    slug: 'methodology',
    eyebrow: 'METHODOLOGY',
    title: '评测与榜单评选方法论',
    description: '详细说明梯子研究所如何核验品牌档案、评估线路架构、记录客户端兼容性以及维护推荐顺序。',
    sections: [
      {
        heading: '我们如何评估一家机场品牌',
        body: [
          '我们拒绝毫无透明依据的“9.9 分”主观打分，转而围绕套餐透明度、线路架构、客户端兼容、IP 属性与核验时效五个可核查维度建立结构化档案。',
        ],
        bullets: [
          '套餐与计费透明度：核对月付/季付/年付/按量包价格、节点倍率、重置机制与并发限制是否清晰公开',
          '线路与架构特征：区分普通直连、国内中转、多线 BGP 与 IPLC/IEPL 专线，评估其与定价是否匹配',
          '协议与客户端兼容：核查是否支持 Mihomo、sing-box、Xray、Shadowrocket 等主流现代客户端',
          '风控与适用边界：明确指出适合的场景（如轻度办公、流媒体、开发）与明确不适合的场景',
        ],
      },
      {
        heading: '排序与推荐逻辑说明',
        body: [
          '没有任何一款服务适合所有用户。本站的推荐与分类筛选始终以“使用场景匹配度”为核心，而非单一维度的“最强排名”。',
        ],
        bullets: [
          '预算敏感与轻度用户：优先权重放在单位有效流量成本、1x 倍率透明度与月付灵活性',
          '办公与晚高峰刚需用户：优先权重放在多入口冗余、三网 BGP/中转架构与运维公告透明度',
          '不因商业推广关系掩盖已知短板，也不对未核验项目进行强行推荐',
        ],
      },
      {
        heading: '为什么不展示单次极限测速图？',
        body: [
          '单次测速截图极易受到测试时间（如凌晨空闲时段）、本地千兆宽带与特定测试节点的偶然性影响，对普通用户的晚高峰真实体验参考价值有限。',
        ],
        bullets: [
          '相比单次峰值速度，我们更关注线路底层架构、晚高峰丢包特征与长期运维记录',
          '鼓励读者先理解自身宽带运营商与流量需求，再通过月付进行本地实际验证',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看梯子推荐排行榜', href: '/rankings/' },
      { label: '编辑原则与核验标准', href: '/editorial-policy/' },
      { label: '机场品牌评测档案', href: '/reviews/' },
    ],
  },
  {
    slug: 'disclosure',
    eyebrow: 'AFFILIATE DISCLOSURE',
    title: '推广合作与联盟链接说明',
    description: '透明披露本站推广链接标注规则、独立编辑立场与商业化边界。',
    sections: [
      {
        heading: '推广链接标注原则',
        body: [
          '本站部分指向第三方机场品牌的注册入口包含推广链接（在 HTML 属性中统一标记为 rel="nofollow sponsored noopener noreferrer"）。当读者通过此类链接注册并消费时，本站可能会获得一定比例的推广佣金。',
          '这部分收入用于覆盖本站的域名、服务器托管、内容维护与持续核验成本，不会向读者额外增加任何购买费用。',
        ],
        bullets: [
          '所有商业推广链接均严格遵循搜索引擎规范添加 sponsored 标识',
          '读者完全可以自行搜索或通过其他渠道访问对应服务商，本站不强制通过推广链接注册',
        ],
      },
      {
        heading: '独立编辑立场与商业化边界',
        body: [
          '透明披露商业模式是建立长期信任的前提。我们明确划定以下商业化红线，确保内容判断不受佣金比例左右：',
        ],
        bullets: [
          '无推广链接的品牌同样可以在本站建立完整档案，不会因为没有佣金而被排斥或贬低',
          '绝不冒充任何第三方机场的官方客服、官方网站或官方代理',
          '绝不因商业合作隐瞒已知的线路劣化、高倍率陷阱、停运风险或虚构测试结论',
          '绝不接受付费删改客观短板或直接发布未经核验的商家软文',
        ],
      },
      {
        heading: '读者权益与理性消费提示',
        body: [
          '虚拟网络服务具有较强的时效性与不确定性。无论是否通过本站链接前往第三方平台，我们都建议读者保持理性消费习惯。',
        ],
        bullets: [
          '首次体验第三方服务商时，优先选择月付或小额流量包，切忌盲目大额预付多年套餐',
          '下单前仔细阅读目标服务商的官网条款、流量重置规则与退款政策',
        ],
      },
    ],
    relatedLinks: [
      { label: '编辑原则', href: '/editorial-policy/' },
      { label: '评测方法论', href: '/methodology/' },
      { label: '关于梯子研究所', href: '/about/' },
    ],
  },
  {
    slug: 'privacy',
    eyebrow: 'PRIVACY POLICY',
    title: '隐私政策',
    description: '说明梯子研究所（tizifanqiang.online）对访问日志、静态搜索与外部链接的隐私处理方式。',
    sections: [
      {
        heading: '数据最小化原则',
        body: [
          '梯子研究所（tizifanqiang.online）是一个纯静态生成的知识与信息参考网站。我们坚持数据最小化原则，不要求读者注册账号，不设置评论登录墙，也不主动收集任何个人身份敏感信息。',
        ],
        bullets: [
          '无用户账号系统：浏览全站指南、品牌档案与客户端百科均无需登录或提交手机号、邮箱',
          '本地静态搜索：站内搜索功能基于 Pagefind 在用户浏览器本地加载静态索引完成，不向后端数据库上报个人搜索画像',
          '无侵入式追踪：不出售用户数据，不植入恶意第三方脚本',
        ],
      },
      {
        heading: '基础服务器访问日志与缓存',
        body: [
          '与互联网上绝大多数静态网站一样，托管基础设施或 CDN 节点在响应网页请求时，可能会按标准安全运维需要记录匿名化的基础访问日志（如请求路径、时间戳、浏览器 User-Agent 等），仅用于防御恶意攻击与保障站点可用性。',
        ],
        bullets: [
          '浏览器本地存储（如主题偏好等）仅保存在你自己的设备本地',
          '我们不会利用基础访问日志对个人身份进行反向识别',
        ],
      },
      {
        heading: '外部第三方链接说明',
        body: [
          '本站文章与百科中包含指向 GitHub 开源项目仓库、客户端官网或第三方服务商的外部链接。一旦你点击这些链接离开 tizifanqiang.online，目标网站的隐私实践将不受本政策约束。',
        ],
        bullets: [
          '在访问第三方网站或注册第三方服务前，请自行查阅该网站的隐私政策与服务条款',
          '如对本隐私政策有疑问，可通过联系我们页面的编辑部邮箱与我们沟通',
        ],
      },
    ],
    relatedLinks: [
      { label: '使用条款与免责声明', href: '/terms/' },
      { label: '推广合作说明', href: '/disclosure/' },
    ],
  },
  {
    slug: 'terms',
    eyebrow: 'TERMS OF USE',
    title: '使用条款与免责声明',
    description: '使用梯子研究所网站内容前请阅读本使用条款与信息参考声明。',
    sections: [
      {
        heading: '信息参考与时效性声明',
        body: [
          '梯子研究所（tizifanqiang.online）提供的所有教程、协议百科、客户端指南与品牌档案均仅作技术科普与信息参考用途。',
          '第三方服务商的套餐价格、节点线路、可用性与服务政策可能随时发生变化。尽管我们尽力保持资料核验与更新，仍请以各服务商官网最新公告为准。',
        ],
        bullets: [
          '本站不对任何第三方服务的长期稳定性、可用性或商业信用提供担保',
          '因使用第三方服务产生的交易纠纷、账号异常或资金损失，请直接与对应服务商协商处理',
        ],
      },
      {
        heading: '合法合规使用提示',
        body: [
          '网络代理与加密传输工具本身属于中性网络技术，广泛用于跨区域研发协作、学术资料检索与网络通信安全学习。',
        ],
        bullets: [
          '请读者在了解和使用任何网络工具与服务时，自觉遵守所在国家或地区的法律法规',
          '不得将本站介绍的任何技术知识用于非法用途或侵害他人合法权益的行为',
        ],
      },
      {
        heading: '知识产权与内容引用',
        body: [
          '本站原创整理的结构化文案、排版设计与编辑内容受相关著作权法保护；文中提及的开源客户端名称、商标及项目版权均归其各自原作者与组织所有。',
        ],
        bullets: [
          '欢迎以注明出处并附带原链接的方式合理引用本站技术科普内容',
          '未经授权不得整站镜像抓取或冒用“梯子研究所”名义进行商业推广',
        ],
      },
    ],
    relatedLinks: [
      { label: '隐私政策', href: '/privacy/' },
      { label: '编辑原则', href: '/editorial-policy/' },
    ],
  },
];
