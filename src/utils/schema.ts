/**
 * JSON-LD Schema 工具函數
 * 用於生成結構化資料，最佳化 SEO 和 AI 搜尋引擎
 */

import { siteConfig } from '@/data/site';

// ============================================
// 類型定義
// ============================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url?: string;
}

export interface TechArticleData {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  /** absolute image URL */
  image?: string;
  keywords?: string[];
  proficiencyLevel?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  /** the work this page explains (e.g. a BIP and its authors) */
  about?: Record<string, unknown>;
}

export interface WebPageData {
  title: string;
  description: string;
  url: string;
  dateModified?: string;
}

/** Bylines that mean the site itself (not a named person): emitted as the Organization. */
const SITE_AUTHORS = new Set(['21dev', '21dev.org', '21dev.org 編輯部']);

export function isSiteAuthor(author: string): boolean {
  return SITE_AUTHORS.has(author.trim());
}

/**
 * Absolute URL of a site path. Page paths get the trailing slash the site
 * serves (and the canonical uses), so JSON-LD never names a URL that 308s;
 * file paths (`/og-image.png`), queries and fragments are left alone.
 */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  let p = path.startsWith('/') ? path : `/${path}`;
  if (!/[?#]/.test(p) && !/\.[a-z0-9]+$/i.test(p) && !p.endsWith('/')) p += '/';
  return `${siteConfig.url}${p}`;
}

/** Stable node ids so every page's WebSite / Organization refer to one entity. */
export const WEBSITE_ID = `${siteConfig.url}/#website`;
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

/** Raster logo (Google does not take SVG for Organization.logo); 512×512 PNG in public/. */
export const ORGANIZATION_LOGO = {
  '@type': 'ImageObject',
  url: `${siteConfig.url}/android-chrome-512x512.png`,
  width: 512,
  height: 512,
} as const;

/** Publisher reference used inside Article-type nodes. */
export function publisherRef() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl('/'),
    logo: ORGANIZATION_LOGO,
  };
}

/**
 * 生成 WebSite schema（每頁都輸出）
 * SearchAction 指向 /search/?q=（站內搜尋頁讀 q 參數；帶斜線避免 308 轉址）
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    inLanguage: siteConfig.locale,
    publisher: publisherRef(),
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// ============================================
// Schema 生成函數
// ============================================

/**
 * 生成 FAQPage schema
 * 用於常見問題頁面，提高在搜尋結果中顯示 FAQ 的機會
 */
export function generateFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * 生成 BreadcrumbList schema
 * 用於麵包屑導航，幫助搜尋引擎理解網站結構
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && { item: absoluteUrl(item.url) }),
    })),
  };
}

/**
 * 生成 TechArticle schema
 * 用於技術文章，包含 BIP 文件和教程
 */
export function generateTechArticleSchema(article: TechArticleData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.url),
    inLanguage: 'zh-Hant',
    ...(article.proficiencyLevel && { proficiencyLevel: article.proficiencyLevel }),
    ...(article.keywords && { keywords: article.keywords.join(', ') }),
    ...(article.datePublished && { datePublished: article.datePublished }),
    ...(article.dateModified && { dateModified: article.dateModified }),
    ...(article.image && { image: article.image }),
    ...(article.about && { about: article.about }),
    author:
      article.author && !isSiteAuthor(article.author)
        ? { '@type': 'Person', name: article.author }
        : {
            '@type': 'Organization',
            '@id': ORGANIZATION_ID,
            name: siteConfig.name,
            url: absoluteUrl('/'),
          },
    ...(siteConfig.owner.editor && {
      editor: {
        '@type': 'Person',
        name: siteConfig.owner.editor.name,
        ...(siteConfig.owner.editor.url && { url: siteConfig.owner.editor.url }),
      },
    }),
    publisher: publisherRef(),
  };
}

/**
 * 生成 WebPage schema
 * 用於一般頁面
 */
export function generateWebPageSchema(page: WebPageData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: absoluteUrl(page.url),
    inLanguage: 'zh-Hant',
    ...(page.dateModified && { dateModified: page.dateModified }),
    isPartOf: {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: siteConfig.name,
      url: absoluteUrl('/'),
    },
  };
}

/**
 * 生成 HowTo schema
 * 用於教程和指南類內容
 */
export function generateHowToSchema(
  name: string,
  description: string,
  steps: { name: string; text: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/**
 * 生成 Book schema
 * 用於書籍頁面
 */
export function generateBookSchema(book: {
  name: string;
  author: string;
  description: string;
  url: string;
  image?: string;
  isbn?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.name,
    author: {
      '@type': 'Person',
      name: book.author,
    },
    description: book.description,
    url: absoluteUrl(book.url),
    inLanguage: 'zh-Hant',
    ...(book.image && { image: book.image }),
    ...(book.isbn && { isbn: book.isbn }),
  };
}

/**
 * 生成 EducationalOrganization schema
 * 用於網站整體的教育機構標識
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl('/'),
    logo: ORGANIZATION_LOGO,
    image: ORGANIZATION_LOGO.url,
    description: siteConfig.description,
    sameAs: [siteConfig.social.github, siteConfig.social.twitter],
    knowsAbout: [
      'Bitcoin',
      'Lightning Network',
      'Nostr Protocol',
      'Cryptocurrency',
      'Blockchain Technology',
    ],
  };
}

/**
 * Course schema 類型定義
 */
export interface CourseData {
  name: string;
  description: string;
  url: string;
  provider?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  duration?: string;
  modules?: { name: string; description?: string }[];
  keywords?: string[];
}

/**
 * 生成 Course schema
 * 用於學習路徑和課程頁面，提高在教育類搜尋結果中的可見度
 */
export function generateCourseSchema(course: CourseData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url: absoluteUrl(course.url),
    inLanguage: 'zh-Hant',
    provider: {
      '@type': 'Organization',
      name: course.provider || siteConfig.name,
      url: absoluteUrl('/'),
    },
    ...(course.difficulty && {
      educationalLevel: course.difficulty,
    }),
    ...(course.duration && {
      timeRequired: course.duration,
    }),
    ...(course.keywords && {
      keywords: course.keywords.join(', '),
    }),
    ...(course.modules &&
      course.modules.length > 0 && {
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: `${course.modules.length} modules`,
        },
        syllabusSections: course.modules.map((module, index) => ({
          '@type': 'Syllabus',
          position: index + 1,
          name: module.name,
          ...(module.description && { description: module.description }),
        })),
      }),
  };
}

/**
 * 生成 ItemList schema
 * 用於課程列表頁面，展示多個學習路徑
 */
export function generateCourseListSchema(
  courses: { name: string; url: string; description: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '學習路徑',
    description: 'Bitcoin 技術學習課程列表',
    numberOfItems: courses.length,
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: course.name,
        description: course.description,
        url: absoluteUrl(course.url),
        provider: {
          '@type': 'Organization',
          name: siteConfig.name,
        },
      },
    })),
  };
}

// ============================================
// Person Schema (用於重要人物頁面)
// ============================================

export interface PersonData {
  name: string;
  description: string;
  url: string;
  jobTitle?: string;
  image?: string;
  sameAs?: string[];
  knowsAbout?: string[];
  nationality?: string;
}

/**
 * 生成 Person schema
 * 用於重要人物頁面，提升 Rich Snippets 顯示
 */
export function generatePersonSchema(person: PersonData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    description: person.description,
    url: absoluteUrl(person.url),
    ...(person.jobTitle && { jobTitle: person.jobTitle }),
    ...(person.image && { image: person.image }),
    ...(person.sameAs && person.sameAs.length > 0 && { sameAs: person.sameAs }),
    ...(person.knowsAbout && person.knowsAbout.length > 0 && { knowsAbout: person.knowsAbout }),
    ...(person.nationality && { nationality: person.nationality }),
  };
}

/**
 * 生成 ProfilePage schema
 * 用於人物簡介頁面
 */
export function generateProfilePageSchema(person: PersonData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: person.name,
      description: person.description,
      ...(person.jobTitle && { jobTitle: person.jobTitle }),
      ...(person.image && { image: person.image }),
      ...(person.sameAs && person.sameAs.length > 0 && { sameAs: person.sameAs }),
      ...(person.knowsAbout && person.knowsAbout.length > 0 && { knowsAbout: person.knowsAbout }),
    },
    url: absoluteUrl(person.url),
    inLanguage: 'zh-Hant',
    isPartOf: {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: siteConfig.name,
      url: absoluteUrl('/'),
    },
  };
}
