export type Lang = 'zh' | 'en';

export const otherLang = (lang: Lang): Lang => (lang === 'zh' ? 'en' : 'zh');

export const ui = {
  zh: {
    nav_label: '主导航',
    nav_projects: '项目',
    nav_writing: '笔记',
    nav_about: '关于',
    skip: '跳到正文',
    theme_toggle: '切换明暗',
    lang_switch_short: 'EN',
    footer_built: '由 Astro 构建，部署于 GitHub Pages',
    back_home: '回到首页',
    back_notes: '全部笔记',
    other_lang: 'English',
  },
  en: {
    nav_label: 'Primary navigation',
    nav_projects: 'Projects',
    nav_writing: 'Writing',
    nav_about: 'About',
    skip: 'Skip to content',
    theme_toggle: 'Toggle theme',
    lang_switch_short: '中文',
    footer_built: 'Built with Astro · Deployed on GitHub Pages',
    back_home: 'Back home',
    back_notes: 'All writing',
    other_lang: '中文',
  },
} as const;

export type UIKey = keyof typeof ui.zh;

export const t = (lang: Lang, key: UIKey) => ui[lang][key];
