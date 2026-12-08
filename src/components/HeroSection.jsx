import { useEffect, useRef } from 'react'
import heroBg from '../assets/images/hero-bg.png'
import { gsap } from '../lib/gsap'
import { Navbar } from './Navbar'
import { PrimaryButton } from './PrimaryButton'
import { StaggeredHeading } from './StaggeredHeading'

function CalloutOverlay() {
  return (
    <div
      className="hidden md:block absolute inset-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Chalk-textured hand-drawn curly arrows synced to the 16:9 product photo */}
      <svg
        viewBox="0 0 1820 1024"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <filter
            id="chalk-brush"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.24"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g
          filter="url(#chalk-brush)"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* 1. Naturally Gluten Free curly arrow (pointing left toward label) */}
          <g>
            <path
              className="hero-arrow-path"
              d="M710 286 C662 294, 622 258, 628 220 C633 196, 667 199, 668 223 C669 248, 626 263, 577 248"
              strokeWidth="7.5"
            />
            <path
              className="hero-arrow-head"
              d="M595 235 L573 247 L591 261"
              strokeWidth="7.5"
            />
          </g>

          {/* 2. No Palm Oil curly arrow (pointing up-left toward label) */}
          <g>
            <path
              className="hero-arrow-path"
              d="M554 598 C535 552, 488 549, 478 577 C471 598, 496 604, 502 575 C507 550, 494 526, 480 515"
              strokeWidth="7"
            />
            <path
              className="hero-arrow-head"
              d="M472 533 L478 513 L495 524"
              strokeWidth="7"
            />
          </g>

          {/* 3. Never Fried curly arrow (pointing right toward label) */}
          <g>
            <path
              className="hero-arrow-path"
              d="M1407 485 C1437 492, 1461 468, 1451 444 C1442 431, 1424 436, 1428 452 C1433 471, 1466 472, 1494 459"
              strokeWidth="7.5"
            />
            <path
              className="hero-arrow-head"
              d="M1479 446 L1497 458 L1482 473"
              strokeWidth="7.5"
            />
          </g>
        </g>
      </svg>

      {/* Hand-lettered labels locked to the exact same 16:9 stage */}
      <span
        style={{
          left: '30.8%',
          top: '21.8%',
          fontSize: 'max(1.22cqw, 2.15cqh)',
        }}
        className="hero-callout-item absolute -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] font-hand text-white/95 text-center leading-[1.18] tracking-[0.01em] whitespace-nowrap"
      >
        Naturally
        <br />
        Gluten Free
      </span>

      <span
        style={{
          left: '21.5%',
          top: '46.7%',
          fontSize: 'max(1.18cqw, 2.08cqh)',
        }}
        className="hero-callout-item absolute font-hand text-white/95 leading-none tracking-[0.01em] whitespace-nowrap"
      >
        No Palm Oil
      </span>

      <span
        style={{
          left: '83.4%',
          top: '43.6%',
          fontSize: 'max(1.18cqw, 2.08cqh)',
        }}
        className="hero-callout-item absolute font-hand text-white/95 leading-none tracking-[0.01em] whitespace-nowrap"
      >
        Never Fried
      </span>
    </div>
  )
}

export function HeroSection({
  ready = true,
  revealBg = true,
  cartCount = 0,
  onCartClick,
  onSearchSubmit,
  onNavigate,
  onShopNow,
  howItsMadeHref = '#how-its-made',
}) {
  const heroRef = useRef(null)

  // Prepare initial hidden state before preloader reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      const arrowPaths = heroRef.current?.querySelectorAll('.hero-arrow-path')
      arrowPaths?.forEach((pathEl) => {
        const len = pathEl.getTotalLength()
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len })
      })

      const arrowHeads = heroRef.current?.querySelectorAll('.hero-arrow-head')
      arrowHeads?.forEach((headEl) => {
        const len = headEl.getTotalLength()
        gsap.set(headEl, { strokeDasharray: len, strokeDashoffset: len })
      })

      if (!revealBg) {
        gsap.set('.hero-bg-reveal', { opacity: 0, scale: 1.06 })
      }
      if (!ready) {
        gsap.set('.hero-navbar-reveal', { opacity: 0, y: -18 })
        gsap.set('.hero-callout-item', { opacity: 0 })
        gsap.set('.hero-cta-reveal', { opacity: 0, x: -24 })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [ready, revealBg])

  // Reveal hero background right as Preloader slides up
  useEffect(() => {
    if (!revealBg) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-bg-reveal',
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
      )
    }, heroRef)
    return () => ctx.revert()
  }, [revealBg])

  // Choreographed foreground entrance after preloader disappears:
  // 1) Navbar -> 2) Arrows & arrow text -> 3) Bottom heading & top CTA
  useEffect(() => {
    if (!ready) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // 1. Navbar reveal
      tl.fromTo(
        '.hero-navbar-reveal',
        { opacity: 0, y: -18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.05,
      )

      // 2. Arrows draw from 0 to full length + arrow text
      const arrowPaths = heroRef.current?.querySelectorAll('.hero-arrow-path')
      arrowPaths?.forEach((pathEl, index) => {
        const len = pathEl.getTotalLength()
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(
          pathEl,
          { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' },
          0.4 + index * 0.14,
        )
      })

      const arrowHeads = heroRef.current?.querySelectorAll('.hero-arrow-head')
      arrowHeads?.forEach((headEl, index) => {
        const len = headEl.getTotalLength()
        gsap.set(headEl, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(
          headEl,
          { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' },
          1.1 + index * 0.14,
        )
      })

      tl.fromTo(
        '.hero-callout-item',
        { opacity: 0 },
        { opacity: 1, duration: 0.55, stagger: 0.14, ease: 'power2.out' },
        1.05,
      )

      // 3. Top CTA paragraph & button
      tl.fromTo(
        '.hero-cta-reveal',
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        1.3,
      )

      // Parallax depth when scrolling past the hero section
      gsap.to('.hero-parallax-bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-parallax-fg', {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [ready])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full min-h-[100svh] md:h-screen md:min-h-[700px] md:max-h-[1080px] overflow-hidden bg-[#5a0b0b] flex flex-col justify-between"
    >
      {/* Parallax background + synchronized 16:9 media stage */}
      <div className="hero-parallax-bg absolute inset-0 will-change-transform">
        <div className="hero-bg-reveal hero-media-stage absolute inset-0 overflow-hidden">
          <div className="hero-media-cover absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              src={heroBg}
              alt="Bhumiik roasted makhana range: Cream & Onion, Mint, and Achari pouches"
              className="w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />
            <CalloutOverlay />
          </div>
        </div>
      </div>

      {/* Subtle legibility scrim on mobile only */}
      <div
        className="md:hidden absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/35 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Navigation */}
      <div className="hero-navbar-reveal relative z-30">
        <Navbar
          cartCount={cartCount}
          onCartClick={onCartClick}
          onSearchSubmit={onSearchSubmit}
          onNavigate={onNavigate}
        />
      </div>

      {/* Desktop Top-Right Description & CTA Block */}
      <div className="hero-parallax-fg hidden md:block absolute top-[15.5%] right-6 md:right-10 lg:right-[3.8%] z-20 w-[340px] lg:w-[355px]">
        <p className="hero-cta-reveal font-sf text-[15px] lg:text-[15.5px] font-normal leading-[1.45] text-white/85">
          Roasted and flavoured makhana from small-scale farmers, made for
          everyday snacking.
        </p>

        <div className="hero-cta-reveal mt-5 flex items-center gap-7 lg:gap-9">
          <PrimaryButton onClick={onShopNow}>Shop Now</PrimaryButton>
          <a
            href={howItsMadeHref}
            className="font-sf text-[13.5px] lg:text-[14px] font-normal text-white/95 underline underline-offset-4 decoration-white/80 hover:text-white hover:decoration-white transition-colors whitespace-nowrap"
          >
            See how it&apos;s made
          </a>
        </div>
      </div>

      {/* Desktop Bottom-Left Display Headline */}
      <div className="hero-parallax-fg hidden md:block absolute bottom-8 lg:bottom-[5.2%] left-6 md:left-10 z-20 pointer-events-none select-none">
        <StaggeredHeading
          as="h1"
          active={ready}
          delaySec={1.2}
          lines={['Taste of', 'Tradition & Purity']}
          className="font-atelier font-normal text-white tracking-[-0.01em] leading-[0.88] text-[clamp(3rem,6.3vw,5.75rem)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
        />
      </div>

      {/* Mobile Stacked Content */}
      <div className="md:hidden relative z-20 mt-auto px-6 pb-8 pt-24 flex flex-col gap-4">
        <StaggeredHeading
          as="h1"
          active={ready}
          delaySec={1.2}
          lines={['Taste of', 'Tradition & Purity']}
          className="font-atelier font-normal text-white tracking-[-0.01em] leading-[0.88] text-[clamp(2.5rem,11vw,3.5rem)]"
        />

        <p className="hero-cta-reveal font-sf text-[14.5px] leading-[1.45] text-white/90 max-w-sm">
          Roasted and flavoured makhana from small-scale farmers, made for
          everyday snacking.
        </p>

        <div className="hero-cta-reveal flex flex-wrap items-center gap-6 pt-1">
          <PrimaryButton onClick={onShopNow}>Shop Now</PrimaryButton>
          <a
            href={howItsMadeHref}
            className="font-sf text-[13.5px] font-normal text-white underline underline-offset-4 decoration-white/80 hover:decoration-white"
          >
            See how it&apos;s made
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
