export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="text-yellow-500">VASCOL</span> REFORMAS
          </h3>
          <p className="text-gray-400 mb-4">Reformas Integrales en Bilbao</p>
          <div className="flex justify-center space-x-6 text-gray-400">
            <span>📞 944 99 18 61</span>
            <span>✉️ info@vascol.eus</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
