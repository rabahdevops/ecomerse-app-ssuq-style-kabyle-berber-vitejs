import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'Tout'
  const [sort, setSort] = useState('recommande')

  const filtered = useMemo(() => {
    let list =
      activeCategory === 'Tout'
        ? [...products]
        : products.filter((p) => p.category === activeCategory)

    if (sort === 'prix-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'prix-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'nouveaute') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))

    return list
  }, [activeCategory, sort])

  function setCategory(cat) {
    if (cat === 'Tout') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', cat)
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <div className="border-b border-line pb-8">
        <h1 className="font-display text-4xl text-ink">Boutique</h1>
        <p className="mt-2 text-sm text-muted">{filtered.length} article(s)</p>
      </div>

      <div className="flex flex-col gap-8 py-8 md:flex-row">
        {/* Filtres */}
        <aside className="w-full shrink-0 md:w-52">
          <p className="text-xs uppercase tracking-widest2 text-muted">Catégorie</p>
          <ul className="mt-4 space-y-2">
            {['Tout', ...categories].map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setCategory(cat)}
                  className={`text-sm ${
                    activeCategory === cat
                      ? 'font-medium text-ink underline underline-offset-4'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Grille produits */}
        <div className="flex-1">
          <div className="mb-6 flex justify-end">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-line bg-paper px-3 py-2 text-sm text-ink focus:outline-none"
            >
              <option value="recommande">Recommandé</option>
              <option value="nouveaute">Nouveautés</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted">
              Aucun article dans cette catégorie pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
