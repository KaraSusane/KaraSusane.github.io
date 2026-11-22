import { blogPosts } from './blogPosts';
import { legalPages } from './legalPages';
import { findBlogCategory } from './blogCategories';
import { findEbook } from './ebooks';

export const siteUrl = 'https://pismowsprawie.pl';
export const siteName = 'Pismo w Sprawie';
export const authorName = 'Karolina Zdrojek';
export const contactEmail = 'pismowsprawie@gmail.com';
export const tiktokUrl = 'https://www.tiktok.com/@pismowsprawie';
export const defaultCover = '/karolina-zdrojek-portret-2026.jpg';
export const defaultShareImage = { url: '/og-mediacje.jpg', width: 1200, height: 630, alt: 'Pismo w Sprawie – mediacje prowadzone przez Karolinę Zdrojek' };
export const mailto = (subject?: string) => `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
export const mediationPath = '/mediacje/';
export const mediationContactPath = '/kontakt/';
export const mediationMail = mailto('Zapytanie o mediację');
export const mailCtaLabel = 'Zapytaj o mediację';
export const legacyPracticePath = '/praktyka';
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
// Search results cut titles at roughly 60 characters, so the brand is added only when it fits.
export const fullTitle = (title: string) => {
  const branded = `${title} | ${siteName}`;
  return branded.length <= 60 ? branded : title;
};
export const pageUrl = (path: string) => `${siteUrl}${normalizePath(path) === '/' ? '/' : `${normalizePath(path)}/`}`;

export const navItems = [
  { label: 'O mnie', href: '/o-mnie/' },
  { label: 'Mediacje', href: mediationPath },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakt', href: '/kontakt/' },
  { label: 'E-booki', href: '/e-booki/' },
];

export type PageMetadata = {
  title: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  noindex?: boolean;
};

export const standardPages: Record<string, PageMetadata> = {
  '/': { title: 'Mediacje z Karoliną Zdrojek', description: 'Pismo w Sprawie prowadzi dobrowolne i poufne mediacje pozasądowe. Poznaj Karolinę Zdrojek, zakres mediacji i sposób rozpoczęcia rozmowy.' },
  '/o-mnie': { title: 'Karolina Zdrojek – mediator', description: 'Poznaj Karolinę Zdrojek, założycielkę Pismo w Sprawie. Prowadzi mediacje pozasądowe i pomaga stronom samodzielnie szukać porozumienia.' },
  [normalizePath(mediationPath)]: { title: 'Mediacje pozasądowe – rodzaje i przebieg', description: 'Mediacje szkolne, cywilne, rodzinne, gospodarcze, medyczne i pracownicze. Sprawdź, jak wygląda mediacja i o co zapytać przed spotkaniem.' },
  '/blog': { title: 'Blog prawny - prawo w życiu codziennym', description: 'Praktyczne artykuły i analizy prawne: prawo medyczne, prawa pacjenta, RODO, rękojmia przy zakupie auta, dziedziczenie ustawowe i mediacje.' },
  '/kontakt': { title: 'Kontakt w sprawie mediacji', description: `Zapytaj Karolinę Zdrojek o możliwość mediacji, jej termin, formę i koszty. Kontakt mailowy z Pismo w Sprawie: ${contactEmail}.` },
  '/e-booki': { title: 'E-booki prawne - przewodnik po RODO', description: 'Autorskie publikacje Karoliny Zdrojek. Pobierz praktyczny przewodnik prawny po ochronie danych osobowych w firmie: 66 stron o RODO, przykłady i checklisty.', image: '/ebooks/przewodnik-po-rodo-og.jpg', imageWidth: 1200, imageHeight: 630, imageAlt: 'Okładka e-booka o RODO w firmie' },
  ...Object.fromEntries(Object.entries(legalPages).map(([path, page]) => [path, { title: page.title, description: page.description }])),
};

export const pageShareImage = (page: PageMetadata) => page.image
  ? { url: page.image, width: page.imageWidth, height: page.imageHeight, alt: page.imageAlt || page.title }
  : defaultShareImage;

export function getPageMetadata(pathname: string): PageMetadata {
  const path = normalizePath(pathname);
  const standard = standardPages[path];
  if (standard) return standard;
  const ebook = findEbook(path);
  if (ebook) return { title: ebook.seoTitle, description: ebook.seoDescription, image: ebook.shareImage, imageWidth: 1200, imageHeight: 630, imageAlt: `Okładka e-booka: ${ebook.title}` };
  const category = findBlogCategory(path);
  if (category) return { title: `${category.name} - artykuły prawne`, description: category.description };
  const post = blogPosts.find(post => path === `/blog/${post.slug}`);
  if (post?.coverImage) return { title: post.seoTitle || post.title, description: post.excerpt, image: post.coverImage, imageWidth: post.coverWidth, imageHeight: post.coverHeight, imageAlt: post.coverAlt || post.title };
  if (post) return { title: post.seoTitle || post.title, description: post.excerpt };
  return { title: 'Nie znaleziono strony', description: 'Ten adres nie istnieje. Przejdź na stronę główną Pismo w Sprawie.', noindex: true };
}
