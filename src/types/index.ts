export interface Project {
  id: string
  title: { ru: string; en: string }
  description: { ru: string; en: string }
  tags: string[]
  github: string
  demo: string
  image?: string
  status?: 'done' | 'wip' // wip = in progress
}

export interface Skill {
  name: string
  icon: string
  level: number // 1-100, для прогресс-бара
}

export type Theme = 'light' | 'dark'
export type Lang = 'ru' | 'en'
