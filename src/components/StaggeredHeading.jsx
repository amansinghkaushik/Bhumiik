import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export function StaggeredHeading({
  as = 'h2',
  lines,
  className = '',
  staggerSec = 0.14,
  durationSec = 0.95,
  delaySec = 0,
  active,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Controlled mode (used by HeroSection to sync after Preloader)
    if (typeof active === 'boolean') {
      if (!active) return
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.stagger-line-inner',
          { yPercent: 120 },
          {
            yPercent: 0,
            duration: durationSec,
            stagger: staggerSec,
            delay: delaySec,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        )
      }, ref)
      return () => ctx.revert()
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stagger-line-inner',
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: durationSec,
          stagger: staggerSec,
          delay: delaySec,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [durationSec, staggerSec, delaySec, active])

  const Tag = as

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line) => (
        <span
          key={line}
          className="block overflow-hidden py-[0.04em] -my-[0.04em]"
        >
          <span
            style={
              active === false
                ? { transform: 'translate3d(0, 120%, 0)' }
                : undefined
            }
            className="stagger-line-inner block"
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export default StaggeredHeading
