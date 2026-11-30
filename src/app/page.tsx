import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { TechStack } from '@/components/TechStack'
import { HowItWorks } from '@/components/HowItWorks'
import { Team } from '@/components/Team'
import { Pricing } from '@/components/Pricing'
import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-dark-950">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Features />
        <TechStack />
        <HowItWorks />
        <Team />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}