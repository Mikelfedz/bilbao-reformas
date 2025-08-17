import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import BudgetPlansSection from "@/components/budget-plans-section"
import ProjectsGallery from "@/components/projects-gallery"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import Header from "@/components/header"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <AboutSection />
      <BudgetPlansSection />
      <ProjectsGallery />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
