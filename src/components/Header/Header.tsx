import { useApp } from '../../context/AppContext'
import './Header.css'

export function Header() {
  const { theme, toggleTheme, lang, toggleLang, t } = useApp()

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo">
          <span className="header__logo-dot" />
          dev.tsx
        </a>

        <nav className="header__nav">
          <a href="#skills">{t.nav.skills}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#contacts">{t.nav.contacts}</a>
        </nav>

        <div className="header__controls">
          <button className="header__toggle" onClick={toggleLang} aria-label="Switch language">
            {lang.toUpperCase()}
          </button>
          <button className="header__toggle" onClick={toggleTheme} aria-label="Switch theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  )
}
