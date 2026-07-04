import { useApp } from '../../context/AppContext'
import './Contacts.css'

const links = [
  { label: 'Telegram', href: 'https://t.me/yourname', icon: '✈' },
  { label: 'GitHub', href: 'https://github.com/yourname', icon: '⌥' },
  { label: 'Email', href: 'mailto:you@example.com', icon: '✉' },
]

export function Contacts() {
  const { t } = useApp()

  return (
    <section className="section" id="contacts">
      <div className="container">
        <p className="section-eyebrow">04 / contacts.json</p>
        <h2 className="section-title">{t.contacts.title}</h2>
        <p className="section-subtitle">{t.contacts.subtitle}</p>

        <div className="contacts-row">
          {links.map((l) => (
            <a className="contact-card" key={l.label} href={l.href} target="_blank" rel="noreferrer">
              <span className="contact-card__icon">{l.icon}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
