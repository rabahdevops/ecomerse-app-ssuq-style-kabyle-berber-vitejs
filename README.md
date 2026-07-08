# Ssuq — Boutique e-commerce (frontend)

Application frontend complète construite avec **Vite + React + Tailwind CSS**.
Style flat, épuré, bordures fines, sans ombres.

## Fonctionnalités

- Page d'accueil (hero, catégories, nouveautés)
- Boutique avec filtres par catégorie et tri (prix, nouveautés)
- Page produit (choix taille/quantité, produits similaires)
- Panier persistant (localStorage)
- Tunnel de commande en 3 étapes (livraison → paiement → confirmation, simulé)
- 100% responsive, navigation clavier, `prefers-reduced-motion` respecté

Aucun backend : les données produits sont mockées dans `src/data/products.js`
et le panier est stocké en local. Idéal comme base pour brancher une vraie
API ensuite (Stripe, un CMS, etc.).

## Installation

```bash
npm install
npm run dev
```

L'application sera disponible sur `http://localhost:5173`.

## Build de production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/   → Navbar, Footer, ProductCard, QuantityInput
  context/      → CartContext (état global du panier)
  data/         → produits mockés
  pages/        → Home, Shop, ProductDetail, Cart, Checkout, NotFound
```
