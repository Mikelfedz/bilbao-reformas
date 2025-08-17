import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex items-center pt-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-2xl font-bold leading-tight md:text-7xl">
            <span className="text-yellow-500">Reformas</span>
            <br />
            <span className="text-white">Integrales</span>
            <br />
            <span className="text-white">en Bilbao</span>
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed">
            <strong>Especialistas</strong> en transformar tu hogar con la máxima calidad,
            <em className="text-yellow-500"> garantía total</em> y <strong>100% de clientes satisfechos</strong>. Tu
            reforma sin problemas está garantizada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg">
              <a href="#presupuestos">Solicita Presupuesto</a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-3 text-lg bg-transparent"
            >
              <a href="#proyectos">Ver Proyectos</a>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="w-full h-96 bg-gray-800 rounded-lg flex items-center justify-center">
            <span className="text-gray-400">Imagen de reforma</span>
          </div>
        </div>
      </div>
    </section>
  )
}
