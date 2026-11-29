---
title: "Clash 客户端完整百科：从原版停更到 Clash Verge Rev 与 Mihomo 生态"
description: "厘清 Clash 原版内核、Clash for Windows、Clash Verge、Clash Verge Rev、Clash Meta 与 Mihomo 之间的演变关系。"
summary: "“Clash”如今不再指单一软件，而是一整套以 YAML 规则分流为核心的生态。原版内核与 CFW 已停更，当前桌面主力是内置 Mihomo 内核的 Clash Verge Rev。"
category: "客户端百科"
tags: ["Clash", "Clash Verge Rev", "Mihomo", "客户端"]
primaryKeyword: "Clash 客户端"
publishedAt: 2026-11-29
updatedAt: 2026-11-29
featured: true
coverVariant: "clients"
faq:
  - question: "Clash for Windows 停更后应该换什么？"
    answer: "Windows 与 macOS 用户建议直接迁移至开源活跃维护的 Clash Verge Rev，它内置 Mihomo 内核且完全兼容标准 Clash 订阅。"
  - question: "Clash、Clash Meta 和 Mihomo 是三个不同的软件吗？"
    answer: "它们都是底层的命令行代理内核，属于同一条演进脉络。原版 Clash 停更后，社区分支 Clash Meta 承接了主要开发，并随后正式更名为 Mihomo。现在绝大多数现代 Clash 图形客户端底层运行的都是 Mihomo 内核。"
  - question: "为什么我从搜索引擎下载的“Clash 官网”安装包会有风险？"
    answer: "Clash 生态是完全开源分散的，并不存在一个统管所有平台的单一中文商业官网。搜索引擎前排常混杂大量仿冒网站，可能捆绑推广软件甚至篡改后的木马程序。下载任何 Clash 客户端都应以对应的 GitHub Releases 官方仓库为准。"
  - question: "原版 Clash 的订阅链接还能在 Clash Verge Rev 里直接用吗？"
    answer: "可以。Mihomo 内核向下兼容绝大多数标准 Clash YAML 订阅配置，同时还额外支持 VLESS Reality、Hysteria2、TUIC 与 Shadowsocks 2022 等新协议。极少数使用了已废弃旧语法的配置，通常只需开启客户端的兼容选项或更新订阅即可。"
  - question: "苹果 iOS 端也有免费的官方 Clash 客户端吗？"
    answer: "苹果 iOS 端由于 App Store 审核与生态特点，并没有直接叫“Clash”的免费官方应用。iOS 用户若希望获得原生完整的 Clash YAML 规则分流体验，主流选择是 Stash（付费应用），或者使用同样兼容多协议的 Shadowrocket。"
sources:
  - title: "Clash 客户端条目"
    url: "https://tizifanqiang.online/clients/clash/"
    type: "official_docs"
relatedSlugs:
  - "clash-verge-rev-guide"
  - "clash-meta-vs-mihomo"
---

## 核心结论：“Clash”如今代表一整套分流生态，而非单一软件

对于刚接触代理工具的新手来说，最容易感到困惑的事情莫过于：明明只想下载一个“Clash”，结果搜出来十几个名字高度相似的软件——Clash、Clash for Windows、ClashX、Clash Verge、Clash Verge Rev、Clash Meta、Mihomo、Stash……它们到底谁是正版？谁已经停更？今天到底该装哪一个？

直接给出最清晰的结论：**“Clash”在今天已经不再指代某一款单独的软件，而是指代一整套以 YAML 配置文件与规则分流为核心的开源代理生态。** 原版 Clash 内核以及曾经最流行的桌面端 Clash for Windows（CFW）早已停止维护并删库；当前承接整个生态的核心引擎是社区开源内核 **[Mihomo](/clients/mihomo/)**（原名 Clash Meta），而桌面端（Windows / macOS / Linux）最推荐的活跃图形客户端是内置 Mihomo 内核的 **[Clash Verge Rev](/clients/clash-verge-rev/)**。

理清“底层内核（Core）”与“图形外壳（GUI）”的分工，你就能在三分钟内彻底看懂整个 Clash 家族的来龙去脉。

---

## 一、一张表分清 Clash 家族所有核心名称

为了避免概念混淆，下表按“内核”与“图形客户端”两类，系统梳理了目前最常被提及的 Clash 家族成员及其维护状态与选用建议：

| 名称 | 角色定位 | 适用平台 | 维护状态 | 当前建议 | 详情档案 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Clash](/clients/clash/) | 原版开源代理内核（Go 语言） | 跨平台（CLI） | **已停止维护** | 仅作历史参考，请全面转向 Mihomo | [Clash 档案](/clients/clash/) |
| [Clash Meta](/clients/clash-meta/) / [Mihomo](/clients/mihomo/) | 社区延续开源代理内核 | 跨平台（CLI） | **活跃维护** | **现代 Clash 生态的事实标准引擎** | [Mihomo 档案](/clients/mihomo/) |
| [Clash for Windows](/clients/clash-for-windows/) | 早期 Electron 桌面客户端 | Windows / macOS / Linux | **已停止维护** | 请卸载旧版，避免协议不兼容与安全隐患 | [CFW 档案](/clients/clash-for-windows/) |
| [Clash Verge](/clients/clash-verge/) | 原版 Tauri 轻量桌面端 | Windows / macOS / Linux | **已停止维护** | 已被社区分支全面取代，建议升级 | [Clash Verge 档案](/clients/clash-verge/) |
| [Clash Verge Rev](/clients/clash-verge-rev/) | 社区延续 Tauri 桌面端 | Windows / macOS / Linux | **活跃维护** | **当前全平台桌面端主力首选** | [Clash Verge Rev 档案](/clients/clash-verge-rev/) |
| [Stash](/clients/stash/) | 苹果生态原生 Clash 客户端 | iOS / iPadOS / macOS / tvOS | **活跃维护** | 苹果端最贴近原生 Clash 规则体验的商业应用 | [Stash 档案](/clients/stash/) |

---

## 二、先懂架构：什么是“内核”，什么是“图形客户端”？

很多新手之所以觉得 Clash 家族乱，是因为把“发动机”和“汽车外壳”混为一谈。在现代代理软件的设计中，几乎所有主流工具都采用**前后端分离（GUI + Core）**的架构：

1. **底层代理内核（Core）**：它是一个没有界面的命令行程序，负责所有真正繁重且底层的网络工作——包括读取 YAML 配置文件、建立加密隧道（支持 SS、VMess、VLESS、Trojan、Hysteria2 等协议）、执行 DNS 解析、根据域名与 IP 规则决定哪条流量直连、哪条流量走代理，以及接管系统的 TUN 虚拟网卡流量。**原版 Clash** 和如今的 **Mihomo** 都是内核。
2. **图形用户界面（GUI Client）**：它是包在内核外面的一层可视化操作壳子。它本身通常不直接处理加密数据包，而是通过本地 API 控制后台运行的内核，为用户提供“导入订阅链接”“点击切换节点”“查看实时流量图表”“一键开关系统代理与开机自启”等便捷功能。**Clash for Windows** 和 **Clash Verge Rev** 都是图形客户端。

理解了这层关系，你就能立刻明白两件重要的事：
- **决定你能不能连上最新协议（如 VLESS Reality 或 Hysteria2）的，是内核，而不是界面。** 这就是为什么很多老旧客户端界面还能打开，却无法解析新订阅。
- **只要底层同样运行 Mihomo 内核，不同桌面客户端的代理性能、分流逻辑和订阅兼容性几乎是完全一致的**，它们之间的主要差异体现在界面美观度、内存占用、更新频率以及覆写（Merge/Script）等附加功能的易用性上。

---

## 三、演进编年史：从原版崛起、全网停更到 Mihomo 新时代

回顾 Clash 生态的发展历程，大致可以分为三个关键阶段：

### 第一阶段：原版 Clash 与规则分流范式的确立
在 Clash 出现之前，许多传统代理工具的分流能力非常有限，往往只能做到粗粒度的“全局代理”或基于简单 PAC 脚本的网页分流。原版 Clash 凭借 Go 语言优异的跨平台并发性能，以及清晰可读的 **YAML 声明式规则配置**（支持 `DOMAIN-SUFFIX`、`GEOIP`、`RULE-SET`、策略组自动测速 `url-test` 与故障转移 `fallback`），迅速统一了中高端用户与服务商的订阅格式标准。

随后，基于 Electron 开发的 **Clash for Windows (CFW)** 凭借直观的界面和强大的功能，成为 Windows 乃至 macOS 用户的装机标配，让普通用户无需触碰命令行就能轻松享受精细化分流。

### 第二阶段：原版停更与“后 Clash 时代”的洗牌
在生态达到顶峰后，原版 Clash 内核、Clash for Windows 以及多个早期衍生 GUI 项目相继宣布停止维护并归档删除了代码仓库。这一变动在当时引发了大量用户的焦虑，也催生了网络上大量打着“Clash 官网”“Clash 破解版”旗号的仿冒下载站。

但开源生态的生命力恰恰在于社区接力。早在原版停更之前，社区就已经在原版代码基础上孵化出了功能更激进、协议支持更全面的分支——**Clash Meta**。在原版退场后，Clash Meta 迅速成为事实上的继承者，并为了与历史项目彻底区分，正式更名为 **Mihomo**。

### 第三阶段：Tauri 轻量化与 Clash Verge Rev 的普及
在桌面客户端层面，早期基于 Electron 的软件虽然功能全，但普遍存在安装包体积大、后台常驻内存占用偏高的问题。基于 Rust + Tauri 框架构建的 **Clash Verge** 以极低的内存占用和现代化的界面设计脱颖而出。原版 Clash Verge 停止维护后，开源社区迅速接手并推出了延续项目 **[Clash Verge Rev](/clients/clash-verge-rev/)**。

经过持续迭代，Clash Verge Rev 不仅深度整合了最新的 Mihomo 内核，还完善了 TUN 虚拟网卡服务模式、可视化规则编辑、配置覆写（Merge / JavaScript 脚本扩展）、WebDAV 配置同步以及精细的系统代理白名单管理，成为目前 Windows、macOS 与 Linux 桌面端最均衡、最省心的标准答案。

---

## 四、核心机制解析：为什么 Clash 的 YAML 分流生态难以被替代？

即便如今市面上出现了 [sing-box](/clients/sing-box/) 等同样优秀的新一代全能内核，Clash（Mihomo）生态依然拥有最庞大的存量用户与服务商支持，核心原因在于它建立了一套极易理解且高度灵活的分流工作流：

1. **人类可读的 YAML 配置文件**：相比动辄嵌套数层的 JSON 配置，YAML 缩进清晰、支持注释，普通用户即便不懂编程，打开配置文件也能一眼看懂 `proxies`（节点列表）、`proxy-groups`（策略组）和 `rules`（分流规则）三大核心区块。
2. **高度自动化的策略组（Proxy Groups）**：
   - `select`（手动选择）：适合日常按需切换不同地区的节点；
   - `url-test`（自动测速选择）：定期对组内节点发起延迟测试，自动切到当前响应最快的节点；
   - `fallback`（故障转移）：按顺序优先使用首选节点，仅当首选节点彻底不可用时才自动切换到备用节点，避免频繁跳 IP 触发风控。
3. **规则集（Rule Providers）与精细化分流**：通过引入远程维护的规则集，用户可以轻松实现“国内直连、海外常规走高速节点、AI 与流媒体走特定解锁地区、广告域名直接 `REJECT` 拦截”的自动化路由，既不拖慢国内网银和视频速度，又保证了海外访问的准确性。
4. **Fake-IP 与远程 DNS 机制**：在开启 TUN 模式或现代 DNS 配置后，Mihomo 能够通过 Fake-IP 机制将域名解析的延迟降至最低，同时彻底避免本地宽带运营商对海外域名的 DNS 污染与泄露问题。

---

## 五、YAML 配置文件结构与“覆写（Override）”机制解析

很多用户在使用 Clash 客户端时，只知道复制粘贴订阅链接，一旦遇到“某个公司内网域名被误代理”或者“想把某个 AI 网站强制指定到美国节点”，就不知道从何下手。其实，只要看懂 Clash YAML 配置文件的五大核心区块，你就能彻底掌控自己的网络分流：

1. **基础端口与运行模式（`mixed-port`、`mode`）**：定义本地代理监听端口（如 `7897`）以及默认分流模式（`rule` 规则模式、`global` 全局模式、`direct` 直连模式）。
2. **DNS 与虚拟网卡配置（`dns`、`tun`）**：控制域名如何解析（`fake-ip` 或 `redir-host`）以及开启 TUN 模式时的虚拟网卡栈类型（如 `system`、`gvisor` 或 `mixed`）。
3. **节点列表（`proxies`）**：存放所有服务器节点的地址、端口、协议类型（SS、Trojan、VMess、VLESS、Hysteria2 等）以及认证参数。
4. **策略组（`proxy-groups`）**：把零散的节点按地区或用途打包分组，并赋予手动切换、自动测速或故障转移能力。
5. **分流规则（`rules`）**：按照**自上而下、首次匹配即生效**的原则，逐条比对当前访问的域名、IP 或进程名，决定将其交给哪个策略组，最后通常以一条 `MATCH` 规则兜底。

需要特别注意的是：**永远不要直接手动修改远程订阅下载下来的 YAML 原文**。因为一旦触发订阅自动更新，远程文件就会把你的本地修改彻底覆盖。现代客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)）都提供了**全局扩展配置（Merge）**与**脚本覆写（Script）**功能：你可以把自己的自定义直连域名、自定义代理规则单独写在覆写文件中，每次订阅更新后，客户端会自动把你的规则“叠加”到新配置上，实现一劳永逸的个性化分流。

---

## 六、横向对比：Clash (Mihomo) 与 sing-box、v2rayN 生态怎么选？

在开源代理领域，Clash（Mihomo）并不是唯一的选择。了解它与另外两大主流生态的差异，能帮你避免盲目跟风：

| 生态体系 | 核心内核 | 配置格式 | 核心优势 | 更适合哪类用户 |
| :--- | :--- | :--- | :--- | :--- |
| **Clash 生态** | [Mihomo](/clients/mihomo/) | YAML | 服务商原生订阅支持率最高，策略组与可视化面板生态最成熟，上手门槛最低 | **绝大多数普通用户、多设备办公人群与规则分流爱好者** |
| **sing-box 生态** | [sing-box](/clients/sing-box/) | JSON | 架构极其现代，内存占用极低，跨平台（含软路由与移动端）统一性强 | 追求极致低资源占用、熟悉 JSON 配置或喜欢折腾软路由的进阶用户 |
| **V2Ray / Xray 生态** | Xray-core | JSON | VLESS Reality 等前沿传输技术的发源地，[v2rayN](/clients/v2rayn/) 单节点列表管理直观 | 习惯自建单个/少量节点、偏爱传统“节点列表+简单路由”交互的技术用户 |

一句话总结选型逻辑：如果你主要使用机场或服务商提供的多地区订阅，追求开箱即用的精细化自动分流，**Clash（Mihomo）生态依然是目前综合体验最省心的第一选择**。

---

## 七、从旧版 Clash for Windows 平滑迁移至 Clash Verge Rev 实操步骤

如果你电脑上目前还装着停更多年的旧版 Clash for Windows（CFW），建议按照以下五步彻底完成平滑迁移，避免残留配置引发网络冲突：

1. **备份订阅链接与自定义规则**：打开旧版 CFW 的 `Profiles` 页面，右键点击当前正在使用的配置，复制其订阅链接并保存到记事本中；如果之前写过自定义 Parsers（预处理规则），也一并备份出来。
2. **关闭旧版系统代理与服务模式**：在旧版 CFW 的 `General` 页面，先关闭 **System Proxy（系统代理）**、**TUN Mode** 以及 **Start with Windows（开机自启）**。如果之前安装过 Service Mode（服务模式），务必点击其右侧的 `Manage -> Uninstall` 卸载旧版后台服务。
3. **彻底退出并卸载旧版软件**：右键任务栏托盘图标退出 CFW，通过系统控制面板卸载程序，确保后台不再残留旧版内核进程。
4. **安装并配置 Clash Verge Rev**：从官方 GitHub Releases 下载最新安装包完成安装，在“订阅”页面粘贴刚才备份的链接并点击导入，选中激活后在“代理”页面选定节点。
5. **重新开启代理并验证连通性**：在“设置”中打开系统代理（开发场景按需安装服务模式并开启 TUN），打开浏览器访问海外网站与国内网站各测试一次，确认国内外分流正常、延迟稳定即可。

---

## 八、延伸生态：软路由透明代理与延迟测试的正确理解

除了桌面电脑和手机端，Clash（Mihomo）生态还有一个极其庞大的应用场景——**家庭软路由与局域网透明代理**。很多用户在路由器固件（如 OpenWrt）中常看到 **OpenClash**、**Nikki** 或 **ShellCrash** 等插件名称，其实它们本质上依然是“外壳 + 内核”的组合：插件本身负责在路由器上配置防火墙转发规则（如 iptables / nftables）和提供网页管理面板，而真正执行分流与加密的底层引擎依然是 **Mihomo**。通过把 Mihomo 部署在路由器上，家里所有的电视盒子、游戏主机（PS5 / Switch / Xbox）以及智能设备都无需单独安装客户端，连上 Wi-Fi 就能自动享受规则分流。

此外，在日常使用各类 Clash 客户端时，还有一个高频误区值得单独说明——**如何正确看待面板里的“延迟测试（URL-Test）”数值**。

1. **延迟不等于下载速度**：Clash 客户端里的延迟测试，原理是通过节点向预设的轻量级测试地址（如 `generate_204`）发起一次极小的 HTTP 请求并计算往返耗时（RTT）。它反映的是“首包响应快不快”以及“节点是否存活”，但并不能直接代表该节点的峰值下载带宽。有时一个延迟 `120ms` 的美国高速节点，看 4K 视频反而比一个延迟 `40ms` 但晚高峰拥堵的香港节点更流畅。
2. **切勿过度频繁地点击全量测速**：每次点击全量延迟测试，客户端都会在短时间内并发向几十甚至上百个节点发起握手请求。如果在弱网环境下频繁点击，不仅可能触发本地路由器连接数上限，还可能让部分高风控节点误判为异常扫描行为。日常使用中，选定两三个长期稳定的主力地区节点，搭配 `fallback`（故障转移）或按需手动切换，往往比高频自动测速更省心。

---

## 九、全平台客户端选型指南（2026 实用建议）

不同操作系统的权限模型与网络接口差异很大，并不需要强求在所有设备上都用同一个名字的软件，只要它们都能稳定解析你的 Clash（Mihomo）订阅即可：

| 操作系统 | 首选推荐方案 | 备选方案 | 选型核心考量 |
| :--- | :--- | :--- | :--- |
| **Windows 10 / 11** | [Clash Verge Rev](/clients/clash-verge-rev/) | FlClash、Clash Nyanpasu | 官方开源活跃、内存占用低、一键安装 TUN 服务模式 |
| **macOS (Apple Silicon / Intel)** | [Clash Verge Rev](/clients/clash-verge-rev/) | [Stash](/clients/stash/)（付费原生体验） | 原生适配 M 系列芯片，系统代理与增强模式切换顺畅 |
| **Linux 桌面端** | [Clash Verge Rev](/clients/clash-verge-rev/) | 直接部署 Mihomo CLI + Web 面板 | 提供 `.deb`、`.rpm` 与 `AppImage`，适合开发工作站 |
| **Android 手机/平板** | Clash Meta for Android (CMFA) / FlClash | v2rayNG、sing-box 客户端 | 完整支持 Mihomo 新协议，支持按应用分流（绕过国内 App） |
| **iOS / iPadOS** | [Stash](/clients/stash/) | Shadowrocket（小火箭） | 需使用非国区 Apple ID 在 App Store 正版购买下载 |

如果你正在使用 Windows 或 macOS，且准备从零开始配置，可以直接阅读本站的 [Clash Verge Rev 使用指南](/articles/clash-verge-rev-guide/)，按步骤完成安装、订阅导入与 TUN 模式配置。

---

## 十、安全下载与旧版迁移避坑清单

由于“Clash”关键词在中文互联网搜索量极高，各类钓鱼站、打包了恶意插件的第三方网盘链接层出不穷。在下载和迁移过程中，请务必遵守以下安全准则：

1. **绝不轻信搜索引擎广告位与“中文官网”**：开源项目绝大多数托管在 GitHub 上，没有所谓的“官方中文高速下载器”。遇到要求先下载“专属下载助手”、关闭杀毒软件或扫码关注才能获取安装包的网站，应立即关闭。
2. **尽快卸载停更多年的旧版 CFW**：旧版 Clash for Windows 不仅不支持 VLESS Reality、Shadowsocks 2022、Hysteria2 等现代协议，其内置的旧版 Electron 与 Chromium 组件也长期缺乏安全补丁。迁移到 Clash Verge Rev 只需复制原有的订阅链接重新导入即可，整个过程不到两分钟。
3. **警惕来路不明的“免费整合包”或“内置节点版”**：任何在客户端安装包里预先塞好不明配置或修改过内核二进制文件的版本，都存在劫持流量、窃取浏览器 Cookie 或注入广告的风险。请始终保持“**官方纯净客户端 + 自己信任的订阅配置**”的分离原则。
4. **不要在同一台电脑上同时开启多个代理软件**：迁移到新客户端后，务必先关闭并卸载旧客户端的系统代理与虚拟网卡服务。同时运行两个开启了 TUN 或系统代理的工具，会导致端口冲突、路由环路，直接造成整机断网。
5. **谨慎使用第三方在线“订阅转换”网站**：早期因为不同客户端格式不统一，许多用户习惯把订阅链接丢进网上搜索到的公共订阅转换后端。但订阅链接本身等同于账号凭证，一旦提交给不可信的第三方转换服务，你的节点地址与密钥就可能被记录和滥用。如今绝大多数服务商都已直接提供原生 Clash / Mihomo 订阅，配合客户端自带的全局扩展配置（Merge）与远程规则集（Rule Providers），普通用户已经很少需要依赖外部在线转换工具；若确有转换需求，应优先选择本地自建转换后端或直接在客户端内完成覆写。

---

## 总结

从原版 Clash 奠定规则分流标准，到 Mihomo 接棒成为现代核心引擎，再到 Clash Verge Rev 凭借轻量化与活跃维护成为桌面端主力，Clash 生态已经完成了从“单一工具”到“成熟开源体系”的平稳过渡。只要认准 **Mihomo 内核**与**官方开源渠道**，无论是日常办公、跨境检索还是深度开发，你都能获得极其稳定且可控的网络分流体验。
