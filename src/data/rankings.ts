export const RANKING_META = {
  lastUpdated: '2026-11-29',
  methodologySummary:
    '梯子研究所排行榜采用人工编辑排序与公开资料核验相结合的方式，重点考察套餐透明度、线路架构说明、客户端兼容性及长期可用性记录。不生成无依据的虚假百分比评分。',
  criteria: [
    {
      title: '套餐与价格透明度',
      desc: '核验月付、季付、年付及流量套餐的计费周期、流量口径、设备数限制与是否公开注明倍率规则。',
    },
    {
      title: '线路与架构清晰度',
      desc: '区分直连、国内中转、BGP 多线与 IPLC/IEPL 专线，明确标注哪些属于服务商公开说明、哪些属于独立测试。',
    },
    {
      title: '客户端与协议兼容',
      desc: '检查对 Clash Verge Rev（Mihomo）、Shadowrocket、Quantumult X、Stash、v2rayN、v2rayNG 及 sing-box 的订阅支持。',
    },
    {
      title: '资料时效与风险提示',
      desc: '所有收录品牌均标注最近核验日期；未完成核验的品牌以草稿模板保存，不公开展示虚假价格与链接。',
    },
  ],
};
