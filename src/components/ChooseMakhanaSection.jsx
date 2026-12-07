import { useEffect, useRef, useState } from 'react'
import cartAltIcon from '../assets/icons/cart-alt.svg'
import { gsap } from '../lib/gsap'
import { StaggeredHeading } from './StaggeredHeading'
import cartIcon from '../assets/icons/cart.svg'
import achariImg from '../assets/images/products/achari.png'
import creamOnionImg from '../assets/images/products/cream-onion.png'
import pinkSaltImg from '../assets/images/products/himalayan-pink-salt.png'
import mintImg from '../assets/images/products/mint.png'
import periPeriImg from '../assets/images/products/peri-peri.png'
import tangyTomatoImg from '../assets/images/products/tangy-tomato.png'

const PRODUCTS = [
  {
    id: 'himalayan-pink-salt',
    anchor: 'pink-salt',
    name: 'Himalayan Pink Salt',
    description: 'Lightly salted. Simply satisfying.',
    stars: '★★★★★',
    reviews: 128,
    price: 149,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹186.25 / 100 g',
    image: pinkSaltImg,
    cartAsset: 'primary',
  },
  {
    id: 'peri-peri',
    anchor: 'peri-peri',
    name: 'Peri Peri',
    description: 'A bold kick in every crunchy bite.',
    stars: '★★★★★',
    reviews: 96,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: periPeriImg,
    cartAsset: 'primary',
  },
  {
    id: 'cream-onion',
    anchor: 'cream-onion',
    name: 'Cream & Onion',
    description: 'Creamy, savoury, hard to put down.',
    stars: '★★★★☆',
    reviews: 84,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: creamOnionImg,
    cartAsset: 'primary',
  },
  {
    id: 'tangy-tomato',
    anchor: 'tangy-tomato',
    name: 'Tangy Tomato',
    description: 'A tangy tomato twist in every bite.',
    stars: '★★★★★',
    reviews: 72,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: tangyTomatoImg,
    cartAsset: 'alt',
  },
  {
    id: 'achari',
    anchor: 'achari',
    name: 'Achari',
    description: 'Bold pickle spices. Irresistible crunch.',
    stars: '★★★★☆',
    reviews: 58,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: achariImg,
    cartAsset: 'alt',
  },
  {
    id: 'mint',
    anchor: 'mint',
    name: 'Mint',
    description: 'Cool mint flavour. A refreshing crunch.',
    stars: '★★★★★',
    reviews: 64,
    price: 169,
    weight: '80 g · Roasted makhana',
    unitPrice: '₹211.25 / 100 g',
    image: mintImg,
    cartAsset: 'alt',
  },
]

export function ChooseMakhanaSection({ onAddToCart }) {
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.choose-view-all', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.product-card', {
        y: 44,
        opacity: 0,
        scale: 0.97,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  function handleAdd(product) {
    if (onAddToCart) {
      onAddToCart(product)
    }
    setRecentlyAddedId(product.id)
    window.setTimeout(() => {
      setRecentlyAddedId((cur) => (cur === product.id ? null : cur))
    }, 1200)
  }

  return (
    <section
      ref={sectionRef}
      id="products"
      className="w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-16 md:pt-24 lg:pt-[144px]"
    >
      {/* Header row */}
      <div
        ref={headerRef}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-[96px]"
      >
        <StaggeredHeading
          as="h2"
          lines={['Choose Your', 'Makhana']}
          className="font-atelier font-normal text-[#05350d] text-[clamp(3rem,8.88vw,8rem)] leading-[0.82] max-w-[880px]"
        />
        <a
          href="#flavors"
          className="choose-view-all font-inter font-medium text-[16px] leading-[24px] text-[#05350d] hover:underline underline-offset-4 whitespace-nowrap sm:mb-1"
        >
          View all
        </a>
      </div>

      {/* 3-column product grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]"
      >
        {PRODUCTS.map((product) => {
          const isAdded = recentlyAddedId === product.id
          return (
            <article
              key={product.id}
              id={product.anchor}
              className="product-card bg-[#fbfcf7] rounded-[24px] p-[16px] pb-[24px] flex flex-col gap-[24px]"
            >
              <div className="w-full aspect-[392/332] rounded-[16px] overflow-hidden bg-[#eef3ec]">
                <img
                  src={product.image}
                  alt={`${product.name} roasted makhana pouch`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="px-[8px] flex flex-col gap-[16px]">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-inter font-semibold text-[24px] leading-[32px] text-[#05350d]">
                    {product.name}
                  </h3>
                  <p className="font-inter font-normal text-[16px] leading-[24px] text-black">
                    {product.description}
                  </p>
                  <p className="font-inter font-medium text-[16px] leading-[24px]">
                    <span className="text-[#05350d]">{product.stars}</span>
                    <span className="ml-2 text-[#536558] underline decoration-solid">
                      ({product.reviews} reviews)
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="font-inter font-semibold text-[24px] leading-[32px] text-[#05350d]">
                    ₹{product.price}
                  </p>
                  <div className="font-inter font-normal text-[16px] leading-[24px] text-[#536558] text-right">
                    <p>{product.weight}</p>
                    <p>{product.unitPrice}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className="w-full h-[48px] rounded-[12px] bg-[#05350d] hover:bg-[#084a13] active:scale-[0.99] transition-all flex items-center justify-center gap-[8px] cursor-pointer"
                >
                  {product.cartAsset === 'alt' ? (
                    <span className="relative size-[20px] shrink-0">
                      <img
                        src={cartAltIcon}
                        alt=""
                        width={24}
                        height={24}
                        className="absolute left-0 top-0 max-w-none"
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <img
                      src={cartIcon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-inter font-medium text-[16px] leading-[24px] text-white">
                    {isAdded ? 'Added to cart ✓' : 'Add to cart'}
                  </span>
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ChooseMakhanaSection
