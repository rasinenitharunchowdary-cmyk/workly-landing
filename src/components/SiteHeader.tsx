import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'
import { isStandaloneSite, standaloneSite } from '../lib/site'
import { Logo } from './Logo'

type Theme = 'mint' | 'violet' | 'coral' | 'dark'

const pageLinks = [
  { to: '/', label: 'Jobs' },
  { to: '/money', label: 'Money' },
  { to: '/food', label: 'Food' },
]

export function SiteHeader({
  brand,
  theme,
  actionLabel = 'Get started',
  sectionLink = { href: '#features', label: 'Features' },
}: {
  brand: string
  theme: Theme
  actionLabel?: string
  sectionLink?: { href: string; label: string }
}) {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const navigationLinks = isStandaloneSite
    ? [{ to: '/', label: standaloneSite?.brand || brand }]
    : pageLinks

  const closeMenu = () => setOpen(false)
  return (
    <header className={`site-header site-header--${theme}`}>
      <div className="shell site-header__inner">
        <Logo brand={brand} tone={theme} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {link.label}
            </NavLink>
          ))}
          <a href={sectionLink.href}>{sectionLink.label}</a>
        </nav>
        <div className="header-actions">
          <Link className="text-link header-login" to={user ? '/account' : '/login'}>
            {user ? 'My account' : 'Log in'}
          </Link>
          <Link className={`button button--${theme} header-cta`} to={user ? '/account' : '/sign-up'}>
            {user ? 'View account' : actionLabel} <ArrowUpRight size={16} />
          </Link>
          <button className="mobile-menu-trigger" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {navigationLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu}>
                {link.label}
              </NavLink>
            ))}
            <a href={sectionLink.href} onClick={closeMenu}>{sectionLink.label}</a>
            <Link to={user ? '/account' : '/login'} onClick={closeMenu}>{user ? 'My account' : 'Log in'}</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
