import { getCollection } from 'astro:content';
import { projects } from '../data/projects';
import { notePath, pathFor } from '../i18n/routes';
import { t, type Lang } from '../i18n/ui';
import { noteSlug, plainText, sortNotes } from './notes';

export interface SearchItem {
  id: string;
  type: 'note' | 'project' | 'page';
  title: string;
  description: string;
  body: string;
  tags: string[];
  date: string;
  url: string;
}

const pageCopy = {
  zh: {
    home: {
      title: '首页',
      description: '构建帮助人思考和写代码的工具，记录做东西时的判断。',
    },
    projects: {
      title: t('zh', 'nav_projects'),
      description: '正在构建的开源工具：OpenContinue 和 Zeno。',
    },
    notes: {
      title: t('zh', 'nav_writing'),
      description: '记录做东西时的判断，以及还没想清楚的问题。',
    },
    about: {
      title: t('zh', 'nav_about'),
      description: '关于 aletheic，以及名字的来源。',
    },
  },
  en: {
    home: {
      title: 'Home',
      description:
        'Building tools for thinking and coding, and writing about the decisions behind them.',
    },
    projects: {
      title: t('en', 'nav_projects'),
      description: 'Open-source tools in progress: OpenContinue and Zeno.',
    },
    notes: {
      title: t('en', 'nav_writing'),
      description: 'Notes on decisions made while building, and questions still open.',
    },
    about: {
      title: t('en', 'nav_about'),
      description: 'About aletheic and where the name comes from.',
    },
  },
} as const;

export const buildSearchIndex = async (lang: Lang): Promise<SearchItem[]> => {
  const notes = sortNotes(await getCollection('notes', ({ data }) => data.lang === lang));

  const noteItems: SearchItem[] = notes.map((note) => ({
    id: `note-${note.id}`,
    type: 'note',
    title: note.data.title,
    description: note.data.description,
    body: plainText(note.body ?? ''),
    tags: [...note.data.tags],
    date: note.data.date.toISOString(),
    url: notePath(lang, noteSlug(note.id)),
  }));

  const projectItems: SearchItem[] = projects.map((project) => ({
    id: `project-${project.name.toLowerCase()}`,
    type: 'project',
    title: project.name,
    description: project.tagline[lang],
    body: [project.note[lang], project.stack.join(' '), project.license].join(' '),
    tags: [...project.stack, project.license],
    date: '',
    url: project.page ? pathFor(lang, project.page) : project.url,
  }));

  const pages = pageCopy[lang];
  const pageItems: SearchItem[] = [
    {
      ...pages.home,
      id: 'page-home',
      type: 'page',
      body: pages.home.description,
      tags: [],
      date: '',
      url: pathFor(lang),
    },
    {
      ...pages.projects,
      id: 'page-projects',
      type: 'page',
      body: pages.projects.description,
      tags: [],
      date: '',
      url: pathFor(lang, 'projects'),
    },
    {
      ...pages.notes,
      id: 'page-notes',
      type: 'page',
      body: pages.notes.description,
      tags: [],
      date: '',
      url: pathFor(lang, 'notes'),
    },
    {
      ...pages.about,
      id: 'page-about',
      type: 'page',
      body: pages.about.description,
      tags: [],
      date: '',
      url: pathFor(lang, 'about'),
    },
  ];

  return [...noteItems, ...projectItems, ...pageItems];
};
