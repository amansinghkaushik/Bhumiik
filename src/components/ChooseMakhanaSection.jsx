import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../data/products'
import { gsap } from '../lib/gsap'
import { ProductCard } from './ProductCard'
import { StaggeredHeading } from './StaggeredHeading'

export function ChooseMakhanaSection({
  onAddToCart,
  onSelectProduct,
  onViewAll,
}) {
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
      onAddToCart(product, 'single', 1)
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
          href="/products"
          onClick={(e) => {
            if (onViewAll) {
              e.preventDefault()
              onViewAll()
            }
          }}
          className="choose-view-all font-inter font-medium text-[16px] leading-[24px] text-[#05350d] hover:underline underline-offset-4 whitespace-nowrap sm:mb-1 cursor-pointer"
        >
          View all
        </a>
      </div>

      {/* 3-column product grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]"
      >
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdded={recentlyAddedId === product.id}
            onSelectProduct={onSelectProduct}
            onAddToCart={handleAdd}
          />
        ))}
      </div>
    </section>
  )
}

export default ChooseMakhanaSection
