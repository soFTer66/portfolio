import { useState, useMemo } from 'react'
import { useApp } from '../../context/AppContext'
import { projects } from '../../data/projects'
import './Projects.css'

export function Projects() {
  const { t, lang } = useApp()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string>('all')

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    projects.forEach((p) => p.tags.forEach((tag) => tags.add(tag)))
    return Array.from(tags)
  }, [])

  const filtered = projects.filter((p) => {
    const matchesTag = activeTag === 'all' || p.tags.includes(activeTag)
    const matchesQuery = p.title[lang].toLowerCase().includes(query.toLowerCase())
    return matchesTag && matchesQuery
  })

  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="section-eyebrow">03 / projects.tsx</p>
        <h2 className="section-title">{t.projects.title}</h2>
        <p className="section-subtitle">{t.projects.subtitle}</p>

        <div className="projects-controls">
          <input
            className="projects-search"
            type="text"
            placeholder="search()..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="projects-tags">
            <button
              className={`tag-pill ${activeTag === 'all' ? 'tag-pill--active' : ''}`}
              onClick={() => setActiveTag('all')}
            >
              {t.projects.all}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                className={`tag-pill ${activeTag === tag ? 'tag-pill--active' : ''}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((p) => (
            <article className="project-card" key={p.id}>
              <div className="project-card__head">
                <h3 className="project-card__title">{p.title[lang]}</h3>
                {p.status === 'wip' && (
                  <span className="project-card__wip">в разработке</span>
                )}
              </div>
              <p className="project-card__desc">{p.description[lang]}</p>
              <div className="project-card__tags">
                {p.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-card__links">
                <a href={p.github} target="_blank" rel="noreferrer">{t.projects.code} →</a>
                <a href={p.demo} target="_blank" rel="noreferrer">{t.projects.demo} →</a>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <p className="projects-empty">Ничего не найдено</p>
          )}
        </div>
      </div>
    </section>
  )
}
