export default function BudgetPlansSection() {
  return (
    <section id="presupuestos" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Planes de <span className="text-yellow-500">Presupuesto</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-8 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-yellow-500 mb-4">Plan Gratuito</h3>
            <p className="text-2xl font-bold text-white mb-4">0€</p>
            <ul className="text-gray-300 space-y-2">
              <li>✓ Presupuesto aproximado sin visita</li>
              <li>✓ Solo mediante llamada y con plano del estado actual</li>
              <li>✓ Entrega en 72 h laborables</li>
            </ul>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-yellow-500">
            <h3 className="text-xl font-bold text-yellow-500 mb-4">Plan Básico</h3>
            <p className="text-2xl font-bold text-white mb-4">90€ + IVA</p>
            <ul className="text-gray-300 space-y-2">
              <li>✓ Incluye visita y medición profesional</li>
              <li>✓ Hasta 3 habitaciones y 2 baños</li>
              <li>✓ Presupuesto en 3-5 días</li>
              <li>✓ Plano 3D incluido</li>
            </ul>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-yellow-500 mb-4">Plan Premium</h3>
            <p className="text-2xl font-bold text-white mb-4">120€ + IVA</p>
            <ul className="text-gray-300 space-y-2">
              <li>✓ Pisos con 4 o más habitaciones</li>
              <li>✓ Incluye visita técnica y análisis detallado</li>
              <li>✓ Presupuesto detallado por estancias</li>
              <li>✓ Estimación de tiempos de obra</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
