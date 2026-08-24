import { ArrowUpRight, Instagram, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function SiteFooter({ brand, theme }: { brand: string; theme: 'mint' | 'violet' | 'coral' | 'dark' }) {
  return (
    <footer className={`site-footer site-footer--${theme}`}>
      <div className="shell site-footer__grid">
        <div>
          <Logo brand={brand} tone="dark" />
          <p>Thoughtful digital experiences for the little moments that move life forward.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link to="/">Workly</Link>
          <Link to="/money">Violet</Link>
          <Link to="/food">Bite</Link>
        </div>
        <div>
          <p className="footer-label">Account</p>
          <Link to="/login">Log in</Link>
          <Link to="/sign-up">Create account</Link>
          <Link to="/forgot-password">Password help</Link>
        </div>
        <div>
          <p className="footer-label">Stay in the loop</p>
          <a className="footer-email" href="mailto:hello@orbit.test">hello@orbit.test <ArrowUpRight size={15} /></a>
          <div className="social-links" aria-label="Social links">
            <a href="https://www.linkedin.com" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href="https://twitter.com" aria-label="X / Twitter"><Twitter size={17} /></a>
            <a href="https://www.instagram.com" aria-label="Instagram"><Instagram size={17} /></a>
          </div>
        </div>
      </div>
      <div className="shell site-footer__bottom">
        <span>© {new Date().getFullYear()} Orbit Studio</span>
        <span>Designed for every screen.</span>
      </div>
    </footer>
  )
}
