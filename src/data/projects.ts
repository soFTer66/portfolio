import { Project, Skill } from '../types'

export const projects: Project[] = [
  {
    id: 'shans',
    title: { ru: 'SHANS', en: 'SHANS' },
    description: {
      ru: 'Мультиязычное WebApp с ежедневными заданиями, системой наград и розыгрышами. React + TypeScript, i18n, анимации.',
      en: 'Multilingual WebApp with daily challenges, reward system and giveaways. React + TypeScript, i18n, animations.',
    },
    tags: ['React', 'TypeScript', 'i18n'],
    github: 'https://github.com/yourname/shans',
    demo: 'https://yourname.github.io/shans',
    status: 'wip', // в разработке
  },
  {
    id: 'esp32-dashboard',
    title: { ru: 'ESP32-CAM Dashboard', en: 'ESP32-CAM Dashboard' },
    description: {
      ru: 'Веб-панель управления IP-камерой на ESP32 с детекцией движения и live-стримом.',
      en: 'Web dashboard for ESP32-based IP camera with motion detection and live stream.',
    },
    tags: ['React', 'WebSocket', 'REST API'],
    github: 'https://github.com/yourname/esp32-dashboard',
    demo: '',
    status: 'wip',
  },
  {
    id: 'js-academy',
    title: { ru: 'JS Academy', en: 'JS Academy' },
    description: {
      ru: 'Интерактивный курс JavaScript: задачи, проверка кода в браузере, прогресс. React + NestJS + PostgreSQL.',
      en: 'Interactive JavaScript course: challenges, in-browser code checking, progress tracking. React + NestJS + PostgreSQL.',
    },
    tags: ['React', 'NestJS', 'PostgreSQL'],
    github: 'https://github.com/yourname/js-academy',
    demo: '',
    status: 'wip',
  },
]

export const skills: Skill[] = [
  { name: 'React', icon: '⚛', level: 85 },
  { name: 'JavaScript', icon: '🟨', level: 90 },
  { name: 'TypeScript', icon: '🔷', level: 75 },
  { name: 'Node.js', icon: '🟩', level: 65 },
  { name: 'Git', icon: '📦', level: 80 },
  { name: 'Vite', icon: '⚡', level: 80 },
  { name: 'HTML/CSS', icon: '🎨', level: 90 },
  { name: 'PostgreSQL', icon: '🐘', level: 55 },
]
