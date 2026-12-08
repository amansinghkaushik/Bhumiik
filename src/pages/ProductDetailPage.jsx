import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'
import cartIcon from '../assets/icons/cart.svg'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { ProductCard } from '../components/ProductCard'
import { StaggeredHeading } from '../components/StaggeredHeading'
import { PACK_OPTIONS, PRODUCTS, getPackPrice } from '../data/products'
import { gsap } from '../lib/gsap'

export function ProductDetailPage({
  product,
  ready = true,
  cartCount = 0,
  onCartClick,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}) {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0)
  const [selectedPack, setSelectedPack] = useState('single')
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState('ingredients')
  const [isAdded, setIsAdded] = useState(false)
  const [relatedAddedId, setRelatedAddedId] = useState(null)

  const pageRef = useRef(null)

  useEffect(() => {
    if (!ready) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pdp-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [product?.id, ready])

  const relatedProducts = useMemo(() => {
    if (!product) return PRODUCTS.slice(0, 3)
    return PRODUCTS.filter((item) => item.id !== product.id).slice(0, 3)
  }, [product])

  if (!product) {
    return null
  }

  const galleryImages = product.gallery || [
    { src: product.image, alt: product.name },
  ]
  const activeImage = galleryImages[selectedImgIdx] || galleryImages[0]
  const isBagPreview = selectedImgIdx === 1

  const activePack =
    PACK_OPTIONS.find((opt) => opt.id === selectedPack) || PACK_OPTIONS[0]
  const packUnitPrice = getPackPrice(product.price, activePack.id)
  const totalPrice = packUnitPrice * quantity

  const accordions = [
    {
      id: 'ingredients',
      title: 'Ingredients & Clean Label',
      content: (
        <div className="space-y-2">
          <p className="font-sf text-[15px] leading-[1.55] text-[#3e5644]">
            {product.ingredients}
          </p>
          <p className="font-inter text-[12.5px] font-medium text-[#05350d]">
            Gluten-free · Zero palm oil · No artificial preservatives
          </p>
        </div>
      ),
    },
    {
      id: 'nutrition',
      title: 'Nutrition Facts (per 30 g serving)',
      content: (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
          {product.nutrition.map((row) => (
            <div
              key={row.label}
              className="rounded-xl bg-[#fbfcf7] border border-[#05350d]/10 px-3 py-2.5"
            >
              <p className="font-inter text-[11px] uppercase tracking-[0.06em] text-[#536558]">
                {row.label}
              </p>
              <p className="font-inter font-semibold text-[16px] text-[#05350d] mt-0.5">
                {row.value}
              </p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'craft',
      title: 'Roasting Craft & Farm Origin',
      content: (
        <p className="font-sf text-[15px] leading-[1.55] text-[#3e5644]">
          Harvested by small-holder lotus farming families in Mithila, Bihar
          and dry-roasted in small iron vessels before light olive-oil seasoning
          tumbles—locking in an airy crunch without deep-frying.
        </p>
      ),
    },
    {
      id: 'delivery',
      title: 'Shipping, Shelf Life & Returns',
      content: (
        <p className="font-sf text-[15px] leading-[1.55] text-[#3e5644]">
          Sealed in nitrogen-flushed barrier pouches for up to 6 months of
          crunch. Enjoy free pan-India shipping, easy 7-day returns on unopened
          packs, and an automatic extra 15% off on prepaid orders.
        </p>
      ),
    },
  ]

  function handlePrimaryAddToCart() {
    if (onAddToCart) {
      onAddToCart(product, activePack.id, quantity)
    }
    setIsAdded(true)
    window.setTimeout(() => setIsAdded(false), 1400)
  }

  function handleBuyNow() {
    if (onAddToCart) {
      onAddToCart(product, activePack.id, quantity)
    }
    if (onCartClick) {
      onCartClick()
    }
  }

  function handleRelatedQuickAdd(item) {
    if (onAddToCart) {
      onAddToCart(item, 'single', 1)
    }
    setRelatedAddedId(item.id)
    window.setTimeout(() => {
      setRelatedAddedId((cur) => (cur === item.id ? null : cur))
    }, 1200)
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#d1ead6] flex flex-col">
      {/* Light sage navigation matching the page sections */}
      <Navbar
        tone="dark"
        cartCount={cartCount}
        onCartClick={onCartClick}
        onNavigate={onNavigate}
        onSearchSubmit={(query) =>
          onNavigate && onNavigate(`/products?q=${encodeURIComponent(query)}`)
        }
      />

      {/* Main Product Content */}
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: Sticky Gallery */}
          <div className="pdp-reveal lg:col-span-6 lg:sticky lg:top-8">
            <div className="bg-[#fbfcf7] rounded-[24px] p-4 sm:p-5 border border-[#05350d]/10 shadow-[0_18px_46px_rgba(5,53,13,0.08)]">
              <div className="relative w-full aspect-[4/3.6] rounded-[16px] overflow-hidden bg-[#eef3ec]">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className={`w-full h-full transition-all duration-300 ${
                    isBagPreview ? 'object-contain p-5' : 'object-cover'
                  }`}
                />
                {product.badge && (
                  <span className="absolute top-3.5 left-3.5 px-3.5 py-1.5 rounded-full bg-[#fbfcf7]/92 backdrop-blur-xs border border-[#05350d]/10 font-inter font-medium text-[12px] leading-none text-[#05350d]">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnail switcher */}
              <div className="grid grid-cols-4 gap-3 mt-4">
                {galleryImages.map((img, idx) => {
                  const isSelected = idx === selectedImgIdx
                  return (
                    <button
                      key={img.alt}
                      type="button"
                      onClick={() => setSelectedImgIdx(idx)}
                      aria-label={`View image ${idx + 1}: ${img.alt}`}
                      className={`aspect-square rounded-[12px] overflow-hidden bg-[#eef3ec] transition-all cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-[#05350d] ring-offset-2 ring-offset-[#fbfcf7]'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt=""
                        className={`w-full h-full ${
                          idx === 1 ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Purchase Card */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="pdp-reveal">
              <StaggeredHeading
                as="h1"
                active={ready}
                delaySec={0.04}
                lines={[product.name]}
                className="font-atelier font-normal text-[#05350d] text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.88]"
              />
              <p className="mt-3 font-inter font-semibold text-[19px] text-[#05350d]">
                {product.tagline}
              </p>
              <div className="mt-2.5 flex items-center gap-2.5 font-inter text-[15px]">
                <span className="text-[#05350d] font-medium">
                  {product.stars}
                </span>
                <span className="text-[#536558] font-medium">
                  {product.rating} · ({product.reviews} customer reviews)
                </span>
              </div>
            </div>

            <p className="pdp-reveal font-sf font-normal text-[16.5px] leading-[1.55] text-[#28402e]">
              {product.longDescription}
            </p>

            {/* Tasting Notes */}
            <div className="pdp-reveal flex flex-wrap items-center gap-2">
              {product.tastingNotes.map((note) => (
                <span
                  key={note}
                  className="px-3.5 py-1.5 rounded-full bg-[#bfe0c6] text-[#05350d] font-inter font-medium text-[12.5px] capitalize"
                >
                  {note}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="pdp-reveal space-y-2 border-y border-[#05350d]/10 py-4">
              {product.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 font-sf text-[15px] text-[#05350d]"
                >
                  <Check className="w-4 h-4 shrink-0 text-[#05350d]" strokeWidth={2.2} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Pack Size Selector + Purchase Box */}
            <div className="pdp-reveal bg-[#fbfcf7] rounded-[24px] p-5 sm:p-6 border border-[#05350d]/10 shadow-[0_14px_34px_rgba(5,53,13,0.06)] space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-inter font-semibold text-[32px] leading-none text-[#05350d] tabular-nums">
                    ₹{totalPrice}
                  </span>
                  <span className="ml-2 font-sf text-[14px] text-[#536558]">
                    ({activePack.weight} × {quantity})
                  </span>
                </div>
                <span className="font-inter text-[13px] font-medium text-[#536558]">
                  Incl. of all taxes
                </span>
              </div>

              <div>
                <p className="font-inter font-medium text-[12.5px] uppercase tracking-[0.06em] text-[#536558] mb-2.5">
                  Choose Pack Size
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PACK_OPTIONS.map((pack) => {
                    const isSelected = selectedPack === pack.id
                    const optionPrice = getPackPrice(product.price, pack.id)
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPack(pack.id)}
                        className={`p-3 rounded-[16px] border text-left transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                          isSelected
                            ? 'bg-[#eff8f1] border-[#05350d] ring-1 ring-[#05350d]'
                            : 'bg-white border-[#05350d]/15 hover:border-[#05350d]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-inter font-semibold text-[13.5px] text-[#05350d]">
                            {pack.label}
                          </span>
                        </div>
                        <p className="font-sf text-[12.5px] text-[#536558]">
                          {pack.weight}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-1">
                          <span className="font-inter font-semibold text-[15px] text-[#05350d]">
                            ₹{optionPrice}
                          </span>
                          {pack.badge && (
                            <span className="text-[10.5px] font-inter font-medium px-2 py-0.5 rounded-full bg-[#05350d] text-white whitespace-nowrap">
                              {pack.badge}
                            </span>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Quantity + Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <div className="inline-flex items-center justify-between rounded-[12px] bg-[#eff8f1] border border-[#05350d]/15 h-[50px] px-1.5 sm:w-[132px] shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="size-9 rounded-lg flex items-center justify-center text-[#05350d] hover:bg-[#d1ead6] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-inter font-semibold text-[16px] text-[#05350d] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="size-9 rounded-lg flex items-center justify-center text-[#05350d] hover:bg-[#d1ead6] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrimaryAddToCart}
                  className="flex-1 h-[50px] rounded-[12px] bg-[#05350d] hover:bg-[#084a13] active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-white font-inter font-medium text-[15.5px] cursor-pointer"
                >
                  <img
                    src={cartIcon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isAdded ? 'Added to cart ✓' : `Add to cart · ₹${totalPrice}`}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-[46px] rounded-[12px] border border-[#05350d] text-[#05350d] hover:bg-[#05350d] hover:text-white active:scale-[0.99] transition-all font-inter font-medium text-[14.5px] cursor-pointer"
              >
                Buy Now · Extra 15% Off Prepaid
              </button>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3 font-sf text-[13px] text-[#536558]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#05350d]" />
                  Free Pan-India Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#05350d]" />
                  Roasted in small batches · Mithila Origin
                </span>
              </div>
            </div>

            {/* Detail Accordions (same green pill style as FAQ section) */}
            <div className="pdp-reveal flex flex-col gap-3 pt-2">
              {accordions.map((item) => {
                const isOpen = openAccordion === item.id
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? 'rounded-[24px] bg-[#eff8f1] border border-[#05350d]/15 shadow-[0_10px_28px_rgba(5,53,13,0.06)]'
                        : 'rounded-[32px] bg-[#bfe0c6] border border-[#05350d]/8 hover:bg-[#b5dbc0]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : item.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full pl-5 pr-3.5 py-3 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-inter font-semibold text-[16px] text-[#05350d]">
                        {item.title}
                      </span>
                      <span
                        className={`shrink-0 size-9 rounded-full flex items-center justify-center text-[#05350d] transition-colors ${
                          isOpen ? 'bg-[#d1ead6]' : 'bg-[#fbfcf7]'
                        }`}
                      >
                        {isOpen ? (
                          <X className="w-4 h-4" strokeWidth={1.85} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.85} />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-1">{item.content}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Flavours Section */}
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-4 pb-16 md:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <StaggeredHeading
            as="h2"
            lines={['Explore More', 'Flavours']}
            className="font-atelier font-normal text-[#05350d] text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.84]"
          />
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('/products')}
            className="inline-flex items-center gap-2 font-inter font-medium text-[15px] text-[#05350d] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap sm:mb-1"
          >
            <span>View all flavours</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              showBadge={true}
              isAdded={relatedAddedId === item.id}
              onSelectProduct={onSelectProduct}
              onAddToCart={handleRelatedQuickAdd}
            />
          ))}
        </div>
      </section>

      <Footer onNavigate={onNavigate} onSelectProduct={onSelectProduct} />
    </div>
  )
}

export default ProductDetailPage
