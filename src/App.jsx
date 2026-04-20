import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { QuoteSection } from '@/components/sections/Quote'
import { Veterans } from '@/components/sections/Veterans'
import { About } from '@/components/sections/About'
import { Referrals } from '@/components/sections/Referrals'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export default function App() {
  return (
    <div className="bg-[#0d1b2a]">
      <Navbar />
      <Hero />
      <Services />
      <QuoteSection />
      <Veterans />
      <About />
      <Referrals />
      <Contact />
      <Footer />
    </div>
  )
}
