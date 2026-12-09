import type { Lang } from '../i18n/ui';

export interface Project {
  name: string;
  url: string;
  page?: string;
  tagline: Record<Lang, string>;
  note: Record<Lang, string>;
  stack: string[];
  license: string;
}

export const projects: Project[] = [
  {
    name: 'OpenContinue',
    url: 'https://github.com/aletheics/opencontinue',
    page: 'opencontinue',
    tagline: {
      zh: '开源终端 coding agent，会话可持久、工具可扩展、检查可入库。',
      en: 'An open-source terminal coding agent with durable sessions, extensible tools, and source-controlled checks.',
    },
    note: {
      zh: '面向真实工程的终端编程 agent。关掉终端，会话不会消失；工具调用有迹可循；代码检查随仓库一起版本化。',
      en: 'A terminal coding agent for real projects. Sessions survive a closed terminal, tool calls stay traceable, and checks live with the repository.',
    },
    stack: ['TypeScript'],
    license: 'Apache-2.0',
  },
  {
    name: 'Zeno',
    url: 'https://github.com/aletheics/zeno',
    tagline: {
      zh: 'pi coding agent 的桌面外壳。',
      en: 'A desktop shell for the pi coding agent.',
    },
    note: {
      zh: '把 pi coding agent 装进桌面窗口，保留键盘工作流，让会话有自己的位置。',
      en: 'Puts the pi coding agent in a desktop window, keeping the keyboard workflow while giving sessions a place of their own.',
    },
    stack: ['TypeScript'],
    license: 'MIT',
  },
];
