import type { BlogPost } from '../types';
import { blogPosts } from './blogPosts';
import { categoryPath, findBlogCategory, findCategoryByName, type BlogCategory } from './blogCategories';
import { services } from './services';
import { servicesEnabled } from './features';
import { mediationAreas } from './mediation';
import { ebooks, ebookPath, findEbook, type Ebook } from './ebooks';
import { siteUrl, siteName, authorName, contactEmail, defaultCover, defaultShareImage, pageShareImage, pageUrl, navItems, normalizePath, getPageMetadata, fullTitle, tiktokUrl, mediationPath } from './site';

const restoredAt = '2026-12-01';

export const postModifiedAt = (post: BlogPost) => post.updatedAt || post.publishedAt;
export const latestPostDate = (posts: BlogPost[]) => posts.map(postModifiedAt).sort().at(-1);
export const pageModifiedAt = (pathname: string) => {
  const path = normalizePath(pathname);
  const ebook = findEbook(path);
  if (ebook) return ebook.updatedAt;
  const post = blogPosts.find(post => path === `/blog/${post.slug}`);
  if (post) return postModifiedAt(post);
  const category = findBlogCategory(path);
  if (category) return [category.updatedAt, latestPostDate(blogPosts.filter(post => post.category === category.name))].filter(Boolean).sort().at(-1);
  if (path === '/blog') return latestPostDate(blogPosts);
  // The home cards show publication dates, not edits to article bodies.
  if (path === '/') return [restoredAt, ...blogPosts.map(post => post.publishedAt)].sort().at(-1);
  if (['/praktyka', '/o-mnie', '/kontakt', '/nota-prawna', '/wazne-informacje', '/polityka-prywatnosci', normalizePath(mediationPath)].includes(path)) return restoredAt;
  if (path === '/e-booki') return ebooks.map(ebook => ebook.updatedAt).sort().at(-1);
};

const websiteSchema = {
  '@type': 'WebSite', '@id': `${pageUrl('/')}#website`, name: siteName, url: pageUrl('/'), inLanguage: 'pl-PL',
};
const publisherLogo = { '@type': 'ImageObject', url: `${siteUrl}/apple-touch-icon.png`, width: 180, height: 180 };
const authorSchema = {
  '@type': 'Person', '@id': `${pageUrl('/o-mnie')}#person`, name: authorName, jobTitle: 'Prawnik',
  url: pageUrl('/o-mnie'), image: `${siteUrl}${defaultCover}`,
  knowsAbout: ['Prawo medyczne', 'Dokumentacja prawna', 'Analiza umów'],
};
const legalServiceSchema = {
  '@type': 'LegalService', '@id': `${pageUrl('/')}#organization`, name: siteName, url: pageUrl('/'),
  image: `${siteUrl}${defaultShareImage.url}`, logo: publisherLogo, email: contactEmail,
  ...(servicesEnabled ? { priceRange: services.find(service => service.number === '02')?.price } : {}), founder: authorSchema,
  areaServed: { '@type': 'Country', name: 'Polska' },
  sameAs: [tiktokUrl],
};
const mediationSchema = {
  '@type': 'Service', '@id': `${pageUrl(mediationPath)}#service`,
  name: 'Mediacje pozasądowe', url: pageUrl(mediationPath),
  serviceType: mediationAreas.map(area => area.title),
  provider: { '@id': legalServiceSchema['@id'] },
};
export type BreadcrumbItem = { name: string; path: string };
const homeCrumb = { name: siteName, path: '/' };
export const blogBreadcrumbs = (category?: BlogCategory): BreadcrumbItem[] => [
  homeCrumb, { name: 'Blog', path: '/blog/' },
  ...(category ? [{ name: category.name, path: categoryPath(category) }] : []),
];
export const ebookBreadcrumbs = (ebook: Ebook): BreadcrumbItem[] => [
  homeCrumb, { name: 'E-booki', path: '/e-booki/' }, { name: ebook.title, path: ebookPath(ebook) },
];

const breadcrumbSchema = (items: BreadcrumbItem[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: pageUrl(item.path) })),
});

const bookSchema = (ebook: Ebook) => ({
  '@type': 'Book', '@id': `${pageUrl(ebookPath(ebook))}#book`, url: pageUrl(ebookPath(ebook)), name: ebook.title,
  author: { '@type': 'Person', '@id': authorSchema['@id'], name: ebook.author, url: authorSchema.url },
  inLanguage: 'pl-PL',
  bookFormat: 'https://schema.org/EBook', numberOfPages: ebook.pages,
  description: ebook.description, image: `${siteUrl}${ebook.cover}`,
  encoding: { '@type': 'MediaObject', contentUrl: `${siteUrl}${ebook.file}`, encodingFormat: 'application/pdf' },
  mainEntityOfPage: { '@id': `${pageUrl(ebookPath(ebook))}#webpage` },
});

// The build and in-page category navigation use exactly the same metadata graph.
export function getPageSchema(pathname: string) {
  const path = normalizePath(pathname);
  const metadata = getPageMetadata(path);
  if (metadata.noindex) return undefined;
  const category = findBlogCategory(path);
  const ebook = findEbook(path);
  const post = blogPosts.find(post => path === `/blog/${post.slug}`);
  const image = pageShareImage(metadata);
  const webpage = {
    '@type': 'WebPage', '@id': `${pageUrl(path)}#webpage`, name: fullTitle(metadata.title),
    description: metadata.description, url: pageUrl(path), inLanguage: 'pl-PL', isPartOf: { '@id': websiteSchema['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}${image.url}`, width: image.width, height: image.height, caption: image.alt },
  };
  const graph: Record<string, unknown>[] = [websiteSchema];
  if (ebook) {
    graph.push({
      ...webpage, dateModified: ebook.updatedAt, mainEntity: { '@id': `${pageUrl(path)}#book` },
    }, bookSchema(ebook), breadcrumbSchema(ebookBreadcrumbs(ebook)));
  } else if (post) {
    const postCategory = findCategoryByName(post.category);
    const articleId = `${pageUrl(path)}#article`;
    graph.push({
      ...webpage, mainEntity: { '@id': articleId },
    }, {
      '@type': 'BlogPosting', '@id': articleId, headline: post.title, description: post.excerpt,
      image: [`${siteUrl}${post.coverImage || defaultCover}`], datePublished: post.publishedAt, dateModified: postModifiedAt(post),
      inLanguage: 'pl-PL', keywords: post.keywords?.join(', '), articleSection: post.category,
      mainEntityOfPage: { '@id': webpage['@id'] }, author: authorSchema,
      publisher: { '@type': 'Organization', '@id': legalServiceSchema['@id'], name: siteName, url: pageUrl('/'), logo: publisherLogo },
    }, breadcrumbSchema([
      ...blogBreadcrumbs(postCategory),
      { name: post.title, path },
    ]));
  } else if (category || path === '/blog') {
    const posts = category ? blogPosts.filter(post => post.category === category.name) : blogPosts;
    graph.push({
      ...webpage, '@type': 'CollectionPage', dateModified: pageModifiedAt(path),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: posts.map((post, index) => ({
          '@type': 'ListItem', position: index + 1, name: post.title, url: pageUrl(`/blog/${post.slug}`),
        })),
      },
    }, breadcrumbSchema(blogBreadcrumbs(category)));
  } else {
    const pageSchema = path === '/o-mnie' ? { ...webpage, '@type': 'ProfilePage', mainEntity: authorSchema }
      : path === '/e-booki' ? {
        ...webpage, '@type': 'CollectionPage', dateModified: pageModifiedAt(path),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ebooks.map((ebook, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: bookSchema(ebook),
          })),
        },
      } : path === normalizePath(mediationPath) ? { ...webpage, mainEntity: { '@id': mediationSchema['@id'] } } : webpage;
    graph.push(pageSchema);
    if (path === '/' || path === '/uslugi') graph.push(legalServiceSchema);
    if (path === normalizePath(mediationPath)) graph.push(legalServiceSchema, mediationSchema);
    if (path !== '/') graph.push(breadcrumbSchema([
      { name: siteName, path: '/' },
      { name: navItems.find(item => normalizePath(item.href) === path)?.label || metadata.title, path },
    ]));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
