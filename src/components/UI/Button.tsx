import { ReactNode } from 'react'
import './Button.css'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
}

export function Button({ children, href, onClick, variant = 'primary' }: ButtonProps) {
  const className = `btn btn--${variant}`
  if (href) {
    return (
      <a href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {children}
      </a>
    )
  }
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  )
}
