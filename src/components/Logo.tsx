import { Orbit } from 'lucide-react'
import { Link } from 'react-router-dom'

type LogoProps = {
  brand: string
  to?: string
  tone?: 'mint' | 'violet' | 'coral' | 'dark'
}

export function Logo({ brand, to = '/', tone = 'mint' }: LogoProps) {
  return (
    <Link className={`brand brand--${tone}`} to={to} aria-label={`${brand} home`}>
      <span className="brand__mark" aria-hidden="true">
        <Orbit size={20} strokeWidth={2.6} />
      </span>
      <span>{brand}</span>
    </Link>
  )
}
