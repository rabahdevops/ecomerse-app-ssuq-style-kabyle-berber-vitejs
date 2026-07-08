import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/produit/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-accentSoft">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute left-3 top-3 border border-ink bg-paper px-2 py-1 text-[11px] uppercase tracking-widest2 text-ink">
            Nouveau
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ink py-2 text-center text-xs uppercase tracking-widest2 text-paper transition-transform duration-300 group-hover:translate-y-0">
          Voir le produit
        </span>
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="text-sm text-ink">{product.name}</h3>
        <span className="text-sm text-muted">{product.price} €</span>
      </div>
      <p className="text-xs uppercase tracking-widest2 text-muted">{product.category}</p>
    </Link>
  )
}
