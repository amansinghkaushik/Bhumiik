import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { ProductCard } from '../components/ProductCard'
import { StaggeredHeading } from '../components/StaggeredHeading'
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products'
import { gsap } from '../lib/gsap'

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' },
]

export function ProductListingPage({
  initialSearch = '',
  ready = true,
  cartCount = 0,
  onCartClick,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [sortBy, setSortBy] = useState('featured')
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)

  const pageRef = useRef(null)

  useEffect(() => {
    if (!ready) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.plp-hero-fade',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [ready])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const base = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.tagline.toLowerCase().includes(query) ||
        product.tastingNotes.some((n) => n.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'rating') {
      return [...base].sort((a, b) => b.rating - a.rating)
    }
    return base
  }, [activeCategory, searchQuery, sortBy])

  function handleQuickAdd(product) {
    if (onAddToCart) {
      onAddToCart(product, 'single', 1)
    }
    setRecentlyAddedId(product.id)
    window.setTimeout(() => {
      setRecentlyAddedId((cur) => (cur === product.id ? null : cur))
    }, 1200)
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#d1ead6] flex flex-col">
      {/* Light sage page header matching Home sections */}
      <Navbar
        tone="dark"
        cartCount={cartCount}
        onCartClick={onCartClick}
        onNavigate={onNavigate}
        onSearchSubmit={(q) => setSearchQuery(q)}
      />

      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-10 md:pt-14 pb-8 md:pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <StaggeredHeading
            as="h1"
            active={ready}
            delaySec={0.04}
            lines={['Our Makhana', 'Collection']}
            className="font-atelier font-normal text-[#05350d] text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.84]"
          />

          <p className="plp-hero-fade font-sf font-normal text-[17px] md:text-[19px] leading-[1.45] text-[rgba(60,60,67,0.72)] max-w-[380px]">
            Explore every small-batch roasted flavour crafted with Mithila
            farmers. Click any pouch card to pick pack sizes, inspect tasting
            notes, and view full nutrition details.
          </p>
        </div>
      </section>

      {/* Catalog Filters + Product Grid */}
      <section className="flex-1 w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-2 pb-16 md:pb-24">
        {/* Controls Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`h-[40px] px-4 rounded-full font-inter font-medium text-[13px] transition-colors cursor-pointer whitespace-nowrap ${isActive
                    ? 'bg-[#05350d] text-white'
                    : 'bg-[#bfe0c6] text-[#05350d] hover:bg-[#b1dab9]'
                    }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#536558] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search flavours or notes..."
                aria-label="Filter makhana flavours"
                className="w-full h-[40px] pl-10 pr-8 rounded-full bg-[#eff8f1] border border-[#05350d]/15 font-sf text-[14px] text-[#05350d] placeholder:text-[#536558]/80 focus:outline-none focus:border-[#05350d]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#536558] hover:text-[#05350d] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2 h-[40px] px-3.5 rounded-full bg-[#eff8f1] border border-[#05350d]/15">
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-[#05350d] shrink-0"
                strokeWidth={1.75}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent font-inter font-medium text-[13px] text-[#05350d] focus:outline-none cursor-pointer pr-1"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="font-inter font-medium text-[14px] text-[#3e5644]">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'flavour' : 'flavours'}
          </p>
          {(activeCategory !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                setSearchQuery('')
              }}
              className="font-inter font-medium text-[13.5px] text-[#05350d] underline underline-offset-4 hover:text-[#084a13] cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#fbfcf7] rounded-[24px] p-12 text-center border border-[#05350d]/10">
            <h2 className="font-inter font-semibold text-[22px] text-[#05350d]">
              No matching makhana found
            </h2>
            <p className="mt-2 font-sf text-[15.5px] text-[#536558]">
              Try clearing your search or switching back to all roasted
              flavours.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                setSearchQuery('')
              }}
              className="mt-6 h-[44px] px-6 rounded-full bg-[#05350d] text-white font-inter font-medium text-[14px] hover:bg-[#084a13] transition-colors cursor-pointer"
            >
              Show all flavours
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showBadge={true}
                isAdded={recentlyAddedId === product.id}
                onSelectProduct={onSelectProduct}
                onAddToCart={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      <Footer onNavigate={onNavigate} onSelectProduct={onSelectProduct} />
    </div>
  )
}

export default ProductListingPage
