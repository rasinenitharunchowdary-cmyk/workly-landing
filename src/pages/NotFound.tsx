import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <main className="not-found"><p className="eyebrow eyebrow--violet">404</p><h1>This little corner does not exist yet.</h1><p>Let’s get you back to something that does.</p><Link className="button button--violet" to="/"><ArrowLeft size={17} /> Back to Workly</Link></main>
}
