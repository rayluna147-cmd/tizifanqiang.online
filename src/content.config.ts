import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const sourceItemSchema = z.object({
  title: z.string(),
  url: z.string().url().optional(),
  type: z.enum(['provider', 'independent_test', 'third_party', 'official_docs']).default('official_docs'),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    summary: z.string(),
    category: z.enum([
      '梯子推荐',
      '品牌评测',
      '线路与IP',
      '协议百科',
      '客户端百科',
      '设备指南',
      '教程与排障',
    ]),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    coverVariant: z.enum(['network', 'clients', 'ranking', 'protocol', 'ip', 'guide']).default('network'),
    editorNote: z.string().default('本文由梯子研究所编辑部整理编写，所有技术概念与选购维度均基于公开资料与协议规范核对。'),
    faq: z.array(faqItemSchema).default([]),
    sources: z.array(sourceItemSchema).default([]),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

const planSchema = z.object({
  id: z.string(),
  name: z.string(),
  billingCycle: z.enum(['月付', '季付', '半年付', '年付', '多年付', '一次性套餐', '流量套餐']),
  priceCny: z.number().nullable(),
  priceDisplay: z.string(),
  trafficGb: z.number().nullable(),
  trafficDisplay: z.string(),
  deviceLimit: z.string(),
  speedLimit: z.string().default('待核验'),
  notes: z.string().optional(),
});

const brands = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    englishName: z.string(),
    slug: z.string(),
    logo: z.string().optional(),
    summary: z.string(),
    officialUrl: z.string().url().nullable().default(null),
    affiliateUrl: z.string().url().nullable().default(null),
    couponCode: z.string().nullable().default(null),
    rankOrder: z.number().int().positive(),
    featured: z.boolean().default(false),
    status: z.enum(['published', 'draft', 'archived']).default('draft'),
    plans: z.array(planSchema).default([]),
    startingPriceDisplay: z.string().default('暂未核验'),
    supportedSystems: z.array(z.string()).default([]),
    compatibleClients: z.array(z.string()).default([]),
    lineFeatures: z.array(z.string()).default([]),
    ipTypes: z.array(z.string()).default([]),
    protocols: z.array(z.string()).default([]),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    suitableFor: z.array(z.string()).default([]),
    testRecords: z.array(z.object({
      date: z.string(),
      scope: z.string(),
      result: z.string(),
    })).default([]),
    sources: z.array(sourceItemSchema).default([]),
    lastVerifiedAt: z.string(),
    faq: z.array(faqItemSchema).default([]),
    relatedArticles: z.array(z.string()).default([]),
  }),
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/clients' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    shortTitle: z.string(),
    category: z.enum(['Clash 生态', 'iOS 客户端', '多平台客户端', '代理内核']),
    entityType: z.enum(['客户端', '内核', '客户端与内核']),
    maintenanceStatus: z.enum(['活跃维护', '社区维护', '已停止维护']),
    replacementNote: z.string().optional(),
    summary: z.string(),
    systems: z.array(z.string()),
    features: z.array(z.string()),
    officialRepo: z.string().nullable().default(null),
    downloadChannel: z.string(),
    supportedFormats: z.array(z.string()),
    supportedProtocols: z.array(z.string()),
    quickStart: z.array(z.string()),
    sections: z.array(z.object({
      heading: z.string(),
      body: z.array(z.string()),
      bullets: z.array(z.string()).optional(),
    })).default([]),
    relatedArticles: z.array(z.string()).default([]),
    faq: z.array(faqItemSchema).default([]),
    updatedAt: z.string(),
  }),
});

export const collections = {
  articles,
  brands,
  clients,
};
