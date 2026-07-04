export const dict = {
  ru: {
    nav: { skills: 'Навыки', projects: 'Проекты', contacts: 'Контакты' },
    hero: {
      greeting: 'привет, я',
      role: 'Frontend Developer',
      tagline: 'Создаю быстрые и современные веб-приложения на React и TypeScript',
      cta: 'Смотреть проекты',
      ctaSecondary: 'Связаться',
    },
    skills: { title: 'Навыки', subtitle: 'Технологии, с которыми я работаю' },
    projects: {
      title: 'Проекты',
      subtitle: 'Несколько примеров того, что я умею делать',
      all: 'Все',
      code: 'Код',
      demo: 'Демо',
    },
    contacts: {
      title: 'Контакты',
      subtitle: 'Открыт для проектов и предложений о работе',
    },
    footer: { rights: 'Все права защищены' },
  },
  en: {
    nav: { skills: 'Skills', projects: 'Projects', contacts: 'Contacts' },
    hero: {
      greeting: "hi, i'm",
      role: 'Frontend Developer',
      tagline: 'I build fast, modern web applications with React and TypeScript',
      cta: 'View projects',
      ctaSecondary: 'Get in touch',
    },
    skills: { title: 'Skills', subtitle: 'Technologies I work with' },
    projects: {
      title: 'Projects',
      subtitle: 'A few examples of what I can build',
      all: 'All',
      code: 'Code',
      demo: 'Demo',
    },
    contacts: {
      title: 'Contacts',
      subtitle: 'Open to projects and job opportunities',
    },
    footer: { rights: 'All rights reserved' },
  },
} as const
