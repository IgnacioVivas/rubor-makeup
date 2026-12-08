import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/header/Header'
import { SkipLink } from '@/components/layout/SkipLink'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { AboutSection } from '@/features/about/AboutSection'
import { BookingBanner } from '@/features/booking-banner/BookingBanner'
import { ContactSection } from '@/features/contact/ContactSection'
import { FaqSection } from '@/features/faq/FaqSection'
import { GallerySection } from '@/features/gallery/GallerySection'
import { HeroSection } from '@/features/hero/HeroSection'
import { ProcessSection } from '@/features/process/ProcessSection'
import { ServicesSection } from '@/features/services/ServicesSection'
import { SpecialtiesStrip } from '@/features/specialties/SpecialtiesStrip'

export function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="contenido">
        <HeroSection />
        <SpecialtiesStrip />
        <AboutSection />
        <ServicesSection />
        <BookingBanner />
        <GallerySection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
