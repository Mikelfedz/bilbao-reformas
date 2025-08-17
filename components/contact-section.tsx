export default function ContactSection() {
  return (
    <section id="contacto" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          <span className="text-yellow-500">Contacta</span> con nosotros
        </h2>

        <div className="max-w-2xl mx-auto">
          <form className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Nombre"
                className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
              />
            </div>
            <div>
              <textarea
                placeholder="Mensaje"
                rows={4}
                className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 rounded-lg"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
