import ScrollProgress from '@/components/ScrollProgress'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import Products from '@/components/Products'
import PanoBanner from '@/components/PanoBanner'
import Combos from '@/components/Combos'
import Story from '@/components/Story'
import Roastery from '@/components/Roastery'
import Origins from '@/components/Origins'
import Reviews from '@/components/Reviews'
import FaqEvents from '@/components/FaqEvents'
import Visit from '@/components/Visit'
import Footer from '@/components/Footer'
import FloatingCart from '@/components/FloatingCart'

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <div className="h-px bg-gradient-to-r from-transparent via-cafe-line-strong to-transparent" />
        <Categories />
        <Products />
        <PanoBanner />
        <Combos />
        <Story />
        <Roastery />
        <Origins />
        <Reviews />
        <FaqEvents />
        <Visit />
      </main>
      <Footer />
      <FloatingCart />
    </>
  )
}