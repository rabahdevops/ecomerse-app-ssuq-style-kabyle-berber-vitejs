import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const navLinks = [
  { to: '/boutique', label: 'Boutique' },
  { to: '/boutique?category=Vêtements', label: 'Vêtements' },
  { to: '/boutique?category=Accessoires', label: 'Accessoires' },
  { to: '/boutique?category=Chaussures', label: 'Chaussures' },
]

export default function Navbar() {
  const { itemCount } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="font-display text-2xl tracking-wide text-ink">
          Ssuq
        </Link>

        <nav className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className="text-sm uppercase tracking-widest2 text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/panier"
            className="flex items-center gap-2 border border-ink px-4 py-2 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Panier
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-paper">
              {itemCount}
            </span>
          </Link>

          <button
            className="border border-line p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            <span className="block h-px w-5 bg-ink" />
            <span className="mt-1.5 block h-px w-5 bg-ink" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line px-5 py-3 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 text-sm uppercase tracking-widest2 text-muted last:border-none"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
