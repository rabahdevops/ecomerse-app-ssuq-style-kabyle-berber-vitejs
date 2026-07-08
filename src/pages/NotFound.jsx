import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center md:px-8">
      <p className="font-display text-6xl text-ink">404</p>
      <p className="mt-3 text-sm text-muted">Cette page n'existe pas ou plus.</p>
      <Link
        to="/"
        className="mt-8 inline-block border border-ink px-6 py-3 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Retour à l'accueil
      </Link>
    </div>
  )
}
