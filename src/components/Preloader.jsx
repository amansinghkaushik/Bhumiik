import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { BhumiikLogo } from './BhumiikLogo'

export function Preloader({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null)
  const logoRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow
          if (onComplete) onComplete()
        },
      })

      tl.fromTo(
        logoRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.inOut' },
          0.15,
        )
        .call(
          () => {
            if (onRevealStart) onRevealStart()
          },
          [],
          0.95,
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          0.95,
        )
    }, overlayRef)

    return () => {
      document.body.style.overflow = prevOverflow
      ctx.revert()
    }
  }, [onRevealStart, onComplete])

  return (
    <div
      ref={overlayRef}
      aria-label="Loading Bhumiik"
      className="fixed inset-0 z-50 bg-[#5a0b0b] flex flex-col items-center justify-center px-6 select-none"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(176,42,36,0.42),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      <div ref={logoRef} className="relative flex flex-col items-center gap-6">
        <BhumiikLogo className="scale-125 sm:scale-150" />
        <div className="w-40 h-[2px] rounded-full bg-white/20 overflow-hidden">
          <div
            ref={barRef}
            className="w-full h-full bg-white origin-left"
          />
        </div>
      </div>
    </div>
  )
}

export default Preloader
