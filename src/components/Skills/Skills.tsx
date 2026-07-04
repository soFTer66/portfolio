import { useApp } from '../../context/AppContext'
import { skills } from '../../data/projects'
import './Skills.css'

export function Skills() {
  const { t } = useApp()

  return (
    <section className="section" id="skills">
      <div className="container">
        <p className="section-eyebrow">02 / skills.ts</p>
        <h2 className="section-title">{t.skills.title}</h2>
        <p className="section-subtitle">{t.skills.subtitle}</p>

        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.name}>
              <div className="skill-card__top">
                <span className="skill-card__icon">{s.icon}</span>
                <span className="skill-card__name">{s.name}</span>
              </div>
              <div className="skill-card__bar">
                <div className="skill-card__bar-fill" style={{ width: `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
