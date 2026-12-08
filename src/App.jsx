import { useCallback, useEffect, useRef, useState } from 'react'
import { CartDrawer } from './components/CartDrawer'
import { ChooseMakhanaSection } from './components/ChooseMakhanaSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { FindFlavorSection } from './components/FindFlavorSection'
import { Footer } from './components/Footer'
import { HappyCustomersSection } from './components/HappyCustomersSection'
import { HeroSection } from './components/HeroSection'
import { PageTransition } from './components/PageTransition'
import { Preloader } from './components/Preloader'
import { PromoRibbon } from './components/PromoRibbon'
import { WhyBhumiikSection } from './components/WhyBhumiikSection'
import { PACK_OPTIONS, getPackPrice, getProductById } from './data/products'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProductListingPage } from './pages/ProductListingPage'

function parseRoute(fullUrl = window.location.pathname + window.location.search) {
  const url = new URL(fullUrl, window.location.origin)
  const pathname = url.pathname.replace(/\/+$/, '') || '/'
  const searchQuery = url.searchParams.get('q') || ''

  if (pathname === '/products') {
    return { view: 'listing', searchQuery }
  }

  if (pathname.startsWith('/products/')) {
    const slug = decodeURIComponent(pathname.slice('/products/'.length))
    const product = getProductById(slug)
    if (product) {
      return { view: 'detail', product }
    }
    return { view: 'listing', searchQuery }
  }

  return { view: 'home', hash: url.hash }
}

function App() {
  const initialIsHome =
    (window.location.pathname.replace(/\/+$/, '') || '/') === '/'

  const [route, setRoute] = useState(() => parseRoute())
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [heroBgReady, setHeroBgReady] = useState(!initialIsHome)
  const [heroReady, setHeroReady] = useState(!initialIsHome)
  const [showPreloader, setShowPreloader] = useState(initialIsHome)
  const [pageTransition, setPageTransition] = useState(null)
  const [subpageReady, setSubpageReady] = useState(true)

  const routeRef = useRef(route)
  const transitionSeqRef = useRef(0)
  const activeTransitionRef = useRef(null)

  useEffect(() => {
    routeRef.current = route
  }, [route])

  useEffect(() => {
    activeTransitionRef.current = pageTransition
  }, [pageTransition])

  const handleRevealStart = useCallback(() => {
    setHeroBgReady(true)
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false)
    setHeroBgReady(true)
    setHeroReady(true)
  }, [])

  useEffect(() => {
    function onPopState() {
      const next = parseRoute()
      setRoute(next)
      setSubpageReady(true)
      setPageTransition(null)
      if (next.view === 'home') {
        setShowPreloader(false)
        setHeroBgReady(true)
        setHeroReady(true)
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const applyPendingRoute = useCallback(() => {
    const pending = activeTransitionRef.current
    if (!pending) return

    const { targetFull, nextRoute, hash } = pending
    const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (targetFull !== currentFull) {
      window.history.pushState({}, '', targetFull)
    }

    setCartOpen(false)
    setSubpageReady(false)
    setRoute(nextRoute)

    if (nextRoute.view === 'home') {
      setShowPreloader(false)
      setHeroBgReady(true)
      setHeroReady(true)
      if (hash) {
        window.setTimeout(() => {
          document
            .getElementById(hash.slice(1))
            ?.scrollIntoView({ behavior: 'auto' })
        }, 40)
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const handleTransitionExitStart = useCallback(() => {
    setSubpageReady(true)
  }, [])

  const handleTransitionComplete = useCallback((finishedId) => {
    setSubpageReady(true)
    setPageTransition((cur) => (cur?.id === finishedId ? null : cur))
  }, [])

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin)
    const targetFull = `${url.pathname}${url.search}${url.hash}`
    const nextRoute = parseRoute(targetFull)

    // Same-page hash or top scroll on Home doesn't need a curtain transition
    if (routeRef.current.view === 'home' && nextRoute.view === 'home') {
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`
      if (targetFull !== currentFull) {
        window.history.pushState({}, '', targetFull)
      }
      if (url.hash) {
        document
          .getElementById(url.hash.slice(1))
          ?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    if (activeTransitionRef.current) return

    transitionSeqRef.current += 1
    setPageTransition({
      id: transitionSeqRef.current,
      targetFull,
      nextRoute,
      hash: url.hash,
    })
  }, [])

  const handleSelectProduct = useCallback(
    (product) => {
      if (!product) return
      navigate(`/products/${product.id}`)
    },
    [navigate],
  )

  const handleAddToCart = useCallback(
    (product, packId = 'single', qty = 1) => {
      if (!product) return
      const resolved = getProductById(product.id) || product
      const pack =
        PACK_OPTIONS.find((opt) => opt.id === packId) || PACK_OPTIONS[0]
      const unitPackPrice = getPackPrice(resolved.price, pack.id)
      const itemKey = `${resolved.id}-${pack.id}`

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === itemKey)
        if (existing) {
          return prev.map((item) =>
            item.key === itemKey
              ? { ...item, quantity: item.quantity + qty }
              : item,
          )
        }
        return [
          ...prev,
          {
            key: itemKey,
            id: resolved.id,
            name: resolved.name,
            image: resolved.image,
            packId: pack.id,
            packLabel: pack.label,
            weightLabel: pack.weight,
            price: unitPackPrice,
            quantity: qty,
          },
        ]
      })
    },
    [],
  )

  const handleUpdateCartQuantity = useCallback((key, nextQty) => {
    setCartItems((prev) =>
      nextQty <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) =>
            item.key === key ? { ...item, quantity: nextQty } : item,
          ),
    )
  }, [])

  const handleRemoveCartItem = useCallback((key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const handleClearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  function handleShopNow() {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-[#d1ead6]">
      {showPreloader && (
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      <PageTransition
        transition={pageTransition}
        onMidpoint={applyPendingRoute}
        onExitStart={handleTransitionExitStart}
        onComplete={handleTransitionComplete}
      />

      {route.view === 'listing' ? (
        <ProductListingPage
          key={route.searchQuery}
          initialSearch={route.searchQuery}
          ready={subpageReady}
          cartCount={totalCartCount}
          onCartClick={() => setCartOpen(true)}
          onNavigate={navigate}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
        />
      ) : route.view === 'detail' ? (
        <ProductDetailPage
          key={route.product.id}
          product={route.product}
          ready={subpageReady}
          cartCount={totalCartCount}
          onCartClick={() => setCartOpen(true)}
          onNavigate={navigate}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
        />
      ) : (
        <>
          <HeroSection
            revealBg={heroBgReady}
            ready={heroReady}
            cartCount={totalCartCount}
            onCartClick={() => setCartOpen(true)}
            onSearchSubmit={(query) =>
              navigate(`/products?q=${encodeURIComponent(query)}`)
            }
            onNavigate={navigate}
            onShopNow={handleShopNow}
            howItsMadeHref="#why-bhumiik"
          />
          <ChooseMakhanaSection
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onViewAll={() => navigate('/products')}
          />
          <PromoRibbon />
          <FindFlavorSection
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
          <WhyBhumiikSection />
          <HappyCustomersSection />
          <FaqSection />
          <FinalCtaSection onShopNow={() => navigate('/products')} />
          <Footer onNavigate={navigate} />
        </>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onBrowseProducts={() => navigate('/products')}
      />
    </main>
  )
}

export default App
