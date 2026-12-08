import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import gallery1 from '../assets/images/gallery/gallery-1.jpg'
import gallery3 from '../assets/images/gallery/gallery-3.jpg'
import gallery5 from '../assets/images/gallery/gallery-5.jpg'
import gallery6 from '../assets/images/gallery/gallery-6.jpg'
import gallery7 from '../assets/images/gallery/gallery-7.jpg'
import gallery8 from '../assets/images/gallery/gallery-8.jpg'
import oliveOilImg from '../assets/images/why/made-with-olive-oil.png'
import roastedImg from '../assets/images/why/roasted-never-fried.png'
import { BhumiikLogo } from './BhumiikLogo'

const GALLERY_TILES = [
  { src: gallery1, alt: 'Spiced peri-peri roasted makhana in ceramic bowl' },
  { src: roastedImg, alt: 'Clay pot dry-roasting makhana' },
  { src: gallery3, alt: 'Mint makhana with fresh mint leaves' },
  { src: oliveOilImg, alt: 'Roasted makhana tumbled in olive oil' },
  { src: gallery5, alt: 'Cream and onion makhana snack bowl' },
  { src: gallery6, alt: 'Himalayan pink salt makhana dish' },
  { src: gallery7, alt: 'Friends sharing bowls of spiced makhana' },
  { src: gallery8, alt: 'Tangy tomato makhana with herbs' },
]

const FOOTER_COLUMNS = [
  {
    title: 'SHOP',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Pink Salt', href: '/products/himalayan-pink-salt' },
      { label: 'Peri Peri', href: '/products/peri-peri' },
      { label: 'Cream & Onion', href: '/products/cream-onion' },
      { label: 'Achari & Mint', href: '/products/achari' },
    ],
  },
  {
    title: 'DISCOVER',
    links: [
      { label: 'Why Bhumiik?', href: '/#why-bhumiik' },
      { label: 'Find Your Flavour', href: '/#flavors' },
      { label: 'Customer Reviews', href: '/#testimonials' },
      { label: 'FAQs', href: '/#faq' },
    ],
  },
  {
    title: 'SUPPORT',
    links: [
      { label: 'Contact Us', href: 'mailto:hello@bhumiik.com' },
      { label: 'Bulk Orders', href: '/#bulk-order' },
      { label: 'Shipping & Returns', href: '/#faq' },
      { label: 'Our Farmers', href: '/#why-bhumiik' },
    ],
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms & Conditions', href: '/' },
      { label: 'Shipping Policy', href: '/#faq' },
      { label: 'Refund Policy', href: '/#faq' },
    ],
  },
]

const SOCIAL_ITEMS = [
  { label: 'Instagram', href: 'https://instagram.com', text: 'IG' },
  { label: 'Facebook', href: 'https://facebook.com', text: 'FB' },
  { label: 'YouTube', href: 'https://youtube.com', text: 'YT' },
  { label: 'X', href: 'https://x.com', text: 'X' },
]

export function Footer({ onNavigate }) {
  const footerRef = useRef(null)

  function handleFooterLink(e, href) {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-gallery-img',
        {
          clipPath: 'inset(100% 0% 0% 0%)',
          y: 24,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: '.footer-gallery-strip',
            start: 'top 90%',
            once: true,
          },
        }
      )

      gsap.from('.footer-col', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.footer-grid',
          start: 'top 90%',
          once: true,
        },
      })

      gsap.from('.footer-wordmark', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.footer-wordmark',
          start: 'top 92%',
          once: true,
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} id="contact" className="w-full">
      {/* Top crimson 8-tile lifestyle photo row matching Final CTA bg */}
      <div className="footer-gallery-strip w-full bg-[#5a0b0b] pt-2 pb-2 px-2">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
          {GALLERY_TILES.map((tile) => (
            <div
              key={tile.alt}
              className="aspect-square overflow-hidden bg-[#5a0b0b]"
            >
              <img
                src={tile.src}
                alt={tile.alt}
                className="footer-gallery-img w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main dark forest green (#05350d) footer body */}
      <div className="w-full bg-[#05350d] text-[#f4f1ea]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[56px] pt-12 md:pt-14 pb-12">
          {/* 5-column info & navigation grid */}
          <div className="footer-grid grid grid-cols-1 md:grid-cols-12 gap-8 pb-32 md:pb-48">
            {/* Left house / address / FSSAI / socials */}
            <div className="footer-col md:col-span-4 flex flex-col items-start">
              <p className="font-inter text-[10px] tracking-[0.12em] uppercase text-white/60 mb-2">
                From the house of
              </p>

              <a
                href="/"
                onClick={(e) => handleFooterLink(e, '/')}
                aria-label="Bhumiik Home"
                className="mb-3"
              >
                <BhumiikLogo />
              </a>

              <p className="font-sf text-[12.5px] leading-[1.55] text-white/75 max-w-[270px]">
                Mithila Harvest Hub, Darbhanga, Bihar &amp; Bengaluru,
                Karnataka – 560001
              </p>

              <p className="mt-3 font-inter text-[11px] tracking-[0.06em] text-white/70">
                <span className="italic font-semibold text-white/90 mr-1.5">
                  fssai
                </span>
                LIC. NO.: 10026031001842
              </p>

              <div className="mt-5 flex items-center gap-2">
                {SOCIAL_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="size-7 rounded-[4px] bg-[#f4f1ea] text-[#05350d] hover:bg-[#d1ead6] font-inter font-bold text-[10px] flex items-center justify-center transition-colors"
                  >
                    {item.text}
                  </a>
                ))}
                <span className="ml-2 font-inter text-[10px] tracking-[0.08em] uppercase text-white/65">
                  We&apos;re social
                </span>
              </div>
            </div>

            {/* Right 4 link columns */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="footer-col">
                  <h3 className="font-inter font-medium text-[11px] tracking-[0.08em] uppercase text-white/60 mb-3.5">
                    {col.title}
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(e) => handleFooterLink(e, link.href)}
                          className="font-sf text-[13px] text-white/85 hover:text-white transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Grouped wordmark + bottom bar with tight gap */}
          <div>
            <div className="footer-wordmark overflow-hidden pt-2 pb-3 md:pb-4">
              <p
                aria-hidden="true"
                className="font-atelier font-normal uppercase text-[#f4f1ea] leading-[0.82] tracking-[-0.02em] text-center text-[clamp(4.25rem,20.5vw,18.5rem)] select-none"
              >
                BHUMIIK
              </p>
            </div>

            <div className="border-t border-white/15 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-inter text-[10.5px] tracking-[0.06em] uppercase text-white/60">
              <p>© 2026 BHUMIIK. ALL RIGHTS RESERVED.</p>
              <p>
                CRAFTED WITH <span className="text-[#e05247]">♥</span> IN INDIA.
              </p>
              <p>THE ESSENCE OF PURITY</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
