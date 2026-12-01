'use client'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Projects' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
]

export default function Nav() {
  const path = usePathname() || '/'
  const isActive = (href: string) =>
    href === '/' ? path === '/' || path.startsWith('/projects') : path.startsWith(href.replace(/\/$/, ''))
  return (
    <nav className="nav" aria-label="Main">
      {links.map((l) => (
        <a key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
