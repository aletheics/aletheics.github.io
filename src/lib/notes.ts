import type { CollectionEntry } from 'astro:content';

export const noteSlug = (id: string) => id.split('/').pop() ?? id;

export const formatDate = (date: Date) => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
};

export const sortNotes = (notes: CollectionEntry<'notes'>[]) =>
  [...notes].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const plainText = (markdown: string) =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_>~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
