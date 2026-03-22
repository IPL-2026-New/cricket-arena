import { Link } from 'react-router-dom'

export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
  }

  return (
    <Link
      to="/"
      className={`flex items-baseline gap-1 ${sizes[size]} font-display font-extrabold tracking-wide text-white hover:opacity-90 transition-opacity`}
    >
      <span>Cricket</span>
      <span className="text-ipl-light-blue">Tycoon</span>
    </Link>
  )
}
