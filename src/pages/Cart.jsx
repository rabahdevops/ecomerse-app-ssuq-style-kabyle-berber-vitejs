import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import QuantityInput from '../components/QuantityInput.jsx'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()
  const shipping = subtotal >= 80 || subtotal === 0 ? 0 : 6.9
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8">
        <h1 className="font-display text-3xl text-ink">Votre panier est vide</h1>
        <p className="mt-3 text-sm text-muted">
          Parcourez la boutique pour trouver votre prochaine pièce essentielle.
        </p>
        <Link
          to="/boutique"
          className="mt-8 inline-block border border-ink px-6 py-3 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Aller à la boutique
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <h1 className="border-b border-line pb-8 font-display text-4xl text-ink">
        Votre panier
      </h1>

      <div className="flex flex-col gap-10 py-8 lg:flex-row">
        {/* Liste des articles */}
        <div className="flex-1">
          <div className="divide-y divide-line border-y border-line">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4 py-6">
                <Link
                  to={`/produit/${item.id}`}
                  className="h-28 w-24 shrink-0 border border-line bg-accentSoft"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link
                        to={`/produit/${item.id}`}
                        className="text-sm text-ink hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs uppercase tracking-widest2 text-muted">
                        Taille {item.size}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm text-ink">
                      {(item.price * item.quantity).toFixed(2)} €
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <QuantityInput
                      value={item.quantity}
                      onChange={(q) => updateQuantity(item.id, item.size, q)}
                    />
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-xs uppercase tracking-widest2 text-muted hover:text-clay"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/boutique"
            className="mt-6 inline-block text-sm text-muted hover:text-ink"
          >
            ← Continuer mes achats
          </Link>
        </div>

        {/* Résumé */}
        <aside className="w-full shrink-0 border border-line p-6 lg:w-80">
          <h2 className="text-sm uppercase tracking-widest2 text-ink">Résumé</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-muted">
              <span>Sous-total</span>
              <span>{subtotal.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Livraison</span>
              <span>{shipping === 0 ? 'Offerte' : `${shipping.toFixed(2)} €`}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium text-ink">
              <span>Total</span>
              <span>{total.toFixed(2)} €</span>
            </div>
          </div>

          <Link
            to="/commande"
            className="mt-6 block border border-ink bg-ink px-6 py-3 text-center text-sm uppercase tracking-widest2 text-paper transition-opacity hover:opacity-90"
          >
            Passer commande
          </Link>

          {subtotal < 80 && (
            <p className="mt-4 text-xs text-muted">
              Ajoutez {(80 - subtotal).toFixed(2)} € pour bénéficier de la livraison offerte.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}
