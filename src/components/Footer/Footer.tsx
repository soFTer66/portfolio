import { useApp } from '../../context/AppContext'
import './Footer.css'
import { profile } from '../../data/profile'

export function Footer() {
  const { t } = useApp()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
      <span>
  © {year} {profile.name}. {t.footer.rights}.
</span>
      </div>
    </footer>
  )
}
