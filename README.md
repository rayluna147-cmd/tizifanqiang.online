# TIZI｜梯子研究所 (`tizifanqiang.online`)

基于 **Astro + TypeScript + Markdown + Pagefind** 构建的高端独立品牌网站、机场品牌数据库与客户端百科。

## 快速命令

```bash
npm install
npm run dev              # 本地开发
npm run check            # Astro + TypeScript 类型检查
npm run validate:content # 内容与数据库字段校验
npm run build            # 静态构建 + Pagefind 中文搜索索引
npm run check:links      # 扫描 dist/ 校验全站内部链接
```

## 品牌数据库管理

- 品牌数据目录：`src/content/brands/`（JSON 格式，数量无上限）
- 首页精选数量：在 `src/data/site.ts` 中调整 `featuredLimit`（默认 `6`）
- **新增机场品牌**：复制任意草稿模板为 `src/content/brands/<slug>.json`，填入真实核验资料并将 `"status": "published"`，重新构建即可自动生成品牌详情页、更新首页精选、套餐价格与排行榜。
- **修改套餐价格**：编辑对应品牌 JSON 中的 `plans` 数组与 `startingPriceDisplay`，同步更新 `lastVerifiedAt`。
- **修改排行榜顺序**：调整各品牌 JSON 中的 `rankOrder` 整数值（数字越小越靠前）。

## Cloudflare Pages 部署说明

1. 将仓库推送至 GitHub（主分支 `main`）。
2. 登录 Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
3. 选择本仓库，配置如下：
   - **Framework preset**: `Astro`
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`（项目根目录）
4. 在 Custom domains 中绑定 `tizifanqiang.online`。

## Bing Webmaster Tools & Google Search Console

- **Sitemap**: `https://tizifanqiang.online/sitemap-index.xml`
- **Robots**: `https://tizifanqiang.online/robots.txt`
- **RSS**: `https://tizifanqiang.online/rss.xml`
- **IndexNow**: 将密钥保存在环境变量 `INDEXNOW_KEY` 中，并通过 `scripts/indexnow/submit.mjs` 按需提交更新 URL（切勿将密钥写入前端或公开仓库）。
