import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { StaggeredHeading } from './StaggeredHeading'
import oliveOilImg from '../assets/images/why/made-with-olive-oil.png'
import roastedImg from '../assets/images/why/roasted-never-fried.png'
import farmersImg from '../assets/images/why/small-scale-farmers.png'

const PROOFS = {
  roasted: {
    title: 'Roasted, never fried',
    summary:
      'Every batch is slow dry-roasted in small iron vessels at controlled heat rather than deep-fried, keeping each popped seed light, airy, and crisp with zero trans fat.',
  },
  oliveOil: {
    title: 'Made with olive oil',
    summary:
      'Seasonings are tumbled using pure olive oil instead of palm or refined seed oils, preserving delicate spices while keeping saturated fat minimal.',
  },
  farmers: {
    title: 'From small-scale farmers',
    summary:
      'Our lotus seeds are harvested by partner small-holder farming families in Mithila, Bihar, with direct farm-gate procurement and fair harvest pricing.',
  },
}

function RevealProofCard({
  imageWrapperClass,
  image,
  alt,
  imageClass,
  direction = 'top',
  className = '',
  children,
}) {
  const cardRef = useRef(null)
  const curtainRef = useRef(null)
  const captionRef = useRef(null)

  useEffect(() => {
    const isLeft = direction === 'left'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 84%',
          once: true,
        },
      })

      tl.fromTo(
        curtainRef.current,
        isLeft ? { scaleX: 1 } : { scaleY: 1 },
        {
          ...(isLeft ? { scaleX: 0 } : { scaleY: 0 }),
          duration: 1.65,
          ease: 'power2.inOut',
        },
      ).fromTo(
        captionRef.current,
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        1.1,
      )
    }, cardRef)

    return () => ctx.revert()
  }, [direction])

  return (
    <article ref={cardRef} className={`flex flex-col gap-[24px] ${className}`}>
      <div className={`w-full relative overflow-hidden ${imageWrapperClass}`}>
        <img src={image} alt={alt} className={imageClass} />
        <div
          ref={curtainRef}
          aria-hidden="true"
          className={`absolute inset-0 bg-[#d1ead6] pointer-events-none will-change-transform ${
            direction === 'left' ? 'origin-right' : 'origin-bottom'
          }`}
        />
      </div>

      <div ref={captionRef} className="flex flex-col gap-[24px]">
        {children}
      </div>
    </article>
  )
}

export function WhyBhumiikSection() {
  const [activeProof, setActiveProof] = useState(null)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why-subtitle', {
        x: -28,
        opacity: 0,
        duration: 0.85,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!activeProof) return
    function onKeyDown(e) {
      if (e.key === 'Escape') setActiveProof(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activeProof])

  return (
    <section
      ref={sectionRef}
      id="why-bhumiik"
      className="w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-16 md:pt-24 lg:pt-[110px] pb-16 md:pb-24 lg:pb-[120px]"
    >
      <div id="how-its-made" className="sr-only" aria-hidden="true" />
      <div id="about" className="sr-only" aria-hidden="true" />

      {/* Header row */}
      <div
        ref={headerRef}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <StaggeredHeading
          as="h2"
          lines={['Why', 'BHUMIIK?']}
          className="font-atelier font-normal text-[#05350d] text-[clamp(3rem,8.88vw,8rem)] leading-[0.82] max-w-[880px]"
        />
        <p className="why-subtitle font-sf font-normal text-[18px] md:text-[22px] lg:text-[24px] leading-[1.2] text-[rgba(60,60,67,0.6)] max-w-[314px] md:translate-y-4">
          Three things we do differently, and what backs each one up.
        </p>
      </div>

      {/* 2-column asymmetric proof grid */}
      <div className="mt-12 md:mt-20 lg:mt-[116px] grid grid-cols-1 md:grid-cols-[591fr_705fr] gap-10 md:gap-[32px] items-start">
        {/* Left card: Roasted, never fried */}
        <RevealProofCard
          imageWrapperClass="aspect-[422/309]"
          image={roastedImg}
          alt="Slow roasting makhana seeds in a traditional dark clay pot"
          imageClass="absolute h-full left-[-17.06%] max-w-none top-0 w-[135.31%] object-cover"
        >
          <p className="font-sf font-normal text-[18px] lg:text-[18px] leading-[1.15] text-black max-w-[428px]">
            <span className="font-medium">Roasted, never fried</span>
            <span> — </span>
            <span className="text-[rgba(60,60,67,0.6)]">
              Our makhana is roasted, not fried, so it stays light and crunchy.
            </span>
          </p>
          <div>
            <button
              type="button"
              onClick={() => setActiveProof(PROOFS.roasted)}
              className="font-sf font-medium text-[18px] lg:text-[18px] leading-none text-black underline decoration-solid underline-offset-4 cursor-pointer hover:text-[#05350d] transition-colors"
            >
              See the proof
            </button>
          </div>
        </RevealProofCard>

        {/* Right card: Made with olive oil */}
        <RevealProofCard
          imageWrapperClass="aspect-[527/750]"
          image={oliveOilImg}
          alt="Fresh roasted lotus seeds displayed on carved dark wood"
          imageClass="w-full h-full object-cover"
        >
          <p className="font-sf font-normal text-[18px] lg:text-[18px] leading-[1.15] text-black max-w-[428px]">
            <span className="font-medium">Made with olive oil</span>
            <span> — </span>
            <span className="text-[rgba(60,60,67,0.6)]">
              Bhumiik makhana is made with olive oil.
            </span>
          </p>
          <div>
            <button
              type="button"
              onClick={() => setActiveProof(PROOFS.oliveOil)}
              className="font-sf font-medium text-[18px] lg:text-[18px] leading-none text-black underline decoration-solid underline-offset-4 cursor-pointer hover:text-[#05350d] transition-colors"
            >
              See the proof
            </button>
          </div>
        </RevealProofCard>
      </div>

      {/* Full-width card: From small-scale farmers */}
      <RevealProofCard
        direction="left"
        className="mt-12 md:mt-20 lg:mt-[96px]"
        imageWrapperClass="aspect-[1700/920]"
        image={farmersImg}
        alt="Small-scale farmer harvesting lotus seeds in a pond"
        imageClass="w-full h-full object-cover"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <p className="font-sf font-normal text-[18px] lg:text-[18px] leading-[1.15] text-black max-w-[657px]">
            <span className="font-medium">From small-scale farmers</span>
            <span> — </span>
            <span className="text-[rgba(60,60,67,0.6)]">
              We source makhana from small-scale farmers and aim to strengthen
              their livelihoods.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setActiveProof(PROOFS.farmers)}
            className="font-sf font-medium text-[18px] lg:text-[18px] leading-none text-black underline decoration-solid underline-offset-4 whitespace-nowrap self-start cursor-pointer hover:text-[#05350d] transition-colors"
          >
            See the proof
          </button>
        </div>
      </RevealProofCard>

      {/* Proof modal */}
      {activeProof && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-6"
          onClick={() => setActiveProof(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#fbfcf7] border border-[#05350d]/15 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="proof-modal-title"
                className="font-inter font-semibold text-[20px] text-[#05350d]"
              >
                {activeProof.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveProof(null)}
                aria-label="Close proof modal"
                className="p-1.5 rounded-full text-[#05350d]/70 hover:text-[#05350d] hover:bg-[#d1ead6]/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 font-sf text-[16px] leading-relaxed text-[#536558]">
              {activeProof.summary}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export default WhyBhumiikSection
