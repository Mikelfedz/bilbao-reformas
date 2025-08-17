"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/whatsapp-float"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  publishedAt: string
  featuredImage?: string
  tags: string[]
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  useEffect(() => {
    const savedPosts = localStorage.getItem("vascol-blog-posts")
    const defaultPosts: BlogPost[] = [
      {
        id: "1",
        title:
          "Consejos para la renovación de pisos en Gernika-Lumo: Manteniendo la historia en la arquitectura moderna",
        excerpt:
          "Descubre cómo renovar pisos históricos manteniendo su esencia arquitectónica mientras incorporas comodidades modernas.",
        content:
          "La renovación de pisos en Gernika-Lumo presenta desafíos únicos debido a la rica historia arquitectónica de la zona...",
        category: "Consejos",
        author: "Equipo Vascol",
        publishedAt: "2024-01-15",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["renovación", "arquitectura", "historia"],
      },
      {
        id: "2",
        title: "Reformas para la adaptación de viviendas en Durango: Facilitando la accesibilidad y la movilidad",
        excerpt:
          "Guía completa para adaptar viviendas y mejorar la accesibilidad para personas con movilidad reducida.",
        content:
          "La adaptación de viviendas en Durango es fundamental para garantizar la accesibilidad y comodidad de todos los residentes...",
        category: "Guías",
        author: "Equipo Vascol",
        publishedAt: "2024-01-10",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["accesibilidad", "adaptación", "movilidad"],
      },
      {
        id: "3",
        title: "Guía para la instalación de sistemas de climatización en viviendas en Sestao: Confort todo el año",
        excerpt: "Todo lo que necesitas saber sobre sistemas de climatización modernos para tu hogar en Sestao.",
        content:
          "La instalación de sistemas de climatización en Sestao requiere considerar las condiciones climáticas específicas de la zona...",
        category: "Guías",
        author: "Equipo Vascol",
        publishedAt: "2024-01-05",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["climatización", "confort", "instalación"],
      },
      {
        id: "4",
        title: "Ideas de diseño de interiores en Barakaldo: Aprovechando las vistas al mar y la naturaleza",
        excerpt:
          "Inspírate con ideas de diseño que aprovechan las vistas naturales de Barakaldo para crear espacios únicos.",
        content:
          "El diseño de interiores en Barakaldo puede beneficiarse enormemente de las vistas al mar y los espacios naturales...",
        category: "Tendencias",
        author: "Equipo Vascol",
        publishedAt: "2023-12-28",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["diseño", "interiores", "vistas"],
      },
      {
        id: "5",
        title: "Reformas de baños y cocinas en Portugalete: Diseño funcional en espacios reducidos",
        excerpt: "Maximiza el espacio en baños y cocinas pequeñas con soluciones de diseño inteligentes y funcionales.",
        content:
          "Las reformas en Portugalete a menudo requieren optimizar espacios reducidos, especialmente en baños y cocinas...",
        category: "Reformas Específicas",
        author: "Equipo Vascol",
        publishedAt: "2023-12-20",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["baños", "cocinas", "espacios pequeños"],
      },
      {
        id: "6",
        title: "Decoración de salones y comedores en Erandio: Creando ambientes acogedores para la vida en familia",
        excerpt: "Transforma tu salón y comedor en espacios acogedores perfectos para la vida familiar en Erandio.",
        content:
          "La decoración de salones en Erandio debe considerar la funcionalidad familiar sin sacrificar el estilo...",
        category: "Tendencias",
        author: "Equipo Vascol",
        publishedAt: "2023-12-15",
        featuredImage: "/placeholder.svg?height=300&width=500",
        tags: ["decoración", "salones", "familia"],
      },
    ]

    if (savedPosts) {
      const parsed = JSON.parse(savedPosts)
      setPosts([...defaultPosts, ...parsed])
    } else {
      setPosts(defaultPosts)
    }
  }, [])

  const categories = ["all", "Consejos", "Tendencias", "Guías", "Reformas Específicas"]
  const filteredPosts = selectedCategory === "all" ? posts : posts.filter((post) => post.category === selectedCategory)

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="pt-20">
        <div className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Blog de <span className="text-yellow-500">Reformas</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                Consejos, tendencias y guías sobre <strong>reformas integrales</strong> en Bilbao y alrededores.
                Mantente al día con las últimas <em>innovaciones</em> en diseño y construcción.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-yellow-500 text-black"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  }`}
                >
                  {category === "all" ? "Todos" : category}
                </button>
              ))}
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={post.featuredImage || "/placeholder.svg?height=300&width=500"}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 left-4 bg-yellow-500 text-black font-semibold">
                      {post.category}
                    </Badge>
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-yellow-500 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-gray-400 mb-4 line-clamp-3">{post.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.publishedAt).toLocaleDateString("es-ES")}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 font-medium transition-colors">
                      Leer más
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No hay artículos en esta categoría.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
