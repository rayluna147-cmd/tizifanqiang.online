import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '@/data/site';

export async function getPublishedBrands(): Promise<CollectionEntry<'brands'>[]> {
  const all = await getCollection('brands');
  return all
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.rankOrder - b.data.rankOrder);
}

export async function getFeaturedBrands(limit = SITE.featuredLimit): Promise<CollectionEntry<'brands'>[]> {
  const published = await getPublishedBrands();
  const featured = published.filter((entry) => entry.data.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
}

export async function getDraftBrandsCount(): Promise<number> {
  const all = await getCollection('brands');
  return all.filter((entry) => entry.data.status === 'draft').length;
}

export async function getPublishedArticles(): Promise<CollectionEntry<'articles'>[]> {
  const all = await getCollection('articles');
  return all
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => b.data.updatedAt.getTime() - a.data.updatedAt.getTime());
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString().slice(0, 10);
}
