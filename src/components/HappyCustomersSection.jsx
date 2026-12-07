import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'
import quoteIcon from '../assets/icons/customers/quote.svg'
import quoteAltIcon from '../assets/icons/customers/quote-alt.svg'
import chevronLeftIcon from '../assets/icons/customers/chevron-left.svg'
import chevronRightIcon from '../assets/icons/customers/chevron-right.svg'
import arrowRightIcon from '../assets/icons/customers/arrow-right.svg'
import jennyWilsonImg from '../assets/images/customers/jenny-wilson.png'
import avatar2Img from '../assets/images/customers/avatar-2.jpg'
import avatar3Img from '../assets/images/customers/avatar-3.jpg'
import avatar4Img from '../assets/images/customers/avatar-4.jpg'
import avatar5Img from '../assets/images/customers/avatar-5.jpg'
import avatar6Img from '../assets/images/customers/avatar-6.jpg'
import avatar7Img from '../assets/images/customers/avatar-7.jpg'
import avatar8Img from '../assets/images/customers/avatar-8.jpg'
import avatar9Img from '../assets/images/customers/avatar-9.jpg'
import avatar10Img from '../assets/images/customers/avatar-10.jpg'
import avatar11Img from '../assets/images/customers/avatar-11.jpg'
import avatar12Img from '../assets/images/customers/avatar-12.jpg'
import { StaggeredHeading } from './StaggeredHeading'

gsap.registerPlugin(ScrollTrigger)

const PAGE_SIZE = 4
const FLIP_COOLDOWN_MS = 450
const AUTO_ROTATE_MS = 4500

const REAL_AVATARS = [
  jennyWilsonImg,
  avatar2Img,
  avatar3Img,
  avatar4Img,
  avatar5Img,
  avatar6Img,
  avatar7Img,
  avatar8Img,
  avatar9Img,
  avatar10Img,
  avatar11Img,
  avatar12Img,
]

const INITIAL_REVIEWS = [
  {
    id: 'jenny-wilson',
    quote:
      'Finally, a roasted snack that actually tastes homemade. The olive oil pink salt makhana is ridiculously crisp without leaving greasy fingers.',
    author: 'Jenny Wilson',
    stars: '★★★★★',
    avatar: jennyWilsonImg,
    variant: 'default',
  },
  {
    id: 'rohan-mehta',
    quote:
      'Replaced my evening chips completely. Light, airy, and the peri-peri seasoning clings evenly instead of sinking to the bottom of the bag.',
    author: 'Rohan Mehta',
    stars: '★★★★★',
    avatar: avatar2Img,
    variant: 'widePadding',
  },
  {
    id: 'ananya-kapoor',
    quote:
      'Gave a pouch to my toddler and ended up finishing the rest myself during a work call. Zero palm oil and clean ingredients really show.',
    author: 'Ananya Kapoor',
    stars: '★★★★★',
    avatar: avatar3Img,
    variant: 'altQuote',
  },
  {
    id: 'vikram-nair',
    quote:
      'Cream and onion on slow-roasted makhana hits differently. Stays crunchy right down to the very last lotus seed in the pouch.',
    author: 'Vikram Nair',
    stars: '★★★★☆',
    avatar: avatar4Img,
    variant: 'default',
  },
  {
    id: 'priya-iyer',
    quote:
      'Our whole office keeps Bhumiik jars at our desks now. It satisfies that 4 PM savoury craving with none of the post-snack heaviness.',
    author: 'Priya Iyer',
    stars: '★★★★★',
    avatar: avatar5Img,
    variant: 'widePadding',
  },
  {
    id: 'kabir-malhotra',
    quote:
      'Packed four bags for a long flight to Bengaluru and wished I had brought eight. Bold achari tang without an artificial aftertaste.',
    author: 'Kabir Malhotra',
    stars: '★★★★★',
    avatar: avatar6Img,
    variant: 'altQuote',
  },
  {
    id: 'meera-deshmukh',
    quote:
      'Mint makhana is refreshingly different—cool herbs balanced with roasted crunch. Easily my go-to pairing with afternoon masala chai.',
    author: 'Meera Deshmukh',
    stars: '★★★★★',
    avatar: avatar7Img,
    variant: 'default',
  },
  {
    id: 'arjun-chatterjee',
    quote:
      'You can tell the Mithila seeds are jumbo-grade before you even taste them. Every pop is whole, tender inside, and toasted just right.',
    author: 'Arjun Chatterjee',
    stars: '★★★★★',
    avatar: avatar8Img,
    variant: 'widePadding',
  },
  {
    id: 'simran-gill',
    quote:
      'As someone watching gluten and heavy seed oils, finding tangy tomato puffs roasted solely in cold-pressed olive oil felt like a win.',
    author: 'Simran Gill',
    stars: '★★★★☆',
    avatar: avatar9Img,
    variant: 'altQuote',
  },
  {
    id: 'devansh-joshi',
    quote:
      'My parents are picky about traditional makhana and even they approved of the salt and pepper roast. Pure roasted aroma, nothing fake.',
    author: 'Devansh Joshi',
    stars: '★★★★★',
    avatar: avatar10Img,
    variant: 'default',
  },
  {
    id: 'tanya-verma',
    quote:
      'Ordered the flavour variety box for movie night—everyone picked a favourite and the bowls were empty before the interval.',
    author: 'Tanya Verma',
    stars: '★★★★★',
    avatar: avatar11Img,
    variant: 'widePadding',
  },
  {
    id: 'siddharth-rao',
    quote:
      'Consistent quality across every restock. Light enough after dinner yet flavourful enough that you never miss fried namkeen.',
    author: 'Siddharth Rao',
    stars: '★★★★★',
    avatar: avatar12Img,
    variant: 'altQuote',
  },
]

function shuffleReviews(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function getPageItems(reviews, pageIndex) {
  const safeLen = reviews.length
  if (safeLen === 0) return []
  return Array.from({ length: PAGE_SIZE }, (_, slotIdx) => {
    const itemIdx = (pageIndex * PAGE_SIZE + slotIdx) % safeLen
    return reviews[itemIdx]
  })
}

function ReviewCardFace({ item, isBackFace, ariaHidden }) {
  if (!item) return null
  const cardPadding =
    item.variant === 'widePadding' ? 'px-[38px] py-[29px]' : 'p-[24px]'

  return (
    <article
      aria-hidden={ariaHidden}
      className={`absolute inset-0 bg-[#d1ead6] flex flex-col items-start justify-between overflow-hidden ${cardPadding}`}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: isBackFace
          ? 'rotateY(180deg) translateZ(1px)'
          : 'rotateY(0deg) translateZ(1px)',
      }}
    >
      {item.variant === 'altQuote' ? (
        <div className="grid w-full">
          <div className="col-start-1 row-start-1 w-[36.18px] h-[28.24px] ml-[0.36%]">
            <img
              src={quoteAltIcon}
              alt=""
              width={36.1762}
              height={28.2428}
              className="block max-w-none"
              aria-hidden="true"
            />
          </div>
          <p className="col-start-1 row-start-1 mt-[63px] font-sf font-semibold text-[#05350d] text-[24px] leading-none tracking-[-0.96px] text-balance w-full">
            {item.quote}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-[36px] items-start w-full">
          <div className="h-[27px] w-[34px] shrink-0">
            <img
              src={quoteIcon}
              alt=""
              width={34}
              height={27}
              className="block max-w-none"
              aria-hidden="true"
            />
          </div>
          <p className="font-sf font-semibold text-[#05350d] text-[24px] leading-none tracking-[-0.96px] text-balance w-full">
            {item.quote}
          </p>
        </div>
      )}

      {/* Author footer */}
      <div className="flex gap-[12px] items-center">
        <div className="rounded-[44px] shrink-0 size-[63px] overflow-hidden bg-[#a7d4b1]">
          <img
            src={item.avatar}
            alt={item.author}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-[7px] items-start min-w-[135px]">
          <p className="font-sf font-semibold text-[21px] leading-none tracking-[-0.03em] text-black whitespace-nowrap">
            {item.author}
          </p>
          <p className="font-inter font-medium text-[16px] leading-[24px] text-[#05350d]">
            {item.stars}
          </p>
        </div>
      </div>
    </article>
  )
}

export function HappyCustomersSection() {
  const [reviews, setReviews] = useState(() => shuffleReviews(INITIAL_REVIEWS))
  const [slotFlips, setSlotFlips] = useState([0, 0, 0, 0])
  const [slotFrontPages, setSlotFrontPages] = useState([0, 0, 0, 0])
  const [slotBackPages, setSlotBackPages] = useState([1, 1, 1, 1])
  const [activePage, setActivePage] = useState(0)
  const [hoveredSlot, setHoveredSlot] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [quoteInput, setQuoteInput] = useState('')
  const [ratingInput, setRatingInput] = useState(5)

  const sectionRef = useRef(null)
  const controlsRef = useRef(null)
  const gridRef = useRef(null)
  const actionsRef = useRef(null)
  const lastFlipAtRef = useRef(0)
  const hoveredSlotRef = useRef(null)
  const totalPagesRef = useRef(1)

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE))

  useEffect(() => {
    totalPagesRef.current = totalPages
    hoveredSlotRef.current = hoveredSlot
  }, [totalPages, hoveredSlot])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (controlsRef.current) {
        gsap.fromTo(
          '.customers-nav-btn',
          { opacity: 0 },
          {
            opacity: 1,
            stagger: 0.1,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: controlsRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        )
      }

      if (gridRef.current) {
        gsap.fromTo(
          '.customer-card-slot',
          { opacity: 0 },
          {
            opacity: 1,
            stagger: 0.08,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        )
      }

      if (actionsRef.current) {
        gsap.fromTo(
          '.customers-action-btn',
          { opacity: 0 },
          {
            opacity: 1,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: actionsRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  function flipSlots(direction, skipSlot = null) {
    const pages = totalPagesRef.current
    setActivePage((prev) => (prev + direction + pages) % pages)

    setSlotFlips((prevFlips) => {
      const nextFlips = [...prevFlips]
      const nextFront = [...slotFrontPages]
      const nextBack = [...slotBackPages]

      for (let i = 0; i < PAGE_SIZE; i += 1) {
        if (i === skipSlot) continue
        const isFront = Math.abs(prevFlips[i]) % 2 === 0
        const curPage = isFront ? slotFrontPages[i] : slotBackPages[i]
        const targetPage = (curPage + direction + pages) % pages
        if (isFront) {
          nextBack[i] = targetPage
        } else {
          nextFront[i] = targetPage
        }
        nextFlips[i] = prevFlips[i] + direction
      }

      setSlotFrontPages(nextFront)
      setSlotBackPages(nextBack)
      return nextFlips
    })
  }

  useEffect(() => {
    if (modalOpen) return undefined
    const timer = setInterval(() => {
      flipSlots(1, hoveredSlotRef.current)
    }, AUTO_ROTATE_MS)
    return () => clearInterval(timer)
  })

  function handleFlipStep(direction) {
    const now = Date.now()
    if (now - lastFlipAtRef.current < FLIP_COOLDOWN_MS) return
    lastFlipAtRef.current = now
    flipSlots(direction, null)
  }

  function handleSubmitReview(e) {
    e.preventDefault()
    if (!nameInput.trim() || !quoteInput.trim()) return

    const filled = '★'.repeat(ratingInput)
    const empty = '☆'.repeat(5 - ratingInput)
    const randomAvatar =
      REAL_AVATARS[Math.floor(Math.random() * REAL_AVATARS.length)]

    const newReview = {
      id: `custom-${Date.now()}`,
      quote: quoteInput.trim(),
      author: nameInput.trim(),
      stars: `${filled}${empty}`,
      avatar: randomAvatar,
      variant: 'default',
    }

    setReviews((prev) => [newReview, ...prev])
    setActivePage(0)
    setSlotFlips((prevFlips) => {
      const nextFront = [...slotFrontPages]
      const nextBack = [...slotBackPages]
      const nextFlips = prevFlips.map((f, i) => {
        const isFront = Math.abs(f) % 2 === 0
        if (isFront) {
          nextBack[i] = 0
        } else {
          nextFront[i] = 0
        }
        return f + 1
      })
      setSlotFrontPages(nextFront)
      setSlotBackPages(nextBack)
      return nextFlips
    })
    setNameInput('')
    setQuoteInput('')
    setRatingInput(5)
    setModalOpen(false)
  }

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="bg-[#f1f1f1] py-20 lg:py-[115px] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[56px]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="flex flex-col gap-[24px] items-start w-full sm:w-[445px]">
            <StaggeredHeading
              as="h2"
              lines={['Our Happy', 'Customers']}
              className="font-atelier text-[#05350d] text-[44px] sm:text-[54px] lg:text-[62px] leading-[1.03] tracking-[-0.02em] w-full"
            />
            <p className="font-inter font-normal text-[#737874] text-[14px] leading-[20px] max-w-[262px]">
              Real reviews from everyday snackers across India.
            </p>
          </div>

          <div
            ref={controlsRef}
            className="flex gap-[16px] items-center shrink-0"
          >
            <span className="font-inter font-medium text-[13px] tracking-[0.04em] text-[#737874] tabular-nums mr-1">
              {String(activePage + 1).padStart(2, '0')} /{' '}
              {String(totalPages).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => handleFlipStep(-1)}
              aria-label="Previous 4 customer reviews"
              className="customers-nav-btn border-2 border-[#7c8b80] hover:border-[#05350d] hover:bg-[#d1ead6]/40 transition-colors rounded-[33px] size-[61px] flex items-center justify-center cursor-pointer shrink-0"
            >
              <span className="relative size-[18px]">
                <img
                  src={chevronLeftIcon}
                  alt=""
                  width={24}
                  height={24}
                  className="absolute inset-[0_5.56%_0_-5.56%] size-full max-w-none"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleFlipStep(1)}
              aria-label="Next 4 customer reviews"
              className="customers-nav-btn border-2 border-[#7c8b80] hover:border-[#05350d] hover:bg-[#d1ead6]/40 transition-colors rounded-[33px] size-[61px] flex items-center justify-center cursor-pointer shrink-0"
            >
              <span className="relative size-[18px]">
                <img
                  src={chevronRightIcon}
                  alt=""
                  width={24}
                  height={24}
                  className="absolute inset-[0_-5.56%_0_5.56%] size-full max-w-none"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>

        {/* 4-Card Flippable Grid */}
        <div
          ref={gridRef}
          className="mt-12 lg:mt-[71px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]"
        >
          {Array.from({ length: PAGE_SIZE }, (_, slotIdx) => {
            const flipVal = slotFlips[slotIdx]
            const isFront = Math.abs(flipVal) % 2 === 0
            const frontItem = getPageItems(reviews, slotFrontPages[slotIdx])[slotIdx]
            const backItem = getPageItems(reviews, slotBackPages[slotIdx])[slotIdx]

            return (
              <div
                key={slotIdx}
                onMouseEnter={() => setHoveredSlot(slotIdx)}
                onMouseLeave={() =>
                  setHoveredSlot((prev) => (prev === slotIdx ? null : prev))
                }
                className="customer-card-slot h-[433px] w-full"
                style={{ perspective: '1400px' }}
              >
                <div
                  className="relative size-full transition-transform ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${flipVal * 180}deg)`,
                    transitionDuration: '700ms',
                    transitionDelay: `${slotIdx * 65}ms`,
                    willChange: 'transform',
                  }}
                >
                  <ReviewCardFace
                    item={frontItem}
                    isBackFace={false}
                    ariaHidden={!isFront}
                  />
                  <ReviewCardFace
                    item={backItem}
                    isBackFace={true}
                    ariaHidden={isFront}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom action buttons */}
        <div
          ref={actionsRef}
          className="mt-10 lg:mt-[71px] flex flex-wrap items-center gap-[16px]"
        >
          <button
            type="button"
            onClick={() => handleFlipStep(1)}
            className="customers-action-btn group border border-black rounded-[33px] h-[48px] px-[16px] py-[12px] inline-flex items-center justify-center gap-[4px] font-inter font-medium text-[14px] leading-[20px] text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            <span>Show next 4 reviews</span>
            <img
              src={arrowRightIcon}
              alt=""
              width={18}
              height={18}
              className="shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:invert"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="customers-action-btn h-[48px] px-[16px] py-[12px] inline-flex items-center justify-center rounded-[33px] font-inter font-medium text-[14px] leading-[20px] text-black underline decoration-solid underline-offset-4 hover:text-[#05350d] transition-colors cursor-pointer"
          >
            Share your experience
          </button>
        </div>
      </div>

      {/* Share your experience modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-6"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-review-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#fbfcf7] border border-[#05350d]/15 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="share-review-title"
                className="font-inter font-semibold text-[20px] text-[#05350d]"
              >
                Share your experience
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="p-1.5 rounded-full text-[#05350d]/70 hover:text-[#05350d] hover:bg-[#d1ead6]/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="reviewer-name"
                  className="block font-inter font-medium text-[13px] text-[#05350d] mb-1"
                >
                  Your name
                </label>
                <input
                  id="reviewer-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full rounded-xl border border-[#05350d]/20 bg-white px-3.5 py-2.5 font-sf text-[15px] text-black focus:outline-none focus:border-[#05350d]"
                />
              </div>

              <div>
                <span className="block font-inter font-medium text-[13px] text-[#05350d] mb-1">
                  Rating
                </span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className={`text-[22px] leading-none cursor-pointer ${
                        star <= ratingInput
                          ? 'text-[#05350d]'
                          : 'text-[#05350d]/25'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reviewer-quote"
                  className="block font-inter font-medium text-[13px] text-[#05350d] mb-1"
                >
                  Your review
                </label>
                <textarea
                  id="reviewer-quote"
                  required
                  rows={3}
                  value={quoteInput}
                  onChange={(e) => setQuoteInput(e.target.value)}
                  placeholder="Tell us what you loved about Bhumiik Makhana..."
                  className="w-full rounded-xl border border-[#05350d]/20 bg-white px-3.5 py-2.5 font-sf text-[15px] text-black focus:outline-none focus:border-[#05350d]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-[44px] rounded-xl bg-[#05350d] hover:bg-[#084a13] text-white font-inter font-medium text-[14px] transition-colors cursor-pointer"
              >
                Post review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default HappyCustomersSection
