---
title: "sing-box 客户端百科：新一代跨平台通用代理内核与官方客户端"
description: "全面介绍 sing-box 代理平台、统一 JSON 配置体系、官方多端客户端（SFA/SFI/SFM）以及与 Mihomo 的定位差异。"
summary: "sing-box 是近年来发展最快的开源通用代理平台，以极低的资源占用、统一的配置架构和对 Hysteria2、TUIC、Reality 等现代协议的快速支持而受到广泛采用。"
category: "客户端百科"
tags: ["sing-box", "代理内核", "跨平台客户端"]
primaryKeyword: "sing-box"
publishedAt: 2026-11-29
updatedAt: 2026-11-29
featured: false
coverVariant: "clients"
faq:
  - question: "sing-box 和 Mihomo 哪个更好？"
    answer: "两者都是目前非常优秀的活跃开源内核。Mihomo 胜在无缝兼容庞大的 Clash YAML 机场生态；sing-box 胜在架构统一、内存占用极低且提供官方移动与桌面客户端。"
  - question: "sing-box 官方客户端免费吗？在哪里下载？"
    answer: "sing-box 的官方客户端（Android 端 SFA、iOS 端 SFI、macOS 端 SFM）均开源且免费。Android 可通过 GitHub 或 F-Droid 下载，iOS 和 macOS 需要使用非中国大陆地区的 Apple ID 在 App Store 搜索 sing-box 获取。"
  - question: "为什么把机场的 Clash 订阅链接导入 sing-box 会报错？"
    answer: "因为 sing-box 使用的是专属的 JSON 配置文件格式，无法直接解析 Clash 的 YAML 语法。你需要向机场获取原生的 sing-box 订阅链接，或在本地使用可信工具进行格式转换。"
  - question: "sing-box 的 .srs 规则集有什么优势？"
    answer: "传统的 GeoIP 和 GeoSite 文件体积庞大且加载时耗费大量内存，容易在 iOS 上触发 50MB 内存上限导致崩溃。sing-box 引入的 .srs 二进制规则集按需加载、体积极小，能显著降低移动设备的内存占用。"
sources:
  - title: "sing-box 官方仓库"
    url: "https://github.com/SagerNet/sing-box"
    type: "official_docs"
relatedSlugs:
  - "clash-meta-vs-mihomo"
  - "v2rayng-android-guide"
---

**核心结论**：sing-box 是目前发展最快、架构最现代化的开源通用代理平台。它不仅是一个高性能命令行内核，还提供覆盖 Android（SFA）、iOS/iPadOS/tvOS（SFI）和 macOS（SFM）的官方免费客户端。如果你的机场已原生支持 sing-box 订阅，或者你追求极低的内存占用、对 Hysteria2 / TUIC / Reality 等现代协议的第一时间支持，sing-box 是非常值得投入了解的跨平台方案。更多基础档案信息可查看 [sing-box 客户端档案](/clients/sing-box/)。

---

## 一、什么是 sing-box：为什么它被称为“通用代理平台”

在早期的代理工具生态中，不同协议往往需要不同的内核来承载：用 Shadowsocks 客户端跑 SS，用 V2Ray/Xray 跑 VMess 和 VLESS，用 Clash 做规则分流，遇到 Hysteria 或 WireGuard 时又要另装独立软件。这种割裂导致用户在多协议切换、多设备同步时成本极高。

sing-box 的设计目标就是打破这种割裂，用一套**完全统一的现代架构**整合所有主流代理协议与分流能力：

1. **全链路统一抽象**：无论是入站监听（TUN 虚拟网卡、HTTP/SOCKS 混合端口、透明代理），还是出站协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard、SSH 等），在 sing-box 中都被抽象为标准化的模块，可以自由组合链式代理与策略组。
2. **极致的资源与内存控制**：sing-box 使用 Go 语言从零重构，剔除了大量历史包袱。它引入了二进制规则集（`.srs`）和精简的 DNS 模块，在树莓派、软路由以及内存限制极其严格的 iOS Network Extension（仅有约 50MB 内存上限）环境中表现尤为出色。
3. **对前沿传输协议的快速跟进**：当 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks 2022 等新一代抗干扰或 QUIC 加速协议出现时，sing-box 往往是最早提供稳定原生支持的内核之一。

---

## 二、sing-box 核心架构解析

理解 sing-box 的配置文件逻辑，其实只需要掌握它的五大核心模块。即使你不打算手写配置，了解这些概念也能帮你快速看懂报错日志：

### 1. Inbounds（入站）与 TUN 虚拟网卡

入站决定了“本地设备的流量如何进入 sing-box”。除了传统的 `mixed`（同时监听 HTTP 和 SOCKS5 端口）之外，sing-box 在移动端和桌面端最核心的入站方式是 **TUN 模式**。通过创建虚拟网卡，它可以直接接管系统中所有不遵守系统代理设置的软件（例如命令行终端、游戏客户端、桌面容器和部分原生 App），并支持 `system`、`gvisor` 和 `mixed` 三种网络栈，兼顾吞吐性能与系统兼容性。

### 2. Outbounds（出站）与策略组

出站决定了“流量从哪里发出去”。除了具体的节点协议配置外，sing-box 也内置了类似 Clash 的策略组出站类型：

- `selector`：手动选择节点或子策略组。
- `urltest`：定期自动测速，并自动切换到当前延迟最低的可用节点。
- `direct` / `block` / `dns`：分别用于直连、拦截广告或特殊 DNS 流量处理。

### 3. Route（路由引擎）与 `.srs` 规则集

路由模块负责判断每一个连接应该走直连、拦截还是指定代理组。在早期版本中，代理内核普遍依赖庞大的 `geoip.db` 和 `geosite.db` 文件，不仅下载慢，加载到内存中动辄消耗数十兆空间。sing-box 全面推行 **Rule-set（规则集）** 机制，将规则预编译为轻量级的 `.srs` 二进制文件，支持按需远程拉取与定时更新，既节省内存，又让分流匹配速度大幅提升。

### 4. DNS 模块与 FakeIP

在 TUN 模式下，DNS 解析是否准确直接决定了分流是否生效以及是否会发生 DNS 泄漏。sing-box 内置了独立的 DNS 路由引擎，可以针对国内域名使用国内 DNS（如阿里/腾讯 DNS），针对海外域名通过代理通道请求 DoH/DoT 加密 DNS，并支持 **FakeIP** 模式以消除本地解析延迟、提升海外网页首屏加载速度。

### 5. Experimental（实验性与面板接口）

sing-box 兼容 Clash API 接口标准，这意味着你可以在本地或局域网通过浏览器打开成熟的 Web 控制台（如 Yacd、MetaCubeXD 等界面），直观地查看实时连接日志、流量统计、节点延迟与策略组切换，而不必每次都去翻看纯文本日志。

---

## 三、sing-box 协议矩阵与底层传输能力深度解析

sing-box 之所以被大量技术用户和现代机场视为下一代基础底座，核心原因之一在于它对主流与前沿代理协议的“一站式原生覆盖”，无需像旧时代工具那样依赖外挂插件即可直接运行。以下是 sing-box 支持的核心出站协议及其典型适用场景：

| 协议类型 | 传输层基础 | 核心技术特点 | 典型适用场景 |
| :--- | :--- | :--- | :--- |
| **VLESS + Reality** | TCP / TLS 伪装 | 无需自备域名与证书，直接借用目标站点的真实 TLS 指纹进行高强度抗干扰伪装 | 个人自建节点主力协议、对隐蔽性和稳定性要求极高的日常环境 |
| **Hysteria2** | UDP / QUIC | 内置激进拥塞控制算法，在晚高峰高丢包跨国线路上依然能跑出极高吞吐速度 | 跨国高丢包直连线路、4K 流媒体观看与大文件下载（注意部分企业网限制 UDP） |
| **TUIC v5** | UDP / QUIC | 轻量级 QUIC 代理协议，支持 0-RTT 握手与原生 UDP 中继，延迟表现优异 | 游戏联机、实时语音通话与低延迟日常浏览 |
| **Trojan** | TCP / TLS | 协议结构极简、伪装为标准 HTTPS 流量，兼容性极好、服务端开销低 | 商业中转机场最常见的主力协议之一，适合所有网络环境 |
| **Shadowsocks / SS-2022** | TCP / UDP | 经典轻量加密协议，2022 新规范修补了重放攻击等安全隐患，加解密速度极快 | 专线/中转机场高带宽节点，硬件性能有限的路由器与旧设备 |
| **WireGuard** | UDP | 现代内核级 VPN 协议，配置简洁、连接切换无感，sing-box 支持将其作为普通出站参与规则分流 | 接入第三方 Warp 出口、企业内网互联或与其他协议组成链式代理 |

除了协议本身，sing-box 还原生支持 **出站链式代理（`detour`）**。例如，你可以先通过国内中转节点连接到海外落地机，再通过 `detour` 字段将特定 AI 服务或流媒体的流量转发至原生住宅 IP 或 WireGuard 出口，全程只需在一份 JSON 配置中声明，无需额外架设中转工具。

---

## 四、官方多端客户端（SFA / SFI / SFM）与跨平台生态

与其他往往只发布核心程序、依赖第三方开发者制作图形界面的代理内核不同，sing-box 官方团队直接维护了面向苹果与安卓生态的原生客户端，界面风格统一且完全免费：

| 平台 | 官方客户端简称 | 获取渠道 | 核心特点与适用建议 |
| :--- | :--- | :--- | :--- |
| **Android** | SFA (sing-box for Android) | GitHub Releases / F-Droid / Google Play | 原生 Material 设计，支持分应用代理、规则集自动更新与低功耗后台运行；可与 [v2rayNG](/clients/v2rayng/) 互补，详见 [Android 指南](/platforms/android/) |
| **iOS / iPadOS / tvOS** | SFI (sing-box for iOS) | 非中国大陆区 App Store | **免费且开源**，内存占用极低，极少因内存溢出断流；支持 Apple TV 端使用，是 [iOS 平台](/platforms/ios/) 中少有的免费高质量客户端 |
| **macOS** | SFM (sing-box for macOS) | 非中国大陆区 App Store / GitHub | 原生 SwiftUI 界面，支持系统扩展模式稳定开启 TUN；适合偏好原生轻量应用的 [macOS 用户](/platforms/macos/) |
| **Windows / Linux** | 核心 CLI + 第三方 GUI | GitHub Releases 及兼容前端 | 官方主要提供命令行内核；普通 [Windows 用户](/platforms/windows/) 若不习惯命令行，可搭配支持 sing-box 内核的桌面图形前端，或直接使用 Mihomo 生态的 [Clash Verge Rev](/clients/clash-verge-rev/) |

---

## 四、sing-box 与 Mihomo、Xray-core 的深度对比

很多用户在选型时会纠结：到底该用 sing-box、Mihomo（原 Clash.Meta）还是 Xray-core（v2rayNG/v2rayN 默认内核）？三者都是目前活跃维护的优秀开源项目，但定位各有侧重：

| 对比维度 | sing-box | Mihomo (Clash.Meta) | Xray-core |
| :--- | :--- | :--- | :--- |
| **配置文件格式** | 严格结构化的 JSON | 人类可读性高的 YAML | JSON |
| **机场订阅生态** | 快速增长，部分中高端机场已原生提供 | **最为庞大**，几乎所有机场默认提供 Clash 订阅 | 广泛支持，通用 Base64 订阅即可直接导入 |
| **内存占用表现** | **极低**（`.srs` 规则集优势明显） | 适中（复杂规则集下内存占用略高） | 较低 |
| **协议跟进速度** | **极快**，原生覆盖主流及前沿 QUIC 协议 | 极快，全面兼容现代协议 | 专注 VLESS/Reality/XTLS 等自有优势协议 |
| **官方图形客户端** | **有**（SFA / SFI / SFM 全套原生应用） | 无（依赖 Clash Verge Rev、FlClash 等第三方前端） | 无（依赖 v2rayN、v2rayNG 等第三方前端） |
| **最适合人群** | 追求全平台统一体验、苹果生态免费用户、自建节点与软路由玩家 | 希望开箱即用、直接导入机场 Clash 订阅的绝大多数桌面用户 | 习惯轻量单节点切换的安卓（v2rayNG）与 Windows（v2rayN）用户 |

---

## 五、sing-box 订阅获取与配置上手指南

对于普通用户来说，使用 sing-box 最大的门槛不是软件本身，而是**如何获取合法的 sing-box JSON 订阅**。

### 1. 优先使用机场原生 sing-box 订阅

近年来，越来越多主流机场的后台面板已经直接增加了“sing-box 订阅”或“导入到 sing-box”按钮。使用官方客户端时的标准导入流程非常直接：

1. 在机场控制台确认是否提供 sing-box 专用订阅链接，并复制该链接。
2. 打开 SFA / SFI / SFM，切换到 **Profiles（配置）** 标签页，点击右上角 `+` 号选择 **Create Manually（手动创建）**。
3. 将类型设为 **Remote（远程）**，填入名称和复制的订阅 URL，开启 **Auto Update（自动更新）** 并设置合理的更新间隔（如 24 小时），点击创建并拉取配置。
4. 回到 **Dashboard（仪表盘）**，开启总开关即可建立连接；在 **Groups（策略组）** 中可以手动切换节点或点击延迟图标进行批量测速。

### 2. 机场没有原生 sing-box 订阅怎么办？

如果你正在使用的机场只提供 Clash YAML 或通用 Base64 订阅，可以按以下优先级处理：

- **首选方案**：如果只是想省心上网，不必强行折腾格式转换，直接在桌面端用 [Clash Verge Rev](/clients/clash-verge-rev/)、安卓端用 [v2rayNG](/clients/v2rayng/)、iOS 端用 [Shadowrocket](/clients/shadowrocket/) 即可获得最稳定的开箱体验。
- **进阶方案**：如果你确实想在 SFI（iOS/Apple TV）或软路由上使用 sing-box，建议使用开源可自部署的订阅转换工具，或自己维护一份固定的 JSON 模板仅替换出站节点信息。**切忌将包含个人账号密钥的机场订阅链接随意粘贴到搜索引擎找到的不明在线转换网站**，以免导致订阅泄露、流量被盗刷。

---

## 六、四大典型应用场景与实战部署建议

了解 sing-box 的架构优势后，很多用户最关心的是：“在我的日常设备里，到底哪个场景用 sing-box 最香？”以下四个场景是目前 sing-box 表现最突出的落地方向：

### 1. iOS、iPadOS 与 Apple TV 的低内存稳定方案

苹果系统对第三方代理扩展进程（Network Extension）设置了非常严格的内存上限（约 50MB）。许多功能繁杂的客户端在加载庞大的规则集或同时处理大量并发连接时，容易因为内存触顶而被系统强行终止，表现为锁屏或刷视频时突然断网。sing-box 官方客户端 SFI 凭借精简的 Go 运行时与按需加载的 `.srs` 二进制规则集，在 iPhone 和 iPad 上能将内存占用压在极低水平，长时间后台运行几乎不掉线。同时，SFI 原生提供 tvOS 版本，让 Apple TV 用户无需额外折腾旁路由，就能直接在大屏上免费、稳定地观看海外流媒体。

### 2. macOS 原生轻量办公与终端透明代理

对于偏好系统原生体验、反感 Electron 软件高内存占用的 macOS 用户，官方提供的 SFM（sing-box for macOS）是一个非常干净的选择。SFM 基于 SwiftUI 构建，通过苹果官方的系统扩展（System Extension）机制运行 TUN 虚拟网卡，不仅在笔记本合盖休眠唤醒后能迅速恢复网络连接，还能无缝接管终端里的 Git、Homebrew、Python、Node.js 与 Docker 拉取流量，避免开发过程中反复配置代理环境变量。

### 3. Android 端与 v2rayNG 的分工搭配

在安卓手机上，[v2rayNG](/clients/v2rayng/) 胜在极简上手与通用 Base64 订阅零门槛，而 sing-box 官方客户端 SFA 则更适合对规则分流和自动故障转移有进阶需求的用户。如果你希望在安卓端实现“自动定期测速并切换到最快节点（`urltest`）”“按域名自动区分 AI 服务、流媒体与日常浏览出口”，同时又不想承受过高的后台耗电，SFA 配合机场原生 sing-box 订阅是非常顺手的进阶组合。

### 4. 软路由、树莓派与 Linux 服务端统一底座

在 OpenWrt 软路由、树莓派或家庭 Linux 服务器上，硬件内存与 CPU 性能往往比较有限。sing-box 单一二进制文件即可覆盖入站透明代理（TProxy / Redirect / TUN）、DNS 精细分流、广告域名拦截与多协议出站，无需同时维护多个守护进程。对于习惯用同一套配置文件管理家里所有设备的极客用户来说，用 sing-box 作为全网统一内核，能大幅降低长期维护的复杂度。

---

## 七、sing-box 高频报错与排障速查表

由于 sing-box 采用严格校验的 JSON 语法与模块化规则集机制，初次上手时如果配置不规范，客户端往往会在启动瞬间直接报错退出。对照下表可以快速定位绝大多数常见问题：

| 报错现象或日志提示 | 核心原因 | 排查与解决方法 |
| :--- | :--- | :--- |
| **启动提示 `unknown field` 或 `deprecated` 报错** | 订阅模板中的 JSON 字段与当前 sing-box 大版本不兼容 | 检查客户端版本号；联系机场更新适配新版 sing-box 的订阅模板，或暂时安装与模板对应的稳定版本 |
| **配置文件导入失败或提示 JSON 语法错误** | 误导入了 Clash YAML 订阅，或手动编辑 JSON 时漏了逗号、括号 | 确认导入的是原生 sing-box JSON 订阅；手写或修改配置时先用 JSON 校验工具检查语法格式 |
| **连接后长时间卡在下载 `rule_set` 规则集** | 远程 `.srs` 规则集托管在海外仓库，首次启动时无法直连拉取 | 在配置中为 `rule_set` 指定走代理出站（`download_detour`）下载，或先临时切换网络完成首次缓存 |
| **开启 FakeIP 后无法访问家里路由器或 NAS** | 局域网私有网段或本地 `.local` 域名被错误分配了 FakeIP | 在路由规则中确保私有 IP 段（`ip_is_private`）走 `direct` 直连，并在 DNS 规则中将局域网域名排除在 FakeIP 之外 |
| **macOS 端 SFM 无法开启 TUN 开关** | 系统扩展（System Extension）尚未在系统设置中获得放行授权 | 前往 macOS 系统设置 -> 隐私与安全性，点击允许 SFM 的网络扩展加载，重启客户端后再开启开关 |
| **节点延迟正常但部分海外网站提示 DNS 异常** | DNS 路由配置不当导致海外域名落入国内 DNS 解析（DNS 泄漏） | 检查 `dns.rules` 顺序，确保国内域名规则匹配国内 DNS，兜底默认（`final`）DNS 指向通过代理请求的加密 DNS |

---

## 八、常见使用误区与版本迁移注意事项

sing-box 仍处于快速演进阶段，日常使用中有三个细节需要特别留意：

1. **注意大版本配置字段变更**：sing-box 在 1.8、1.10、1.11 等大版本更新中，逐步废弃了旧版 `geoip`/`geosite` 和部分旧式入站/DNS 字段，转向更规范的 `rule_set` 与新式路由动作（`action`）。如果你升级客户端后发现旧配置报错无法启动，通常是因为远程订阅模板尚未适配新版本语法，需要联系机场更新 sing-box 模板，或暂时回退到匹配的客户端版本。
2. **避免与本地其他代理软件同时开启 TUN**：在 macOS 或 Windows 上，如果同时开启了两个客户端的 TUN 虚拟网卡，会导致路由表冲突、全局断网。切换客户端测试前，务必先完全退出另一个代理软件。
3. **排查 DNS 与连接故障**：如果遇到节点有延迟但网页打不开，先检查仪表盘日志中是否有 `rule_set` 下载失败或 DNS 超时提示。更多跨客户端的通用排障思路，可参考 [机场订阅与连接故障排查指南](/troubleshooting/)。

---

## 九、总结：你现在应该切换到 sing-box 吗？

是否立刻将主力客户端迁移到 sing-box，可以对照以下四条标准快速做决定：

- **如果你是 iOS / iPadOS / Apple TV 用户，且希望免费、稳定、不因内存上限掉线**：强烈推荐尝试官方 SFI，只要机场提供原生 sing-box 订阅，它的体验非常出色。
- **如果你是自建节点玩家（使用 VLESS Reality、Hysteria2、TUIC v5 等）或软路由用户**：sing-box 统一的 JSON 配置体系与单二进制部署优势明显，是当前最值得投入学习的通用内核。
- **如果你是普通 Windows / macOS 用户，且机场只提供 Clash YAML 订阅**：完全没有必要强行折腾格式转换，继续使用基于 Mihomo 内核的 [Clash Verge Rev](/clients/clash-verge-rev/) 反而更省心。
- **如果你是追求极简上手的安卓用户**：日常用 [v2rayNG](/clients/v2rayng/) 配合白名单分应用代理已经足够稳定，有策略组自动测速需求时再将 SFA 作为进阶补充即可。

总体而言，sing-box 代表了新一代代理内核“轻量、统一、原生跨平台”的演进方向。如果你正在规划多设备客户端组合，不妨结合 [Windows、Mac、Android、iOS 客户端选择指南](/articles/multi-platform-client-selection-guide/) 为每台设备选出最省心的搭配。
