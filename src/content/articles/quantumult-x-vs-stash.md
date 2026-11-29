---
title: "Quantumult X 与 Stash 客户端介绍：iOS 进阶用户的两套路线"
description: "深度对比 iOS 平台两款高口碑进阶代理客户端 Quantumult X（圈 X）与 Stash，从配置语法、内核生态、重写脚本、iCloud 多端同步与上手门槛全面帮你选型。"
summary: "除了 Shadowrocket，iOS 进阶用户最常在 Quantumult X 与 Stash 之间做选择：前者以精细重写与脚本能力著称，后者以原生兼容 Clash/Mihomo YAML 与苹果全生态同步见长。"
category: "客户端百科"
tags: ["Quantumult X", "Stash", "iOS客户端"]
primaryKeyword: "Quantumult X 与 Stash"
publishedAt: 2026-11-29
updatedAt: 2026-11-29
featured: false
coverVariant: "clients"
faq:
  - question: "如果我在电脑上用 Clash Verge Rev，手机上选 Stash 还是 Quantumult X？"
    answer: "如果希望手机与电脑共用同一套 Clash/Mihomo YAML 订阅逻辑、少折腾规则语法，选 Stash 更连贯；如果需要复杂的 HTTP 重写、抓包调试或精细化去广告脚本能力，选 Quantumult X。"
  - question: "我已经买了 Shadowrocket，还有必要买 Quantumult X 或 Stash 吗？"
    answer: "如果你只是日常浏览网页、看流媒体，Shadowrocket 已经完全足够，无需重复消费。只有在你需要深度脚本重写（选 Quantumult X）或希望苹果多设备统一 Clash 生态与 iCloud 同步（选 Stash）时，升级才有明显收益。"
  - question: "Quantumult X 支持 Hysteria2 和 VLESS Reality 吗？"
    answer: "Quantumult X 在新协议跟进上相对克制，对部分前沿协议（如 VLESS Reality、Hysteria2 等）的支持进度往往慢于 Mihomo 生态客户端。如果你的节点强依赖这些新协议，建议优先选择 Stash 或 Shadowrocket。"
  - question: "Stash 的覆写（Override）功能有什么用？"
    answer: "覆写允许你在不直接修改机场原始订阅文件的前提下，通过外挂规则或参数补丁来追加自定义分流、修改 DNS 设置或启用模块。每次机场更新订阅后，你的个性化设置依然会自动生效，不会被覆盖丢失。"
sources:
  - title: "Quantumult X 客户端档案"
    url: "https://tizifanqiang.online/clients/quantumult-x/"
    type: "official_docs"
  - title: "Stash 客户端档案"
    url: "https://tizifanqiang.online/clients/stash/"
    type: "official_docs"
relatedSlugs:
  - "shadowrocket-complete-guide"
  - "multi-platform-client-selection-guide"
---

## 核心结论：两条截然不同的 iOS 进阶路线

在 [iOS 平台](/platforms/ios/) 上，绝大多数新手的起点都是 [Shadowrocket](/clients/shadowrocket/)。但当你用了一段时间，开始对分流精细度、多设备同步、网络抓包或脚本重写提出更高要求时，通常会面临一个经典的选择题：**买 Quantumult X（圈 X），还是买 Stash？**

先说最直接的选型结论：这两款软件虽然都是 iOS 端的顶级付费代理客户端，但它们的设计哲学完全不同，几乎没有“谁完全替代谁”的关系：
- **[Quantumult X](/clients/quantumult-x/)** 是一把**高度可编程的网络瑞士军刀**。它的核心魅力在于强大的 Rewrite（重写）、JavaScript 脚本执行、MitM（中间人解密）以及精致的 HTTP 调试能力，适合喜欢折腾规则、深度定制 App 网络行为的极客用户。
- **[Stash](/clients/stash/)** 是**苹果全生态的 Clash / Mihomo 规则引擎**。它原生兼容桌面端最流行的 Clash YAML 配置与 [Mihomo](/clients/mihomo/) 协议生态，主打“直接导入即用、覆写（Override）不丢配置、iCloud 无缝同步 iPhone/iPad/Mac/Apple TV”，适合追求跨平台一致性与现代协议兼容性的用户。

---

## 一、核心差异全景对比

为了让你一眼看清两者的定位边界，下面从配置体系、协议支持、脚本能力与多端生态等维度做一次系统对比：

| 对比维度 | [Quantumult X](/clients/quantumult-x/)（圈 X） | [Stash](/clients/stash/) |
| :--- | :--- | :--- |
| **配置语法体系** | 独立 INI 风格配置（`[server_remote]`、`[filter_remote]` 等） | 原生兼容 Clash / [Mihomo](/clients/mihomo/) YAML 语法 |
| **核心强项** | 精细分流、Rewrite 重写、JS 脚本、HTTP 抓包调试 | 与桌面端 Clash 生态高度一致、覆写（Override）、iCloud 同步 |
| **新协议跟进速度** | 偏保守（侧重稳定协议，部分前沿协议支持较慢） | 跟进极快（原生支持 VLESS Reality、Hysteria2、TUIC 等） |
| **机场订阅兼容性** | 通常需要机场提供专属圈 X 订阅或手动订阅转换 | 绝大多数机场的 Clash 订阅可直接导入使用 |
| **去广告与脚本生态** | 社区历史积累极为丰富，规则与脚本资源海量 | 支持通过覆写与模块实现去广告与脚本，生态持续完善 |
| **多设备覆盖** | iOS / iPadOS / Apple Silicon Mac | iOS / iPadOS / macOS / tvOS（Apple TV） |
| **上手门槛** | 中高（需要理解分流、策略组、重写与 MitM 概念） | 中等（熟悉 Clash 的用户几乎零成本上手） |

---

## 二、Quantumult X 深度解析：强在哪里，门槛在哪

Quantumult X 在中文进阶玩家圈子里拥有极高的人气，很多人甚至把它当成手机上的“网络防火墙与调试器”，而不仅仅是一个翻墙工具。

### 1. 独步 iOS 的 Rewrite 重写与脚本能力
圈 X 最核心的护城河在于它对 HTTP/HTTPS 流量的精细干预能力：
- **Rewrite（请求/响应重写）**：你可以精确匹配某个 URL，对其进行重定向、修改请求头、拦截特定接口响应，从而实现开屏广告清理、网页元素净化、去除追踪参数等功能。
- **JavaScript 脚本引擎**：支持通过本地或远程 JS 脚本动态处理网络响应体（Response Body），甚至配合定时任务（Task）完成各类自动化信息查询与通知推送。
- **内置 HTTP 抓包与调试工具**：开发者或进阶用户无需连接电脑，直接在手机上就能查看清晰的请求时间线、请求头与响应内容，排查某个 App 到底连接了哪些域名非常直观。

### 2. 模块化但需要学习的 INI 配置体系
与 Clash 的 YAML 格式不同，Quantumult X 采用分节式的配置文件结构，核心包含几个独立区块：
- `[server_remote]`：远程节点订阅地址。
- `[policy]`：策略组定义（手动选择、自动测速、故障转移等）。
- `[filter_remote]`：远程分流规则（决定哪些域名走哪个策略组）。
- `[rewrite_remote]`：远程重写规则。
- `[mitm]`：HTTPS 解密证书与需要解密的主机名列表。

这种设计的优点是结构极其清晰，每一块都可以单独开关和引用；但缺点是**新手上手成本明显偏高**。很多用户第一次把机场订阅填进圈 X 后，会发现节点虽然导进来了，但策略组里看不到节点，或者所有流量都走了默认规则——这是因为圈 X 往往需要你自己把订阅标签与分流策略组做好对应，或者使用机场专门适配好的懒人配置模板。

### 3. 协议支持的现实考量
在协议演进日新月异的今天，选择 Quantumult X 之前必须先核对自己的节点协议类型。圈 X 对经典的 Shadowsocks、VMess、Trojan 等协议表现非常稳健，但对近年来流行的 **VLESS Reality、Hysteria2、TUIC** 等新一代协议的跟进速度明显慢于 Mihomo 生态。如果你正在使用的机场或自建服务器主力就是这些新协议，盲目购买圈 X 可能会面临“买完却连不上主力节点”的尴尬。

---

## 三、Stash 深度解析：Clash 生态用户的苹果全家桶

如果说 Quantumult X 是面向“精雕细琢型玩家”的艺术品，那么 Stash 就是面向“效率与多端协同型用户”的现代工程产品。

### 1. 原生拥抱 Clash 与 Mihomo 生态
目前桌面端（Windows / macOS / Linux）最主流的开源客户端是 [Clash Verge Rev](/clients/clash-verge-rev/)，其底层核心正是 [Mihomo](/clients/mihomo/)。Stash 的最大优势在于它**原生兼容 Clash 与 Mihomo 的 YAML 配置文件**。

这意味着：
- 你在电脑上怎么用 Clash 订阅，在 iPhone 上把同一个订阅链接直接粘贴进 Stash 就能立刻生效，所有策略组、图标、分流逻辑完全一致，不需要任何第三方订阅转换。
- 针对 VLESS（含 Reality）、Hysteria2、TUIC v5、Shadowsocks 2022、WireGuard 等现代协议，Stash 的支持都非常及时，几乎不会出现“机场升级协议后手机端掉队”的问题。

### 2. 极其优雅的覆写（Override）机制
传统 Clash 用户在手机上最头疼的问题是：我在配置文件里手动加了十几条自定义分流规则，结果机场一更新订阅，我的修改全被覆盖没了。

Stash 的 **覆写（Override）** 功能完美解决了这一痛点。你可以把自己的个性化需求——比如“把某个工作域名强制走直连”、“追加一组自定义 DNS”、“启用社区去广告模块”——写成独立的覆写文件挂载在主订阅之上。每次机场更新订阅时，Stash 会自动重新应用你的覆写补丁，既保证了节点最新，又永久保留了你的定制规则。

### 3. 苹果全生态与 iCloud 无缝同步
对于同时拥有 iPhone、iPad、Mac 甚至 Apple TV 的苹果全家桶用户，Stash 的跨设备体验非常出色：
- 通过 **iCloud 同步**，你在 iPhone 上添加的订阅、编写的覆写规则和开启的模块，可以自动同步到 iPad 和 Mac 上，免去每台设备重复折腾的麻烦。
- 支持 **tvOS（Apple TV）**，在客厅电视上观看海外流媒体时，可以直接在 Apple TV 上运行 Stash，无需额外折腾旁路由或软路由。

---

## 四、首次上手配置流程对比：直观感受操作门槛

光看参数表可能还不够直观，我们把两款软件从“刚下载完”到“成功分流上网”的实际操作步骤放在一起对比，你就能立刻明白为什么大家常说 Stash 更省心、圈 X 更适合爱折腾的玩家。

### 1. Quantumult X 首次上手路径
1. **获取适配的配置文件**：由于圈 X 的配置文件将节点、策略组、分流规则、重写规则拆分为不同区块，新手直接往空白默认配置里塞一个节点订阅，往往无法直接实现完善的国内外分流。最省事的做法是先在底部 **风车图标 -> 配置文件 -> 下载** 中导入一份可信的懒人分流配置框架，或直接使用机场后台专门生成的 Quantumult X 完整配置链接。
2. **添加远程节点订阅**：进入 **节点 -> 资源（引用）**，粘贴机场提供的圈 X 节点订阅链接，并填写标签（Tag）以便在策略组中引用。
3. **核对策略组与分流模式**：回到主界面，长按右下角风车图标，确认运行模式为 **规则分流**（而非全部代理或全部直连），并在策略组中选中可用节点。
4. **按需开启重写与 MitM**：如果需要使用去广告或脚本功能，再分别进入 **重写 -> 引用** 添加规则，并进入 **MitM** 生成并信任本地根证书。

### 2. Stash 首次上手路径
1. **直接导入 Clash 订阅**：打开 Stash，点击首页的 **配置文件 -> 从 URL 下载**，直接粘贴机场提供的 Clash / Mihomo 订阅链接（与你在电脑端 [Clash Verge Rev](/clients/clash-verge-rev/) 上用的完全是同一个链接）。
2. **自动解析并选择策略组**：导入完成后，Stash 会自动渲染出所有策略组、节点列表与分流规则，点击测速并挑选延迟较低的节点。
3. **按需挂载覆写（Override）**：如果你想追加自定义直连域名、修改 DNS 或启用社区去广告模块，只需在 **覆写** 页面添加对应模块并勾选启用，无需改动原订阅文件。
4. **开启 iCloud 同步**：在设置中打开 iCloud 同步开关，你的 iPad、Mac 或 Apple TV 登录同一 Apple ID 后即可直接同步这套配置。

---

## 五、iOS 内存上限机制与长期稳定运行建议

很多 iOS 进阶用户在使用 Quantumult X 或 Stash 一段时间后，会遇到一个共性问题：“刚装好时稳如泰山，后来在网上找了一堆规则、脚本和去广告大合集全装进去，结果手机经常莫名其妙断网，或者锁屏几分钟 VPN 图标就消失了。”

这背后的技术原因并非软件本身有 Bug，而是苹果 iOS 系统的硬性限制：**所有代理客户端在后台运行的网络扩展进程（NEPacketTunnelProvider），都被系统严格限制在极小的内存配额内（通常为 50MB 左右）**。一旦后台进程的内存占用瞬间冲破红线，iOS 系统会毫不留情地直接强杀该进程，表现为手机突然断流或 VPN 图标消失。

为了保证长期稳定不掉线，使用这两款软件时都应遵循以下优化原则：
- **拒绝盲目堆砌超大规则集**：不要同时订阅多份功能重叠的十万级域名去广告列表，挑选 1–2 份精简、维护活跃的规则集即可。
- **优先使用高效的二进制规则或精简分流**：在 Stash 中优先使用适配 Mihomo 生态的轻量规则集（如 MRS 格式或精简版 GeoSite）；在 Quantumult X 中定期清理已经失效或不再使用的远程重写与脚本任务。
- **合理控制 MitM 解密范围**：HTTPS 解密会显著增加后台进程的内存与 CPU 消耗，只对确有需求的域名开启，不要把大量高频流媒体或图片 CDN 域名加入解密列表。

---

## 六、五大典型使用场景选型建议

看完两款软件的特点后，如果你还在犹豫，可以直接对照下面五个常见场景对号入座：

1. **电脑主力使用 Clash Verge Rev，希望手机端无缝衔接**  
   → **直接选 [Stash](/clients/stash/)**。同一套 Clash YAML 逻辑贯穿电脑与手机，学习成本几乎为零，维护起来最轻松。
2. **喜欢研究去广告脚本、HTTP 重写、抓包调试或精细化控制单个 App 请求**  
   → **直接选 [Quantumult X](/clients/quantumult-x/)**。在这方面，圈 X 的工具链完整度和社区现成脚本的丰富度依然处于第一梯队。
3. **拥有 iPhone + iPad + Mac + Apple TV 多台苹果设备**  
   → **优先选 [Stash](/clients/stash/)**。iCloud 跨端同步加上对 tvOS 的原生支持，能大幅降低多设备维护成本。
4. **机场或自建节点主力采用 Hysteria2 / VLESS Reality / TUIC 等新协议**  
   → **优先选 [Stash](/clients/stash/)**（或者更轻量的 [Shadowrocket](/clients/shadowrocket/)），避免因协议不兼容而无法使用。
5. **只想稳定翻墙、偶尔看看视频，不想花时间学任何规则或脚本**  
   → **其实没必要纠结这两款，直接用 [Shadowrocket](/clients/shadowrocket/) 即可**。省钱、省心、协议全，完全没必要为了用不上的高级功能多花冤枉钱。

---

## 七、从 Shadowrocket 平滑迁移到 Quantumult X 或 Stash 的实操建议

很多用户是在用了一两年 [Shadowrocket](/clients/shadowrocket/) 之后，才决定进阶购买 Quantumult X 或 Stash 的。迁移时最容易踩的坑，就是把原来的使用习惯直接生搬硬套过来，导致配置混乱甚至重复收费或断流。下面给出两套最稳妥的迁移路径：

### 1. 从 Shadowrocket 迁移到 Stash
- **订阅链接要换对**：Shadowrocket 默认使用的是通用 V2Ray/Base64 订阅，而 Stash 原生吃的是 **Clash / Mihomo YAML 订阅**。迁移时请直接回到机场后台，复制专门的 Clash 订阅链接导入 Stash，不要把原来的小火箭通用链接硬塞进 Stash。
- **保留原有自定义规则**：如果你之前在小火箭里手动加过几十条自定义直连或代理域名，不要直接改 Stash 下载下来的机场 YAML 文件，而是新建一个 **覆写（Override）** 文件把这些域名写进去，一劳永逸避免更新订阅时被覆盖。

### 2. 从 Shadowrocket 迁移到 Quantumult X
- **先搭框架再填节点**：不要在空白配置里直接导入节点就开始用，那样很容易因为缺少分流规则而变成全局代理或无法分流。建议先导入一份口碑可靠、结构清爽的基础分流配置模板，再把机场的圈 X 专属订阅填入 `[server_remote]` 区块。
- **循序渐进开启高级功能**：刚迁移完的前几天，建议先只开基础的分流与节点策略组，确认日常上网、支付与国内 App 全部正常后，再按需逐一添加 Rewrite 重写规则与 MitM 解密，这样一旦某个 App 出现异常，你能立刻定位是哪一条新规则引起的冲突。

---

## 八、安全下载、配置迁移与 MitM 隐私边界

### 1. 正版获取与账号安全
Quantumult X 与 Stash 均未在中国大陆区 App Store 上架，都需要使用非中国大陆地区（如美区、港区）的 Apple ID 登录 **App Store** 购买正版。请再次牢记：**绝对不要在系统“设置 -> iCloud”中登录陌生或共享 Apple ID**，以免设备被远程锁定；下载时认准正版英文名称与开发者，切勿下载名称雷同的仿冒软件。

### 2. 开启 MitM（HTTPS 解密）的安全边界
无论是 Quantumult X 还是 Stash，都支持通过安装并信任本地自签名根证书来开启 **MitM（中间人解密）**，从而对加密的 HTTPS 流量进行去广告或脚本重写。但这项功能是一把双刃剑：
- **只信任自己生成的本地证书**：不要随意导入他人打包好的未知证书。
- **严控解密主机名（Hostname）范围**：只对明确需要处理的域名开启解密，**绝对不要**将银行、支付、密码管理器、邮箱或社交核心域名加入 MitM 列表。
- **慎用来源不明的远程脚本**：任何能读取和修改 HTTPS 响应体的远程 JS 脚本，理论上都能看到该域名下的明文数据。引入社区脚本前，尽量选择开源透明、口碑可靠的项目。

### 3. 购买成本与跨平台授权考量
在决定下单之前，也可以把预算与设备数量纳入考量。Quantumult X 在 App Store 为一次性付费买断，购买后可在同一 Apple ID 下的 iPhone、iPad 与 Apple Silicon Mac 上安装使用；Stash 同样在 App Store 售卖，但不同平台版本（例如 iOS/iPadOS 与独立 macOS 版本或 tvOS 扩展）的授权政策可能随版本调整，购买前建议在 App Store 应用详情页仔细查看当前包含的设备平台与内购说明，避免重复消费。

---

## 九、常见问题排查指南

### 1. Quantumult X 导入机场订阅后，节点列表为空或策略组无法选中
**原因**：很多机场默认提供的链接是 Clash YAML 格式或通用 Base64 格式，圈 X 无法直接把 Clash 完整配置当作纯节点订阅解析。  
**解决**：在机场后台寻找专门标注为 **Quantumult X** 的订阅链接；如果机场未提供，可在安全的本地或可信转换工具中将订阅转换为圈 X 格式，并检查配置文件中 `[server_remote]` 的 `tag` 名称是否与 `[policy]` 中的引用一致。

### 2. Stash 导入某些旧版 Clash 订阅时提示配置错误
**原因**：部分老旧订阅包含已废弃的语法字段，或 YAML 缩进存在不规范之处。  
**解决**：先确认复制的是机场最新的 Clash/Meta 订阅链接；如果仍报错，可以点击 Stash 的错误日志查看具体报错行号，或通过覆写（Override）修正冲突的 DNS/规则字段。

### 3. 开启重写或去广告模块后，某个国内 App 闪退、白屏或无法登录
**原因**：去广告规则或 MitM 解密误伤了该 App 的正常业务接口或证书校验（SSL Pinning）。  
**解决**：临时关闭对应的重写规则或模块，确认恢复正常后，将该 App 的相关域名从 MitM 的 Hostname 列表中排除，或者在分流规则中将其强制设为 `DIRECT`（直连）。

### 4. 策略组里开启了自动测速，但感觉节点一直不切换
**原因**：自动测速（url-test）通常设有固定的测试间隔（如 300 秒）和容差阈值（tolerance，如 50ms–100ms），只有当其他节点比当前节点快出超过容差值、或者当前节点彻底超时时，才会触发切换，这是为了防止频繁跳 IP 导致游戏掉线或网站风控。  
**解决**：如果希望立即切换，直接手动点击测速并切到目标节点，或将策略组改为手动选择（select）模式。

### 5. 多台苹果设备之间 iCloud 同步延迟或配置冲突
**原因**：Stash 依赖苹果 iCloud Drive 进行跨端配置同步，如果某台设备的 iCloud 存储空间已满、系统关闭了 Stash 的 iCloud 权限，或在两台设备上几乎同时修改了同一份覆写文件，就可能出现同步延迟或版本冲突。  
**解决**：在各台设备的系统设置中确认 iCloud 空间充足且已允许 Stash 使用 iCloud；修改覆写或订阅后，等待数秒让云端完成上传，再在另一台设备打开 Stash 即可平稳同步。

---

## 总结

[Quantumult X](/clients/quantumult-x/) 与 [Stash](/clients/stash/) 都是 iOS 平台上极其优秀的专业工具，没有绝对的谁强谁弱，只有适不适合你的使用习惯：**追求极致重写与脚本自由度，选 Quantumult X；追求与桌面端 Clash/Mihomo 无缝协同及苹果全家桶同步，选 Stash。** 在下单前，先核对好自己的主力节点协议与日常需求，就能做出不后悔的选择。
