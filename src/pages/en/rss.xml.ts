import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { noteSlug, sortNotes } from '../../lib/notes';

export async function GET(context: APIContext) {
  const notes = sortNotes(await getCollection('notes', ({ data }) => data.lang === 'en'));

  return rss({
    title: 'Aletheic · Notes',
    description: 'Notes on decisions made while building, and questions still open.',
    site: context.site ?? 'https://aletheics.github.io',
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.description,
      link: `/en/notes/${noteSlug(note.id)}/`,
    })),
    customData: '<language>en</language>',
  });
}
