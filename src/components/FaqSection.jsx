import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Plus, X } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { StaggeredHeading } from './StaggeredHeading'

const FAQS = [
  {
    id: 'roasted-not-fried',
    question: 'Are Bhumiik makhanas roasted or fried?',
    answer:
      'Every batch is slow dry-roasted in small iron vessels and lightly tumbled in pure olive oil—never deep-fried and made with zero palm oil.',
  },
  {
    id: 'gluten-free',
    question: 'Are your makhanas naturally gluten-free?',
    answer:
      'Yes. Lotus seeds (fox nuts) are naturally gluten-free, making all Bhumiik flavours an easy, light everyday snack.',
  },
  {
    id: 'oil-and-spices',
    question: 'What oils and seasonings do you use?',
    answer:
      'We use pure olive oil and freshly ground regional spice blends—from Himalayan pink salt to sun-cured achari spices—with no artificial preservatives.',
  },
  {
    id: 'shelf-life',
    question: 'How long does an 80 g pouch stay crunchy?',
    answer:
      'Sealed in nitrogen-flushed high-barrier pouches, Bhumiik makhana stays crisp for up to 6 months unopened. Once opened, reseal tightly or store in an airtight container.',
  },
  {
    id: 'bulk-orders',
    question: 'Do you offer bulk or corporate gifting orders?',
    answer:
      'Yes! We prepare custom assortments and carton packs for office pantries, events, and festive hampers with tiered pricing on bulk quantities.',
  },
  {
    id: 'shipping-returns',
    question: 'What is your delivery and return policy?',
    answer:
      'We offer free pan-India delivery, easy 7-day returns on unopened packs, and an automatic extra 15% off on all prepaid orders.',
  },
]

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id)
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-copy', {
        x: -28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: leftRef.current,
          start: 'top 85%',
          once: true,
        },
      })

      gsap.fromTo(
        '.faq-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 92%',
            once: true,
          },
        },
      )
    }, sectionRef)

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => {
      window.clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="w-full bg-[#d1ead6] py-16 md:py-24 lg:py-[120px]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px]">
        <div className="grid grid-cols-1 lg:grid-cols-[460fr_780fr] gap-12 lg:gap-[88px] items-start">
          {/* Left editorial column */}
          <div ref={leftRef} className="lg:sticky lg:top-24">
            <StaggeredHeading
              as="h2"
              lines={['Frequently', 'Asked', 'Questions']}
              className="font-atelier font-normal text-[#05350d] text-[clamp(3rem,6.4vw,5.75rem)] leading-[0.84]"
            />

            <p className="faq-copy mt-6 font-sf font-normal text-[18px] md:text-[20px] leading-[1.35] text-[rgba(60,60,67,0.72)] max-w-[360px]">
              Everything you need to know about how we roast, source, and pack
              every pouch.
            </p>

            <a
              href="#contact"
              className="faq-copy group mt-6 inline-flex items-center gap-2 font-inter font-medium text-[15px] text-[#05350d] underline underline-offset-4 hover:text-[#084a13] transition-colors"
            >
              <span>Still have a question? Contact us</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Right pill accordion list */}
          <div ref={listRef} className="flex flex-col gap-3.5">
            {FAQS.map((item) => {
              const isOpen = openId === item.id
              return (
                <div
                  key={item.id}
                  className={`faq-item overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'rounded-[28px] bg-[#eff8f1] border border-[#05350d]/15 shadow-[0_10px_28px_rgba(5,53,13,0.07)]'
                      : 'rounded-[36px] bg-[#bfe0c6] border border-[#05350d]/8 hover:bg-[#b5dbc0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full pl-6 pr-3.5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-inter font-semibold text-[17px] md:text-[18.5px] leading-[1.3] text-[#05350d]">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 size-10 rounded-full flex items-center justify-center text-[#05350d] transition-colors ${
                        isOpen ? 'bg-[#d1ead6]' : 'bg-[#fbfcf7]'
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 pt-1 font-sf font-normal text-[15.5px] leading-[1.55] text-[#3e5644]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
