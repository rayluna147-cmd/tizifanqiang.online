import { getCollection } from 'astro:content';
import { STATIC_PAGES } from '@/data/staticPages';
import { getPublishedArticles, getPublishedBrands } from '@/utils/brands';

export async function GET() {
  const articles = await getPublishedArticles();
  const clients = await getCollection('clients');
  const brands = await getPublishedBrands();

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      url: `/articles/${a.id}/`,
      category: a.data.category,
      excerpt: a.data.summary,
      keywords: [a.data.primaryKeyword, ...a.data.tags].join(' '),
    })),
    ...clients.map(({ data: c }) => ({
      title: `${c.name} — ${c.shortTitle}`,
      url: `/clients/${c.slug}/`,
      category: '客户端百科',
      excerpt: c.summary,
      keywords: [c.name, c.category, ...c.systems, ...c.supportedProtocols].join(' '),
    })),
    ...brands.map(({ data: b }) => ({
      title: `${b.name} (${b.englishName})`,
      url: `/brands/${b.slug}/`,
      category: '品牌档案',
      excerpt: b.summary,
      keywords: [b.name, b.englishName, ...b.lineFeatures, ...b.compatibleClients].join(' '),
    })),
    ...STATIC_PAGES.map((p) => ({
      title: p.title,
      url: `/${p.slug}/`,
      category: p.parentLabel || '专题',
      excerpt: p.description,
      keywords: `${p.slug} ${p.title} ${p.description}`,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
