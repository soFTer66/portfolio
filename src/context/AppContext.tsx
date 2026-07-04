import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Theme, Lang } from '../types'
import { dict } from '../i18n/dict'

interface AppContextValue {
  theme: Theme
  toggleTheme: () => void
  lang: Lang
  toggleLang: () => void
  t: typeof dict.ru
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme | null
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('lang') as Lang | null) || 'ru'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  const toggleTheme = () => setTheme((p) => (p === 'light' ? 'dark' : 'light'))
  const toggleLang = () => setLang((p) => (p === 'ru' ? 'en' : 'ru'))

  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, toggleLang, t: dict[lang] }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
