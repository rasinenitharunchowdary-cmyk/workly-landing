import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { authSite } from '../lib/site'

export function NotFoundPage() {
  return <main className={`not-found not-found--${authSite.theme}`}><p className={`eyebrow eyebrow--${authSite.theme}`}>404</p><h1>This little corner does not exist yet.</h1><p>Let’s get you back to something that does.</p><Link className={`button button--${authSite.theme}`} to="/"><ArrowLeft size={17} /> Back to {authSite.brand}</Link></main>
}
