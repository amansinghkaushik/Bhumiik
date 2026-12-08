import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export function PageTransition({
  transition,
  onMidpoint,
  onExitStart,
  onComplete,
}) {
  const curtainRef = useRef(null)
  const onMidpointRef = useRef(onMidpoint)
  const onExitStartRef = useRef(onExitStart)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onMidpointRef.current = onMidpoint
    onExitStartRef.current = onExitStart
    onCompleteRef.current = onComplete
  }, [onMidpoint, onExitStart, onComplete])

  const transitionId = transition?.id

  useLayoutEffect(() => {
    if (!transitionId) return undefined

    const overlay = curtainRef.current
    if (!overlay) return undefined

    let cancelled = false
    let raf1 = 0
    let raf2 = 0
    let enterTween = null
    let exitTween = null

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    enterTween = gsap.fromTo(
      overlay,
      { yPercent: -100 },
      {
        yPercent: 0,
        duration: 0.34,
        ease: 'power3.inOut',
        onComplete: () => {
          if (cancelled) return
          if (onMidpointRef.current) onMidpointRef.current()

          raf1 = window.requestAnimationFrame(() => {
            if (cancelled) return
            raf2 = window.requestAnimationFrame(() => {
              if (cancelled) return
              if (onExitStartRef.current) onExitStartRef.current()

              exitTween = gsap.fromTo(
                overlay,
                { yPercent: 0 },
                {
                  yPercent: -100,
                  duration: 0.42,
                  ease: 'power3.inOut',
                  onComplete: () => {
                    document.body.style.overflow = prevOverflow
                    if (!cancelled && onCompleteRef.current) {
                      onCompleteRef.current(transitionId)
                    }
                  },
                },
              )
            })
          })
        },
      },
    )

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      enterTween?.kill()
      exitTween?.kill()
      document.body.style.overflow = prevOverflow
    }
  }, [transitionId])

  if (!transition) return null

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#d1ead6] border-b-[3px] border-[#05350d]/15 shadow-[0_18px_40px_rgba(5,53,13,0.14)] will-change-transform pointer-events-auto"
    />
  )
}

export default PageTransition
