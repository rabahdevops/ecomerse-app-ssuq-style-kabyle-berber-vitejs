import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const steps = ['Livraison', 'Paiement', 'Confirmation']

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    email: '',
    prenom: '',
    nom: '',
    adresse: '',
    ville: '',
    codePostal: '',
    carte: '',
    expiration: '',
    cvc: '',
  })

  const shipping = subtotal >= 80 || subtotal === 0 ? 0 : 6.9
  const total = subtotal + shipping

  if (items.length === 0 && !placed) {
    return <Navigate to="/panier" replace />
  }

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function nextStep(e) {
    e.preventDefault()
    if (step < 1) {
      setStep(step + 1)
    } else {
      setPlaced(true)
      clearCart()
      setStep(2)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-8">
      <h1 className="font-display text-4xl text-ink">Commande</h1>

      {/* Étapes */}
      <div className="mt-8 flex gap-6 border-b border-line pb-6">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                i <= step ? 'border-ink bg-ink text-paper' : 'border-line text-muted'
              }`}
            >
              {i + 1}
            </span>
            <span className={`text-sm ${i <= step ? 'text-ink' : 'text-muted'}`}>{label}</span>
          </div>
        ))}
      </div>

      {step === 2 && placed ? (
        <div className="py-16 text-center">
          <p className="font-display text-3xl text-ink">Merci pour votre commande !</p>
          <p className="mt-3 text-sm text-muted">
            Une confirmation a été envoyée à {form.email || 'votre adresse email'}.
          </p>
          <p className="mt-1 text-sm text-muted">Montant total réglé : {total.toFixed(2)} €</p>
          <button
            onClick={() => navigate('/boutique')}
            className="mt-8 inline-block border border-ink px-6 py-3 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Continuer mes achats
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-10 py-8 md:flex-row">
          <form onSubmit={nextStep} className="flex-1 space-y-5">
            {step === 0 && (
              <>
                <h2 className="text-sm uppercase tracking-widest2 text-ink">
                  Adresse de livraison
                </h2>
                <Field label="Email" name="email" type="email" value={form.email} onChange={updateField} required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Prénom" name="prenom" value={form.prenom} onChange={updateField} required />
                  <Field label="Nom" name="nom" value={form.nom} onChange={updateField} required />
                </div>
                <Field label="Adresse" name="adresse" value={form.adresse} onChange={updateField} required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Ville" name="ville" value={form.ville} onChange={updateField} required />
                  <Field label="Code postal" name="codePostal" value={form.codePostal} onChange={updateField} required />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="text-sm uppercase tracking-widest2 text-ink">Paiement</h2>
                <Field
                  label="Numéro de carte"
                  name="carte"
                  value={form.carte}
                  onChange={updateField}
                  placeholder="0000 0000 0000 0000"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Field
                    label="Expiration"
                    name="expiration"
                    value={form.expiration}
                    onChange={updateField}
                    placeholder="MM/AA"
                    required
                  />
                  <Field label="CVC" name="cvc" value={form.cvc} onChange={updateField} required />
                </div>
                <p className="text-xs text-muted">
                  Paiement simulé — aucune donnée bancaire n'est réellement transmise.
                </p>
              </>
            )}

            <div className="flex gap-3 pt-4">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="border border-line px-6 py-3 text-sm uppercase tracking-widest2 text-ink hover:border-ink"
                >
                  Retour
                </button>
              )}
              <button
                type="submit"
                className="flex-1 border border-ink bg-ink px-6 py-3 text-sm uppercase tracking-widest2 text-paper transition-opacity hover:opacity-90"
              >
                {step === 0 ? 'Continuer vers le paiement' : 'Valider la commande'}
              </button>
            </div>
          </form>

          {/* Résumé */}
          <aside className="w-full shrink-0 border border-line p-6 md:w-72">
            <h2 className="text-sm uppercase tracking-widest2 text-ink">Résumé</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="flex justify-between gap-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{(item.price * item.quantity).toFixed(2)} €</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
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
          </aside>
        </div>
      )}
    </div>
  )
}

function Field({ label, name, type = 'text', value, onChange, placeholder, required }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest2 text-muted">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:outline-none"
      />
    </label>
  )
}
