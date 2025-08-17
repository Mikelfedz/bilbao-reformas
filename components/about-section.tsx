export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          ¿Por qué elegir <span className="text-yellow-500">Vascol</span>?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-xl">✓</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Garantía Total</h3>
            <p className="text-gray-300">Todas nuestras reformas incluyen garantía completa</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-xl">⏰</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Entrega a Tiempo</h3>
            <p className="text-gray-300">Cumplimos los plazos acordados sin excepciones</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-xl">💯</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">100% Satisfacción</h3>
            <p className="text-gray-300">Todos nuestros clientes quedan completamente satisfechos</p>
          </div>
        </div>
      </div>
    </section>
  )
}
