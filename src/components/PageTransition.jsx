import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export function PageTransition({ transition, onMidpoint, onComplete }) {
  const curtainRef = useRef(null)
  const onMidpointRef = useRef(onMidpoint)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onMidpointRef.current = onMidpoint
    onCompleteRef.current = onComplete
  }, [onMidpoint, onComplete])

  const transitionId = transition?.id

  useLayoutEffect(() => {
    if (!transitionId) return undefined

    const overlay = curtainRef.current
    if (!overlay) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow
          if (onCompleteRef.current) onCompleteRef.current(transitionId)
        },
      })

      tl.fromTo(
        overlay,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.32, ease: 'power3.inOut' },
      )
        .call(
          () => {
            if (onMidpointRef.current) onMidpointRef.current()
          },
          [],
          0.32,
        )
        .to(
          overlay,
          { yPercent: -100, duration: 0.38, ease: 'power3.inOut' },
          0.34,
        )
    }, curtainRef)

    return () => {
      document.body.style.overflow = prevOverflow
      ctx.revert()
    }
  }, [transitionId])

  if (!transition) return null

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#d1ead6] border-b border-[#05350d]/10 will-change-transform pointer-events-auto"
    />
  )
}

export default PageTransition
