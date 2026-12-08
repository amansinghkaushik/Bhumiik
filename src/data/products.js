import achariImg from '../assets/images/products/achari.png'
import creamOnionImg from '../assets/images/products/cream-onion.png'
import pinkSaltImg from '../assets/images/products/himalayan-pink-salt.png'
import mintImg from '../assets/images/products/mint.png'
import periPeriImg from '../assets/images/products/peri-peri.png'
import tangyTomatoImg from '../assets/images/products/tangy-tomato.png'

import achariBag from '../assets/images/flavors/achari-bag.png'
import creamOnionBag from '../assets/images/flavors/cream-onion-bag.png'
import mintMakhanaBag from '../assets/images/flavors/mint-makhana.png'
import periPeriBag from '../assets/images/flavors/peri-peri-bag.png'
import saltPepperBag from '../assets/images/flavors/salt-pepper-bag.png'
import tangyTomatoBag from '../assets/images/flavors/tangy-tomato-bag.png'

import gallery1 from '../assets/images/gallery/gallery-1.jpg'
import gallery3 from '../assets/images/gallery/gallery-3.jpg'
import gallery5 from '../assets/images/gallery/gallery-5.jpg'
import gallery6 from '../assets/images/gallery/gallery-6.jpg'
import gallery7 from '../assets/images/gallery/gallery-7.jpg'
import gallery8 from '../assets/images/gallery/gallery-8.jpg'
import oliveOilImg from '../assets/images/why/made-with-olive-oil.png'
import roastedImg from '../assets/images/why/roasted-never-fried.png'
import farmersImg from '../assets/images/why/small-scale-farmers.png'

export const PACK_OPTIONS = [
  {
    id: 'single',
    label: 'Single Pouch',
    weight: '80 g',
    multiplier: 1,
    discountRate: 0,
    badge: null,
  },
  {
    id: 'twin',
    label: 'Twin Pack',
    weight: '2 × 80 g',
    multiplier: 2,
    discountRate: 0.1,
    badge: 'Save 10%',
  },
  {
    id: 'pantry',
    label: 'Pantry Box',
    weight: '4 × 80 g',
    multiplier: 4,
    discountRate: 0.15,
    badge: 'Best Value · 15% Off',
  },
]

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Flavours' },
  { id: 'classic', label: 'Classic & Salted' },
  { id: 'spicy', label: 'Bold & Spiced' },
  { id: 'creamy', label: 'Herby & Creamy' },
  { id: 'tangy', label: 'Tangy & Zesty' },
]

export const PRODUCTS = [
  {
    id: 'himalayan-pink-salt',
    anchor: 'pink-salt',
    category: 'classic',
    badge: 'Bestseller',
    name: 'Himalayan Pink Salt',
    tagline: 'Lightly salted. Simply satisfying.',
    longDescription:
      'Hand-picked jumbo lotus seeds from Mithila, slow dry-roasted in traditional iron vessels and finished with pure olive oil and trace-mineral Himalayan pink salt. Clean, airy crunch with zero greasiness.',
    stars: '★★★★★',
    rating: 4.9,
    reviews: 128,
    price: 149,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹186.25 / 100 g',
    image: pinkSaltImg,
    bagImage: saltPepperBag,
    gallery: [
      { src: pinkSaltImg, alt: 'Himalayan Pink Salt makhana pouch and bowl' },
      { src: saltPepperBag, alt: 'Himalayan Pink Salt standing pouch' },
      { src: gallery6, alt: 'Himalayan Pink Salt roasted fox nuts close-up' },
      { src: oliveOilImg, alt: 'Slow roasted lotus seeds tumbled in olive oil' },
    ],
    cartAsset: 'primary',
    spiceLevel: 'Mild · Sea Salt Mineral Finish',
    tastingNotes: ['mineral salt', 'toasted nutty', 'featherlight crunch'],
    highlights: [
      'Slow dry-roasted in small iron batches',
      'Cold-pressed olive oil — zero palm oil',
      'Naturally gluten-free lotus seeds',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 82%, Pure Olive Oil 14%, Himalayan Pink Salt 3.5%, Crushed Black Peppercorn 0.5%.',
    nutrition: [
      { label: 'Energy', value: '126 kcal' },
      { label: 'Protein', value: '3.1 g' },
      { label: 'Dietary Fibre', value: '2.4 g' },
      { label: 'Total Fat', value: '4.1 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '148 mg' },
    ],
  },
  {
    id: 'peri-peri',
    anchor: 'peri-peri',
    category: 'spicy',
    badge: 'Fan Favourite',
    name: 'Peri Peri',
    tagline: 'A bold kick in every crunchy bite.',
    longDescription:
      'Roasted jumbo makhana tossed warm in olive oil, African bird’s eye chilli, smoked paprika, garlic, and a bright citrus squeeze so the spice clings evenly to every puff without burning out the palate.',
    stars: '★★★★★',
    rating: 4.9,
    reviews: 96,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: periPeriImg,
    bagImage: periPeriBag,
    gallery: [
      { src: periPeriImg, alt: 'Peri Peri makhana pouch and red spice bowl' },
      { src: periPeriBag, alt: 'Peri Peri roasted makhana studio pack' },
      { src: gallery1, alt: 'Ceramic bowl of fiery peri-peri roasted makhana' },
      { src: roastedImg, alt: 'Iron vessel roasting process' },
    ],
    cartAsset: 'primary',
    spiceLevel: 'Medium-Hot · Fiery & Citrusy',
    tastingNotes: ['smoked chilli', 'roasted garlic', 'zesty kick'],
    highlights: [
      'Balanced bird’s eye chilli & paprika blend',
      'Olive oil infused — never deep-fried',
      'Whole jumbo Mithila grade lotus seeds',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 78%, Pure Olive Oil 14%, Peri Peri Spice Blend (Chilli, Paprika, Garlic, Onion, Dry Lemon, Oregano, Sea Salt) 8%.',
    nutrition: [
      { label: 'Energy', value: '131 kcal' },
      { label: 'Protein', value: '3.0 g' },
      { label: 'Dietary Fibre', value: '2.5 g' },
      { label: 'Total Fat', value: '4.4 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '175 mg' },
    ],
  },
  {
    id: 'cream-onion',
    anchor: 'cream-onion',
    category: 'creamy',
    badge: 'Family Pick',
    name: 'Cream & Onion',
    tagline: 'Creamy, savoury, hard to put down.',
    longDescription:
      'Silky cultured sour-cream notes paired with sweet spring onion chives over crisp olive-oil roasted lotus seeds. All the nostalgia of kettle-style cream & onion at a fraction of the heaviness.',
    stars: '★★★★☆',
    rating: 4.6,
    reviews: 84,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: creamOnionImg,
    bagImage: creamOnionBag,
    gallery: [
      { src: creamOnionImg, alt: 'Cream & Onion makhana pouch showcase' },
      { src: creamOnionBag, alt: 'Cream & Onion roasted makhana standing bag' },
      { src: gallery5, alt: 'Cream & Onion makhana bowl on sunny table' },
      { src: oliveOilImg, alt: 'Tumbled in pure olive oil' },
    ],
    cartAsset: 'primary',
    spiceLevel: 'Mild · Silky & Savoury',
    tastingNotes: ['cultured cream', 'spring chive', 'roasted onion'],
    highlights: [
      'Kid-approved, zero artificial flavouring',
      'Slow dry-roasted for lasting crispness',
      'Pure olive oil with zero refined palm oil',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 78%, Pure Olive Oil 14%, Cream & Onion Seasoning (Milk Solids, Dehydrated Spring Onion, Parsley, Sea Salt, Raw Cane Sugar) 8%.',
    nutrition: [
      { label: 'Energy', value: '134 kcal' },
      { label: 'Protein', value: '3.2 g' },
      { label: 'Dietary Fibre', value: '2.2 g' },
      { label: 'Total Fat', value: '4.5 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '164 mg' },
    ],
  },
  {
    id: 'tangy-tomato',
    anchor: 'tangy-tomato',
    category: 'tangy',
    badge: 'All-Day Snack',
    name: 'Tangy Tomato',
    tagline: 'A tangy tomato twist in every bite.',
    longDescription:
      'Sun-ripened tomato powder, crushed black pepper, and gentle coriander warmth dusted across slow-roasted makhana puffs. Bright, sweet-tangy, and effortlessly addictive straight out of the pouch.',
    stars: '★★★★★',
    rating: 4.8,
    reviews: 72,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: tangyTomatoImg,
    bagImage: tangyTomatoBag,
    gallery: [
      { src: tangyTomatoImg, alt: 'Tangy Tomato makhana pouch and dish' },
      { src: tangyTomatoBag, alt: 'Tangy Tomato studio pouch' },
      { src: gallery8, alt: 'Pan-roasted tangy tomato makhana with herbs' },
      { src: roastedImg, alt: 'Clay pot dry-roasting craft' },
    ],
    cartAsset: 'alt',
    spiceLevel: 'Gentle Warmth · Bright & Juicy',
    tastingNotes: ['sun-dried tomato', 'cracked pepper', 'garden herbs'],
    highlights: [
      'Real dehydrated tomato & whole spices',
      'Nitrogen-flushed barrier pouch for crunch',
      'Zero preservatives or synthetic dyes',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 78%, Pure Olive Oil 14%, Tomato Spice Mix (Spray-Dried Tomato Powder, Amchur, Black Pepper, Coriander, Rock Salt, Jaggery Powder) 8%.',
    nutrition: [
      { label: 'Energy', value: '129 kcal' },
      { label: 'Protein', value: '3.0 g' },
      { label: 'Dietary Fibre', value: '2.4 g' },
      { label: 'Total Fat', value: '4.2 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '158 mg' },
    ],
  },
  {
    id: 'achari',
    anchor: 'achari',
    category: 'spicy',
    badge: 'Desi Classic',
    name: 'Achari',
    tagline: 'Bold pickle spices. Irresistible crunch.',
    longDescription:
      'Inspired by heirloom Mithila mango achaar masala: roasted fenugreek, nigella seeds, fennel, mustard, and dry mango amchur kissed with pure olive oil for deep, unmistakable Indian tang.',
    stars: '★★★★☆',
    rating: 4.5,
    reviews: 58,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: achariImg,
    bagImage: achariBag,
    gallery: [
      { src: achariImg, alt: 'Achari makhana pouch and spices' },
      { src: achariBag, alt: 'Achari roasted makhana standing pouch' },
      { src: gallery7, alt: 'Shared bowls of spiced roasted makhana' },
      { src: farmersImg, alt: 'Small-scale Mithila farmer harvest' },
    ],
    cartAsset: 'alt',
    spiceLevel: 'Medium · Nostalgic Pickle Spice',
    tastingNotes: ['panch phoran', 'raw mango tang', 'roasted mustard'],
    highlights: [
      'Heirloom panch-phoran roasted masala',
      'Direct farm-gate Mithila lotus seeds',
      'Rich aroma without heavy pickle oil',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 78%, Pure Olive Oil 14%, Achari Masala (Dry Mango Amchur, Fennel, Fenugreek, Nigella, Mustard, Kashmiri Chilli, Rock Salt) 8%.',
    nutrition: [
      { label: 'Energy', value: '130 kcal' },
      { label: 'Protein', value: '3.1 g' },
      { label: 'Dietary Fibre', value: '2.6 g' },
      { label: 'Total Fat', value: '4.3 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '172 mg' },
    ],
  },
  {
    id: 'mint',
    anchor: 'mint',
    category: 'creamy',
    badge: 'Tea-Time Pair',
    name: 'Mint',
    tagline: 'Cool mint flavour. A refreshing crunch.',
    longDescription:
      'Garden pudina leaves, roasted cumin, and a touch of black salt folded lightly into crisp olive-oil roasted fox nuts. Cooling, herbaceous, and built for afternoon tea breaks.',
    stars: '★★★★★',
    rating: 4.9,
    reviews: 64,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: mintImg,
    bagImage: mintMakhanaBag,
    gallery: [
      { src: mintImg, alt: 'Mint makhana pouch with fresh pudina leaves' },
      { src: mintMakhanaBag, alt: 'Mint Makhana standing pouch' },
      { src: gallery3, alt: 'Bowls of mint roasted makhana on linen' },
      { src: oliveOilImg, alt: 'Lightly tumbled in pure olive oil' },
    ],
    cartAsset: 'alt',
    spiceLevel: 'Cooling · Crisp Pudina & Jeera',
    tastingNotes: ['garden pudina', 'toasted cumin', 'kala namak finish'],
    highlights: [
      'Crisp garden mint & roasted jeera lift',
      'Lighter afternoon alternative to biscuits',
      'Naturally gluten-free & roasted never fried',
    ],
    ingredients:
      'Popped Lotus Seeds (Makhana) 79%, Pure Olive Oil 14%, Mint Pudina Seasoning (Dehydrated Mint Leaves, Roasted Cumin, Black Salt, Ginger Powder, Sea Salt) 7%.',
    nutrition: [
      { label: 'Energy', value: '127 kcal' },
      { label: 'Protein', value: '3.1 g' },
      { label: 'Dietary Fibre', value: '2.5 g' },
      { label: 'Total Fat', value: '4.1 g' },
      { label: 'Trans Fat', value: '0 g' },
      { label: 'Sodium', value: '154 mg' },
    ],
  },
]

const PRODUCT_ALIASES = {
  'salt-pepper': 'himalayan-pink-salt',
  'pink-salt': 'himalayan-pink-salt',
  'mint-makhana': 'mint',
}

export function getProductById(idOrSlug) {
  if (!idOrSlug) return null
  const normalized = PRODUCT_ALIASES[idOrSlug] || idOrSlug
  return (
    PRODUCTS.find(
      (item) => item.id === normalized || item.anchor === normalized,
    ) || null
  )
}

export function getPackPrice(basePrice, packId = 'single') {
  const pack = PACK_OPTIONS.find((opt) => opt.id === packId) || PACK_OPTIONS[0]
  const rawTotal = basePrice * pack.multiplier
  return Math.round(rawTotal * (1 - pack.discountRate))
}
