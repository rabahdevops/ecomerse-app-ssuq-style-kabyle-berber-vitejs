export const categories = ['Vêtements', 'Accessoires', 'Maison','Livre']

export const products = [
  {
    id: 1,
    name: 'Kabyle Tafzimth',
    category: 'Accessoires',
    price: 89,
    description:
      "Amazigh Kabyle Tafzimth Jewellery Algeria Decoration PopSockets Swappable PopGrip : Cell Phones &Images may be subject to copyright. Learn more",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image:"/assets/images/0074-3_2048x.webp",
    isNew: true,
  },
  {
    id: 2,
    name: 'Plat à Tajine Kabyle',
    category: 'Maison',
    price: 120,
    description:
      "Plat à Tajine Kabyle | Décoration kabyle, Vaisselle diy, Outils pour la maison.",
    sizes: ['Unique'],
    image:"/assets/images/images.jpeg",
  },
  {
    id: 3,
    name: 'T-shirt Femme Amazigh',
    category: 'Vêtements',
    price: 165,
    description:
      "T-shirt Femme Amazigh en Coton Bio | Azamoul",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image:"/assets/images/t-shirt-femme-berbere-amazigh-par-azamoul-mode-accessoires-marine.jpg",
    isNew: true,
  },
  {
    id: 4,
    name: 'Grand tajine | طاجين فخاري',
    category: 'Maison',
    price: 145,
    description:
      "Grand tajine en terre cuite émaillée, décoration à la main motifs kabyles amazigh. allant au four sur le feu et la gazinière طاجين فخاري",
    sizes: ['Unique'],
    image:"/assets/images/ce0736472e7f746f701133b1d9de2817.jpg",
  },
  {
    id: 5,
    name: 'kabyle amazigh berbere motif retro tazerzite t-shirt',
    category: 'Vêtements',
    price: 95,
    description:
      "Pull en laine, kabyle amazigh berbere motif retro tazerzite t-shirt.",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image:"/assets/images/kabyle-amazigh-berbere-motif-retro-tazerzite-t-shirt-20240329143054-ar1gjcgl-s6.jpg",
  },
  {
    id: 6,
    name: 'T-shirt personnalisé Kabylia – Modèle 1',
    category: 'Vêtements',
    price: 55,
    description:"T-shirt personnalisé Kabylia – Modèle 1.",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image:"/assets/images/5-Kabylia-dos.jpg",
  },
  {
    id: 7,
    name: 'Robe kabyle',
    category: 'Vêtements',
    price: 68,
    description:
      "Vase en grès émaillé, fait main, forme organique. Chaque pièce est unique, avec de légères variations.",
    sizes: ['Unique'],
    image:"/assets/images/650737167_17954009820084659_2893690629263755690_n.jpg",isNew: true,
  },
  {
    id: 8,
    name: 'Robe kabyle',
    category: 'Vêtements',
    price: 175,
    description:
      "Bottine Chelsea en cuir lisse, élastiques latéraux, semelle gomme. Le compagnon idéal de la mi-saison.",
    sizes: ['39', '40', '41', '42', '43'],
    image:"/assets/images/730783445_18476073592099011_7532111542566804517_n.jpg",
  },
  {
    id: 9,
    name: 'Robe kabyle ✓ ✨Tissu : choisette ✨Standard',
    category: 'Vêtements',
    price: 62,
    description:
      "Robe kabyle disponible ✓ ✨Tissu : choisette ✨Prix :1600DA ✨Standard ( max 46 ) ✨Livraison disponible 🚛🚛 #robe#mode#robe #robekabyle #kabylie♓️",
    sizes: ['XS', 'S', 'M', 'L'],
    image:"/assets/images/654014735_18086621090244373_5361273529137002553_n.jpg",
  },
  {
    id: 10,
    name: 'Plaid Coton Bio',
    category: 'Accessoires',
    price: 78,
    description:
      "Plaid en coton biologique tissé, finitions à franges. Format généreux pour le canapé ou le lit.",
    sizes: ['Unique'],
    image:"/assets/images/51MlJbQZF5L._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 11,
    name: 'Livre - La cuisin Kabyle',
    category: 'Livre',
    price: 135,
    description:
      "Livre A lire de kabylie - La cuisin Kabyle, avec des centin de resset",
    sizes: ['Unique'],
    image:"/assets/images/9193HFfQfXL._AC_UF1000,1000_QL80_.jpg",isNew: true,
  },
  {
    id: 12,
    name: 'La poterie kabyle ',
    category: 'Maison',
    price: 98,
    description:
      "La poterie kabyle .",
    sizes: ['Unique'],
    image:"/assets/images/573829031_18076842554140826_1308645170158779049_n.webp",
  },
]

export function getProductById(id) {
  return products.find((p) => p.id === Number(id))
}
