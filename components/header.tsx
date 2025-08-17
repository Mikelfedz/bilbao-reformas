"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <img src="/images/vascol-logo.png" alt="Vascol Logo" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-white font-bold text-xl">VASCOL</h1>
              <p className="text-yellow-500 text-sm">REFORMAS</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#nosotros" className="text-white hover:text-yellow-500 transition-colors">
              Nosotros
            </a>
            <a href="#presupuestos" className="text-white hover:text-yellow-500 transition-colors">
              Presupuestos
            </a>
            <a href="/proyectos" className="text-white hover:text-yellow-500 transition-colors">
              Proyectos
            </a>
            <a href="/blog" className="text-white hover:text-yellow-500 transition-colors">
              Blog
            </a>
            <a href="#contacto" className="text-white hover:text-yellow-500 transition-colors">
              Contacto
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-yellow-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <a
                href="#nosotros"
                className="text-white hover:text-yellow-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Nosotros
              </a>
              <a
                href="#presupuestos"
                className="text-white hover:text-yellow-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Presupuestos
              </a>
              <a
                href="/proyectos"
                className="text-white hover:text-yellow-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Proyectos
              </a>
              <a
                href="/blog"
                className="text-white hover:text-yellow-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </a>
              <a
                href="#contacto"
                className="text-white hover:text-yellow-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
