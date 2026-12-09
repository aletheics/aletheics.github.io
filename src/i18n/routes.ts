import type { Lang } from './ui';

export const pathFor = (lang: Lang, path = '') => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const prefix = lang === 'en' ? '/en' : '';
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
};

export const notePath = (lang: Lang, slug: string) => pathFor(lang, `notes/${slug}`);
