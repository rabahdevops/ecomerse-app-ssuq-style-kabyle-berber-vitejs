export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-display text-2xl text-ink">Ssuq</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Le cadeau idéal : Faites plaisir à vos proches avec un produit unique
            <br />
            Rejoignez le club et profitez de -10% sur votre première commande
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest2 text-ink">Boutique</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>Vêtements</li>
            <li>Accessoires</li>
            <li>Chaussures</li>
            <li>Maison</li>
          </ul>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest2 text-ink">Aide</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>Livraison</li>
            <li>Retours</li>
            <li>Guide des tailles</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest2 text-ink">Newsletter</p>
          <p className="mt-4 text-sm text-muted">Recevez nos nouveautés en avant-première.</p>
          <form
            className="mt-3 flex border border-line"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Votre email"
              className="w-full bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none"
            />
            <button className="border-l border-line px-4 text-sm text-ink hover:bg-ink hover:text-paper">
              OK
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-line px-5 py-5 text-center text-xs text-muted md:px-8">
        © {new Date().getFullYear()} RabahDevops — Tous droits réservés.
      </div>
    </footer>
  )
}
