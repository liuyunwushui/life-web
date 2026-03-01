'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppContext } from '@/contexts/AppContext'

const navItems = [
  { href: '/square', key: 'nav.square' },
  { href: '/video', key: 'nav.video' },
  { href: '/im', key: 'nav.im' },
  { href: '/twin', key: 'nav.twin' },
  { href: '/me', key: 'nav.me' },
]

export function BottomNav() {
  const pathname = usePathname()
  const { t } = useAppContext()

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`nav-item${pathname === item.href ? ' is-active' : ''}`}
        >
          <small>{t(item.key)}</small>
        </Link>
      ))}
    </nav>
  )
}
