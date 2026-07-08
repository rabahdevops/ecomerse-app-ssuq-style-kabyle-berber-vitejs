import { Link } from 'react-router-dom'
import { products, categories } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

const categoryImages = {
  Vêtements:
    '/assets/images/588646184_18107494651655805_4048379224105782786_n.jpg',
  Accessoires:
    '/assets/images/2042-1_2048x.webp',
  Maison:
    "/assets/images/572962085_18076842545140826_2189529667302795708_n.webp",
    Livre:
    "/assets/images/9193HFfQfXL._AC_UF1000,1000_QL80_.jpg"
}

export default function Home() {
  const featured = products.filter((p) => p.isNew)

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <p className="text-xs uppercase tracking-widest2 text-muted">
              Collection permanente
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-ink md:text-6xl">
              Des essentiels
              <br />
              faits pour durer.
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Vêtements, accessoires et objets choisis pour leur matière, leur coupe et leur
              longévité. Une garde-robe simple, sans superflu. Trouvez tout ce dont vous avez besoin, au meilleur prix
              <ul style={{
                listStyle: "circle",
                marginTop: 16
              }} className='ListHome'>
                  <li>Livraison rapide et suivie à domicile ou en point relais</li>
                  <li>Paiement 100% sécurisé via Stripe, PayPal ou Carte Bancaire</li>
                  <li>Satisfait ou remboursé : 14 jours pour changer d'avis.</li>
                  <li>Une question ? Notre service client est à votre écoute 7j/7.</li>
              </ul>
            </p>
            <Link
              to="/boutique"
              className="mt-8 inline-block border border-ink px-6 py-3 text-sm uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Découvrir la boutique
            </Link>
          </div>
          <div className="aspect-[4/5] border border-line bg-accentSoft">
            <img
              src="/assets/images/586700486_18107494642655805_4883477542344997186_n.jpg"
              alt="Look de la collection"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-display text-3xl text-ink">Parcourir par catégorie</h2>
        <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/boutique?category=${cat}`}
              className="group relative aspect-square overflow-hidden bg-paper"
            >
              <img
                src={categoryImages[cat]}
                alt={cat}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end bg-ink/0 p-4 transition-colors group-hover:bg-ink/20">
                <span className="text-sm uppercase tracking-widest2 text-paper drop-shadow">
                  {cat}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Nouveautés */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-3xl text-ink">Nouveautés</h2>
          <Link
            to="/boutique"
            className="text-sm uppercase tracking-widest2 text-muted hover:text-ink"
          >
            Tout voir →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Bandeau engagement */}
      <section className="border-y border-line bg-accentSoft">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-center md:grid-cols-3 md:px-8">
          <div>
            <p className="font-display text-xl text-ink">Livraison offerte</p>
            <p className="mt-2 text-sm text-muted">Dès 80€ d'achat, en France métropolitaine.</p>
          </div>
          <div>
            <p className="font-display text-xl text-ink">Retours 30 jours</p>
            <p className="mt-2 text-sm text-muted">Simples et gratuits, sans justification.</p>
          </div>
          <div>
            <p className="font-display text-xl text-ink">Matières responsables</p>
            <p className="mt-2 text-sm text-muted">Fibres naturelles et ateliers partenaires.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
