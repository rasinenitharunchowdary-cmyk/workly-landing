import { ArrowRight, Bell, CheckCircle2, Compass, Heart, LogOut, Settings2, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'

export function AccountPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const firstName = user?.name.split(' ')[0] || 'there'

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <main className="account-page">
      <header className="account-header"><div className="shell"><Link className="auth-logo" to="/"><span>◉</span> orbit</Link><button type="button" className="text-link" onClick={handleLogout}>Log out <LogOut size={16} /></button></div></header>
      <div className="shell account-content">
        <p className="eyebrow eyebrow--violet"><Sparkles size={14} /> Your orbit</p>
        <h1>Hi, {firstName}.<br />What feels possible today?</h1>
        <p className="account-lede">You are signed in through the same typed API flow used by the forms. This is a protected route, so it only appears after <code>GET /auth/me</code> confirms a session.</p>
        <section className="account-grid" aria-label="Your workspace">
          <article className="account-card account-card--primary"><div className="account-card__icon"><Compass /></div><p>Explore</p><h2>Find your good next thing.</h2><span>Jump between the three Figma-inspired worlds whenever you like.</span><div className="account-card__links"><Link to="/">Workly <ArrowRight size={16} /></Link><Link to="/money">Violet <ArrowRight size={16} /></Link><Link to="/food">Bite <ArrowRight size={16} /></Link></div></article>
          <article className="account-card"><div className="account-card__icon"><Heart /></div><p>Saved moments</p><h2>Keep what matters close.</h2><span>Roles, dishes, and money milestones will live here once a real API is connected.</span><button type="button" className="account-subtle">View saved</button></article>
          <article className="account-card"><div className="account-card__icon"><Bell /></div><p>Good signals</p><h2>You are all caught up.</h2><span>We will only interrupt you for the things you choose to care about.</span><span className="account-status"><CheckCircle2 size={16} /> Notifications are calm</span></article>
        </section>
        <section className="account-security"><div><Settings2 size={22} /><div><p>Integration-ready by design</p><h2>Want to point this at a real backend?</h2></div></div><p>Set <code>VITE_API_MODE=remote</code> and the base URL in your environment. The page components continue using the same auth API contract.</p></section>
      </div>
    </main>
  )
}
