import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import cartAltIcon from '../assets/icons/cart-alt.svg'
import { getProductById } from '../data/products'
import { gsap } from '../lib/gsap'
import { StaggeredHeading } from './StaggeredHeading'
import achariBag from '../assets/images/flavors/achari-bag.png'
import creamOnionBag from '../assets/images/flavors/cream-onion-bag.png'
import mintMakhanaBag from '../assets/images/flavors/mint-makhana.png'
import periPeriBag from '../assets/images/flavors/peri-peri-bag.png'
import saltPepperBag from '../assets/images/flavors/salt-pepper-bag.png'
import tangyTomatoBag from '../assets/images/flavors/tangy-tomato-bag.png'

const FLAVORS = [
  {
    id: 'salt-pepper',
    name: 'Salt & Pepper',
    tagline: 'A classic crunch with a peppery kick.',
    price: 149,
    weight: '80 g',
    image: saltPepperBag,
  },
  {
    id: 'peri-peri',
    name: 'Peri Peri',
    tagline: 'A bold kick in every crunchy bite.',
    price: 169,
    weight: '80 g',
    image: periPeriBag,
  },
  {
    id: 'achari',
    name: 'Achari',
    tagline: 'Bold pickle spices. Irresistible crunch.',
    price: 169,
    weight: '80 g',
    image: achariBag,
  },
  {
    id: 'tangy-tomato',
    name: 'Tangy Tomato',
    tagline: 'A tangy tomato twist in every bite.',
    price: 169,
    weight: '80 g',
    image: tangyTomatoBag,
  },
  {
    id: 'cream-onion',
    name: 'Cream & Onion',
    tagline: 'Creamy, savoury, hard to put down.',
    price: 169,
    weight: '80 g',
    image: creamOnionBag,
  },
  {
    id: 'mint',
    name: 'Mint Makhana',
    tagline: 'Cool mint flavour. A refreshing crunch.',
    price: 169,
    weight: '80 g',
    image: mintMakhanaBag,
  },
]

const STEP_DELAY_MS = 2700
const TRANSITION_DURATION_MS = 1600
const S_CURVE_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)'

// Slot layouts matching the Figma fan: side items tilt right, middle item tilts left
const SLOTS = {
  '-3': { left: -46, top: 70, width: 30, rotate: 20.07, opacity: 0 },
  '-2': { left: -12.15, top: 69.75, width: 30, rotate: 17.94, opacity: 1 },
  '-1': { left: 18.35, top: 67.41, width: 25.79, rotate: 20.07, opacity: 1 },
  0: { left: 50.23, top: 66.73, width: 25.79, rotate: -17.89, opacity: 1 },
  1: { left: 83.45, top: 68.7, width: 25.79, rotate: 20.07, opacity: 1 },
  2: { left: 114.2, top: 66.44, width: 30, rotate: 20.07, opacity: 1 },
  3: { left: 146, top: 67, width: 30, rotate: 20.07, opacity: 0 },
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function interpolateSlot(pos) {
  const clamped = Math.max(-3, Math.min(3, pos))
  const lo = Math.floor(clamped)
  const hi = Math.ceil(clamped)
  const t = clamped - lo
  const a = SLOTS[lo]
  const b = SLOTS[hi]

  const absPos = Math.abs(clamped)
  const zIndex = absPos < 0.5 ? 20 : absPos < 1.5 ? 12 : absPos < 2.5 ? 10 : 5

  return {
    left: lerp(a.left, b.left, t),
    top: lerp(a.top, b.top, t),
    width: lerp(a.width, b.width, t),
    rotate: lerp(a.rotate, b.rotate, t),
    opacity: lerp(a.opacity, b.opacity, t),
    zIndex,
  }
}

function getFlavorAt(absIndex) {
  const count = FLAVORS.length
  return FLAVORS[((absIndex % count) + count) % count]
}

function FloatingShopCard({
  flavor,
  addedId,
  onShopNow,
  onViewDetails,
  className = '',
}) {
  const isAdded = addedId === flavor.id
  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className={`bg-white/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 ring-1 ring-[#05350d]/10 rounded-[24px] p-6 shadow-[0_20px_48px_-12px_rgba(5,53,13,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] flex flex-col gap-3 items-start cursor-default ${className}`}
    >
      <div className="flex items-start justify-between gap-3 w-full">
        <button
          type="button"
          onClick={() => onViewDetails && onViewDetails(flavor)}
          className="text-left font-inter font-semibold text-[22px] leading-[1.2] tracking-[-0.02em] text-[#05350d] hover:text-[#084a13] hover:underline underline-offset-4 cursor-pointer"
        >
          {flavor.name}
        </button>
        <span className="shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-[#05350d]/10 font-inter font-medium text-[12px] leading-none text-[#05350d]">
          {flavor.weight}
        </span>
      </div>

      <p className="font-sf font-normal text-[14.5px] leading-[1.45] text-[#28402e]/85">
        {flavor.tagline}
      </p>

      <div className="w-full pt-3 mt-1 border-t border-[#05350d]/10 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 w-full">
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <p className="font-inter font-semibold text-[26px] leading-none tracking-[-0.02em] text-[#05350d]">
              ₹{flavor.price}
            </p>
            <span className="font-inter font-normal text-[12.5px] text-[#536558]">
              / pack
            </span>
          </div>

          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(flavor)}
              className="inline-flex items-center gap-1 font-inter font-medium text-[12.5px] text-[#05350d] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>View pack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onShopNow(flavor)}
          className="w-full h-[46px] rounded-[14px] bg-[#05350d] hover:bg-[#084a13] active:scale-[0.985] transition-all shadow-[0_6px_18px_rgba(5,53,13,0.22)] flex items-center justify-center gap-2 cursor-pointer"
        >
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
          <span className="font-inter font-medium text-[15px] leading-none tracking-[-0.01em] text-white whitespace-nowrap">
            {isAdded ? 'Added to cart ✓' : 'Shop now'}
          </span>
        </button>
      </div>
    </div>
  )
}

export function FindFlavorSection({ onAddToCart, onSelectProduct }) {
  // Start at index 2 (Achari) so initial render matches the Figma frame
  const [step, setStep] = useState(2)
  const [dragProgress, setDragProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [cardHovered, setCardHovered] = useState(false)
  const [hoveredAbsIndex, setHoveredAbsIndex] = useState(null)
  const [addedId, setAddedId] = useState(null)

  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    totalMoved: 0,
    slotWidth: 360,
  })

  const isPaused = isDragging || cardHovered || hoveredAbsIndex === step

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.flavor-subtitle', {
        x: -32,
        opacity: 0,
        duration: 0.85,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('.flavor-shop-card', {
        y: 34,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Slow, smooth stop-motion advance one flavour at a time
  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1)
    }, STEP_DELAY_MS)
    return () => window.clearInterval(timer)
  }, [isPaused])

  function handlePointerDown(e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const stageWidth = stageRef.current?.offsetWidth || 1080
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      totalMoved: 0,
      slotWidth: Math.max(220, stageWidth * 0.28),
    }
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e) {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== e.pointerId) return

    const dx = e.clientX - drag.startX
    drag.totalMoved = Math.max(drag.totalMoved, Math.abs(dx))
    let progress = dx / drag.slotWidth

    // Rebase continuously so dragging across multiple products feels seamless
    if (progress <= -1) {
      const stepsDelta = Math.floor(-progress)
      setStep((prev) => prev + stepsDelta)
      drag.startX -= stepsDelta * drag.slotWidth
      progress += stepsDelta
    } else if (progress >= 1) {
      const stepsDelta = Math.floor(progress)
      setStep((prev) => prev - stepsDelta)
      drag.startX += stepsDelta * drag.slotWidth
      progress -= stepsDelta
    }

    setDragProgress(progress)
  }

  function endDrag(e) {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== e.pointerId) return

    drag.active = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    const finalProgress = dragProgress
    setIsDragging(false)
    window.requestAnimationFrame(() => {
      if (finalProgress <= -0.16) {
        setStep((prev) => prev + 1)
      } else if (finalProgress >= 0.16) {
        setStep((prev) => prev - 1)
      }
      setDragProgress(0)
    })
  }

  function handleBagClick(slotOffset) {
    if (dragRef.current.totalMoved > 6) return
    if (slotOffset !== 0) {
      setStep((prev) => prev + slotOffset)
    }
  }

  function handleShopNow(flavor) {
    const matchedProduct = getProductById(flavor.id)
    if (onAddToCart && matchedProduct) {
      onAddToCart(matchedProduct, 'single', 1)
    } else if (onAddToCart) {
      onAddToCart(flavor, 'single', 1)
    }
    setAddedId(flavor.id)
    window.setTimeout(() => {
      setAddedId((cur) => (cur === flavor.id ? null : cur))
    }, 1200)
  }

  function handleViewDetails(flavor) {
    const matchedProduct = getProductById(flavor.id)
    if (onSelectProduct && matchedProduct) {
      onSelectProduct(matchedProduct)
    }
  }

  const slotRange = [-3, -2, -1, 0, 1, 2, 3]
  const activeMiddleFlavor = getFlavorAt(step + Math.round(-dragProgress))

  return (
    <section
      ref={sectionRef}
      id="flavors"
      className="w-full overflow-x-clip pt-8 md:pt-12 pb-6"
    >
      {/* Desktop: unified 1440x1250 drag stage with always-visible middle shop card */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-roledescription="carousel"
        aria-label="Find your flavour carousel — drag horizontally to browse"
        className={`hidden md:block relative w-full max-w-[1440px] mx-auto aspect-[1440/1250] select-none touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
      >
        <StaggeredHeading
          as="h2"
          lines={['FIND', 'YOUR', 'FLAVOR']}
          className="absolute left-[3.89%] top-0 w-[88.89%] font-atelier font-normal text-[#05350d] text-[min(17.22vw,248px)] leading-[0.72] z-0 pointer-events-none"
        />

        <p className="flavor-subtitle absolute left-[76.74%] top-[33.04%] w-[19.38%] font-sf font-normal text-[min(1.67vw,24px)] leading-[1.2] text-[rgba(60,60,67,0.6)] z-20 pointer-events-none">
          Pick a flavour to see what it tastes like and what is in it.
        </p>

        {slotRange.map((slotOffset) => {
          const absIndex = step + slotOffset
          const flavor = getFlavorAt(absIndex)
          const pos = interpolateSlot(slotOffset + dragProgress)
          const isVisible = pos.opacity > 0.02

          return (
            <button
              key={absIndex}
              type="button"
              tabIndex={slotOffset === 0 ? 0 : -1}
              aria-hidden={!isVisible || undefined}
              aria-label={
                isVisible ? `Show ${flavor.name} in center` : undefined
              }
              onMouseEnter={() => isVisible && setHoveredAbsIndex(absIndex)}
              onMouseLeave={() =>
                setHoveredAbsIndex((cur) => (cur === absIndex ? null : cur))
              }
              onClick={() => handleBagClick(slotOffset)}
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                width: `${pos.width}%`,
                aspectRatio:
                  slotOffset === -2 || slotOffset === 2
                    ? '432 / 608'
                    : '371 / 523',
                opacity: pos.opacity,
                zIndex: pos.zIndex,
                transform: `translate(-50%, -50%) rotate(${pos.rotate}deg)`,
                transitionProperty: 'left, top, width, transform, opacity',
                transitionDuration: isDragging
                  ? '0ms'
                  : `${TRANSITION_DURATION_MS}ms`,
                transitionTimingFunction: S_CURVE_EASING,
              }}
              className={`absolute rounded-[24px] focus:outline-none ${isVisible ? '' : 'pointer-events-none'
                }`}
            >
              <img
                src={flavor.image}
                alt={isVisible ? `${flavor.name} makhana pouch` : ''}
                className="w-full h-full object-contain pointer-events-none select-none"
                draggable={false}
              />
            </button>
          )
        })}

        {/* Always-visible Floating Shop Card for the active middle product */}
        <div
          onMouseEnter={() => setCardHovered(true)}
          onMouseLeave={() => setCardHovered(false)}
          style={{ left: '52.36%', top: '58.34%' }}
          className="flavor-shop-card absolute z-30 w-[min(320px,24vw)]"
        >
          <FloatingShopCard
            flavor={activeMiddleFlavor}
            addedId={addedId}
            onShopNow={handleShopNow}
            onViewDetails={onSelectProduct ? handleViewDetails : undefined}
          />
        </div>
      </div>

      {/* Mobile: draggable single-focus showcase with always-visible card */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`md:hidden px-6 select-none touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
      >
        <StaggeredHeading
          as="h2"
          lines={['FIND', 'YOUR', 'FLAVOR']}
          className="font-atelier font-normal text-[#05350d] text-[clamp(3.75rem,17.22vw,5.5rem)] leading-[0.72]"
        />
        <p className="flavor-subtitle mt-4 font-sf font-normal text-[17px] leading-[1.2] text-[rgba(60,60,67,0.6)] max-w-[279px]">
          Pick a flavour to see what it tastes like and what is in it.
        </p>

        <div className="mt-6 flex flex-col items-center gap-5">
          <div
            onMouseEnter={() => setHoveredAbsIndex(step)}
            onMouseLeave={() =>
              setHoveredAbsIndex((cur) => (cur === step ? null : cur))
            }
            style={{
              transform: `translateX(${dragProgress * 85}px) rotate(${-15 + dragProgress * 18}deg)`,
              transitionProperty: 'transform',
              transitionDuration: isDragging
                ? '0ms'
                : `${TRANSITION_DURATION_MS}ms`,
              transitionTimingFunction: S_CURVE_EASING,
            }}
          >
            <img
              src={activeMiddleFlavor.image}
              alt={`${activeMiddleFlavor.name} makhana pouch`}
              className="w-56 h-72 object-contain pointer-events-none select-none"
              draggable={false}
            />
          </div>

          <div
            onMouseEnter={() => setCardHovered(true)}
            onMouseLeave={() => setCardHovered(false)}
            className="flavor-shop-card w-full max-w-[320px]"
          >
            <FloatingShopCard
              flavor={activeMiddleFlavor}
              addedId={addedId}
              onShopNow={handleShopNow}
              onViewDetails={onSelectProduct ? handleViewDetails : undefined}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FindFlavorSection
