import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { noteSlug, sortNotes } from '../lib/notes';

export async function GET(context: APIContext) {
  const notes = sortNotes(await getCollection('notes', ({ data }) => data.lang === 'zh'));

  return rss({
    title: 'Aletheic · 笔记',
    description: '记录做东西时的判断，以及还没想清楚的问题。',
    site: context.site ?? 'https://aletheics.github.io',
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.description,
      link: `/notes/${noteSlug(note.id)}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
