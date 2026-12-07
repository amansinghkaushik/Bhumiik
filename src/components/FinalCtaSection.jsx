import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import achariBag from '../assets/images/flavors/achari-bag.png'
import creamOnionBag from '../assets/images/flavors/cream-onion-bag.png'
import mintMakhanaBag from '../assets/images/flavors/mint-makhana.png'
import { PrimaryButton } from './PrimaryButton'
import { StaggeredHeading } from './StaggeredHeading'

export function FinalCtaSection({ onShopNow }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.final-cta-copy', {
        x: -28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.final-cta-bag', {
        y: 44,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="bulk-order"
      className="relative w-full bg-[#5a0b0b] overflow-hidden"
    >
      {/* Subtle radial crimson spotlight matching Hero tone */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(176,42,36,0.48),transparent_62%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] py-20 md:py-24 lg:py-[112px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          {/* Left editorial CTA */}
          <div>
            <p className="final-cta-copy font-inter font-medium text-[12px] tracking-[0.12em] uppercase text-white/75 mb-5">
              100% Roasted · Olive Oil · Zero Palm Oil
            </p>

            <StaggeredHeading
              as="h2"
              lines={['Snack Clean,', 'Crunch Bold.']}
              className="font-atelier font-normal text-white text-[clamp(3.25rem,8vw,7rem)] leading-[0.84]"
            />

            <p className="final-cta-copy mt-6 font-sf font-normal text-[17px] md:text-[20px] leading-[1.45] text-white/85 max-w-[460px]">
              Stock your pantry with roasted lotus seeds crafted with
              small-scale farmers. Free delivery and an extra 15% off on prepaid
              orders.
            </p>

            <div className="final-cta-copy mt-8 flex flex-wrap items-center gap-7">
              <PrimaryButton onClick={onShopNow}>
                Shop All Flavours
              </PrimaryButton>
              <a
                href="#contact"
                className="font-sf text-[14.5px] font-normal text-white/95 underline underline-offset-4 decoration-white/80 hover:text-white hover:decoration-white transition-colors"
              >
                Bulk &amp; gifting enquiries
              </a>
            </div>
          </div>

          {/* Right fanned pouch trio */}
          <div
            className="hidden md:flex items-center justify-center relative h-[340px] lg:h-[400px]"
            aria-hidden="true"
          >
            <img
              src={creamOnionBag}
              alt=""
              className="final-cta-bag w-[195px] lg:w-[225px] -rotate-[14deg] -translate-x-24 translate-y-4 drop-shadow-[0_24px_34px_rgba(0,0,0,0.4)] select-none pointer-events-none"
              draggable={false}
            />
            <img
              src={achariBag}
              alt=""
              className="final-cta-bag w-[210px] lg:w-[245px] z-10 -translate-y-2 drop-shadow-[0_28px_40px_rgba(0,0,0,0.45)] select-none pointer-events-none"
              draggable={false}
            />
            <img
              src={mintMakhanaBag}
              alt=""
              className="final-cta-bag w-[195px] lg:w-[225px] rotate-[14deg] translate-x-24 translate-y-4 drop-shadow-[0_24px_34px_rgba(0,0,0,0.4)] select-none pointer-events-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCtaSection
