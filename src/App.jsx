import { useCallback, useState } from 'react'
import { ChooseMakhanaSection } from './components/ChooseMakhanaSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { FindFlavorSection } from './components/FindFlavorSection'
import { Footer } from './components/Footer'
import { HappyCustomersSection } from './components/HappyCustomersSection'
import { HeroSection } from './components/HeroSection'
import { Preloader } from './components/Preloader'
import { PromoRibbon } from './components/PromoRibbon'
import { WhyBhumiikSection } from './components/WhyBhumiikSection'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [heroReady, setHeroReady] = useState(false)
  const [showPreloader, setShowPreloader] = useState(true)

  const handleRevealStart = useCallback(() => {}, [])

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false)
    setHeroReady(true)
  }, [])

  function handleAddToCart() {
    setCartCount((prev) => prev + 1)
  }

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
      <HeroSection
        ready={heroReady}
        cartCount={cartCount}
        onShopNow={handleShopNow}
        howItsMadeHref="#why-bhumlik"
      />
      <ChooseMakhanaSection onAddToCart={handleAddToCart} />
      <PromoRibbon />
      <FindFlavorSection onAddToCart={handleAddToCart} />
      <WhyBhumiikSection />
      <HappyCustomersSection />
      <FaqSection />
      <FinalCtaSection onShopNow={handleShopNow} />
      <Footer />
    </main>
  )
}

export default App
