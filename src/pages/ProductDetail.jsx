import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductById, products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import QuantityInput from '../components/QuantityInput.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addItem } = useCart()

  const [size, setSize] = useState(product?.sizes?.[0] ?? '')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center md:px-8">
        <p className="text-sm text-muted">Ce produit n'existe pas.</p>
        <Link to="/boutique" className="mt-4 inline-block text-sm text-ink underline">
          Retour à la boutique
        </Link>
      </div>
    )
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  function handleAdd() {
    addItem(product, size, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  function handleBuyNow() {
    addItem(product, size, quantity)
    navigate('/panier')
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-muted hover:text-ink"
      >
        ← Retour
      </button>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="aspect-[4/5] border border-line bg-accentSoft">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:pt-2">
          <p className="text-xs uppercase tracking-widest2 text-muted">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl text-ink">{product.name}</h1>
          <p className="mt-4 text-xl text-ink">{product.price} €</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest2 text-muted">Taille</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`border px-4 py-2 text-sm transition-colors ${
                    size === s
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line text-ink hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <p className="text-xs uppercase tracking-widest2 text-muted">Quantité</p>
            <QuantityInput value={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAdd}
              className="flex-1 border border-ink px-6 py-3 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {added ? 'Ajouté ✓' : 'Ajouter au panier'}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 border border-ink bg-ink px-6 py-3 text-sm uppercase tracking-widest2 text-paper transition-opacity hover:opacity-90"
            >
              Acheter maintenant
            </button>
          </div>

          <div className="mt-10 space-y-2 border-t border-line pt-6 text-xs text-muted">
            <p>Livraison offerte dès 80€ d'achat.</p>
            <p>Retours gratuits sous 30 jours.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl text-ink">Vous aimerez aussi</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
