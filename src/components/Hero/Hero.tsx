import { useApp } from '../../context/AppContext'
import { useTypewriter } from '../../hooks/useTypewriter'
import { Button } from '../UI/Button'
import './Hero.css'

export function Hero() {
  const { t } = useApp()
  const role = useTypewriter(t.hero.role, 55)

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__greeting">{t.hero.greeting}</p>
          <h1 className="hero__name">soFTer</h1>
          <p className="hero__role">
            {role}
            <span className="hero__cursor">_</span>
          </p>
          <p className="hero__tagline">{t.hero.tagline}</p>
          <div className="hero__cta">
            <Button href="#projects">{t.hero.cta}</Button>
            <Button href="#contacts" variant="ghost">{t.hero.ctaSecondary}</Button>
          </div>
        </div>

        <div className="hero__editor" aria-hidden="true">
          <div className="hero__editor-bar">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
            <span className="hero__editor-filename">about-me.ts</span>
          </div>
          <pre className="hero__editor-code">
<span className="c-key">const</span> <span className="c-var">developer</span> = {'{'}
  name: <span className="c-str">'soFTer'</span>,
  role: <span className="c-str">'Frontend Developer'</span>,
  stack: [<span className="c-str">'React'</span>, <span className="c-str">'TypeScript'</span>, <span className="c-str">'Vite'</span>],
  loves: <span className="c-str">'чистый, быстрый код'</span>,
  available: <span className="c-key">true</span>,
{'}'}
          </pre>
        </div>
      </div>
    </section>
  )
}
