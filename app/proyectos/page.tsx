import Header from "@/components/header"
import ProjectsGallery from "@/components/projects-gallery"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="pt-20">
        <div className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Todos Nuestros <span className="text-yellow-500">Proyectos</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                Explora nuestra galería completa de <strong>reformas integrales</strong> realizadas en Bilbao, Getxo,
                Zamudio y toda Bizkaia. Cada proyecto refleja nuestro compromiso con la <em>calidad</em> y la{" "}
                <strong>excelencia</strong> en el diseño.
              </p>
            </div>
          </div>
        </div>
        <ProjectsGallery showAll={true} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
