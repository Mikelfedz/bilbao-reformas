export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Lo que dicen nuestros <span className="text-yellow-500">clientes</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 mb-4">
              "Excelente trabajo, cumplieron todos los plazos y el resultado superó nuestras expectativas."
            </p>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-black font-bold">M</span>
              </div>
              <div>
                <p className="text-white font-semibold">María García</p>
                <p className="text-gray-400 text-sm">Bilbao</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 mb-4">"Profesionales de primera. La reforma quedó perfecta y sin problemas."</p>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-black font-bold">J</span>
              </div>
              <div>
                <p className="text-white font-semibold">Javier López</p>
                <p className="text-gray-400 text-sm">Getxo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
