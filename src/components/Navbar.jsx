import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react'
import { BhumiikLogo } from './BhumiikLogo'

const NAV_ITEMS = [
  { label: 'HOME', href: '/' },
  { label: 'BULK ORDER', href: '/#bulk-order' },
  {
    label: 'PRODUCTS',
    href: '/products',
    children: [
      { label: 'All Makhana Flavours', href: '/products' },
      { label: 'Himalayan Pink Salt', href: '/products/himalayan-pink-salt' },
      { label: 'Peri Peri', href: '/products/peri-peri' },
      { label: 'Cream & Onion', href: '/products/cream-onion' },
      { label: 'Tangy Tomato', href: '/products/tangy-tomato' },
      { label: 'Achari Makhana', href: '/products/achari' },
      { label: 'Mint Makhana', href: '/products/mint' },
    ],
  },
  { label: 'ABOUT US', href: '/#about' },
  { label: 'CONTACT US', href: '/#contact' },
]

export function Navbar({
  cartCount = 0,
  onCartClick,
  onSearchSubmit,
  onNavigate,
  tone = 'light',
  className = '',
}) {
  const isDarkInk = tone === 'dark'
  const linkColor = isDarkInk
    ? 'text-[#05350d]/90 hover:text-[#05350d]'
    : 'text-white/95 hover:text-white'
  const popoverSurface = isDarkInk
    ? 'bg-[#fbfcf7]/95 backdrop-blur-md border border-[#05350d]/15'
    : 'bg-[#2a0707]/95 backdrop-blur-md border border-white/15'
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsOpen(false)
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false)
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setProductsOpen(false)
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function handleLinkClick(e, href) {
    setProductsOpen(false)
    setMobileOpen(false)
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  function handleSearchForm(e) {
    e.preventDefault()
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery)
    } else if (onNavigate && searchQuery.trim()) {
      onNavigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`)
    }
    setSearchOpen(false)
  }

  return (
    <header className={`relative z-30 w-full ${className}`}>
      <nav
        aria-label="Primary navigation"
        className="relative w-full px-6 md:px-10 pt-5 pb-3 flex items-center justify-between"
      >
        {/* Left: Brand logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="hover:opacity-90 transition-opacity shrink-0"
          aria-label="Bhumiik Home"
        >
          <BhumiikLogo tone={tone} />
        </a>

        {/* Center: Desktop navigation links */}
        <ul className="hidden md:flex items-center gap-5 lg:gap-7 md:absolute md:left-1/2 md:-translate-x-1/2">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <li key={item.label} ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setProductsOpen((prev) => !prev)}
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 font-sf text-[12px] font-medium uppercase tracking-[0.03em] transition-colors cursor-pointer whitespace-nowrap ${linkColor}`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      productsOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>

                {productsOpen && (
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 rounded-xl py-1.5 shadow-xl ${popoverSurface}`}
                  >
                    {item.children.map((sub, idx) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={(e) => handleLinkClick(e, sub.href)}
                        className={`block px-4 py-2 font-sf text-[13px] transition-colors ${
                          isDarkInk
                            ? 'text-[#05350d]/85 hover:text-[#05350d] hover:bg-[#d1ead6]/60'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        } ${
                          idx === 0
                            ? `font-medium border-b mb-1 ${
                                isDarkInk
                                  ? 'border-[#05350d]/10'
                                  : 'border-white/10'
                              }`
                            : ''
                        }`}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`font-sf text-[12px] font-medium uppercase tracking-[0.03em] transition-colors whitespace-nowrap ${linkColor}`}
                >
                  {item.label}
                </a>
              </li>
            ),
          )}
        </ul>

        {/* Right: Cart, Search & Mobile toggle */}
        <div className="flex items-center gap-6 sm:gap-8">
          {/* Shopping cart button */}
          <button
            type="button"
            onClick={onCartClick}
            aria-label="Shopping cart"
            className={`relative transition-opacity cursor-pointer p-1 -m-1 ${linkColor}`}
          >
            <ShoppingCart
              className="w-[18px] h-[18px]"
              strokeWidth={1.65}
              aria-hidden="true"
            />
            {cartCount > 0 && (
              <span
                className={`absolute -top-1 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full font-sf text-[10px] font-semibold flex items-center justify-center leading-none ${
                  isDarkInk
                    ? 'bg-[#05350d] text-white'
                    : 'bg-white text-[#6a0d0d]'
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Search button & inline popover */}
          <div ref={searchRef} className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search"
              aria-expanded={searchOpen}
              className={`transition-opacity cursor-pointer p-1 -m-1 ${linkColor}`}
            >
              <Search
                className="w-[18px] h-[18px]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </button>

            {searchOpen && (
              <form
                onSubmit={handleSearchForm}
                className={`absolute right-0 top-full mt-3 w-64 rounded-full p-1.5 flex items-center shadow-xl ${popoverSurface}`}
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search flavours..."
                  autoFocus
                  className={`w-full bg-transparent px-3 py-1 font-sf text-[13px] focus:outline-none ${
                    isDarkInk
                      ? 'text-[#05350d] placeholder:text-[#536558]'
                      : 'text-white placeholder:text-white/55'
                  }`}
                />
              </form>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className={`md:hidden p-1 -m-1 cursor-pointer ${
              isDarkInk ? 'text-[#05350d]' : 'text-white'
            }`}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className={`md:hidden mx-6 mt-1 rounded-2xl p-4 shadow-2xl ${popoverSurface}`}>
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`block py-2 px-3 rounded-lg font-sf text-[13px] font-medium uppercase tracking-[0.04em] transition-colors ${
                    isDarkInk
                      ? 'text-[#05350d] hover:bg-[#d1ead6]/70'
                      : 'text-white/95 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar
