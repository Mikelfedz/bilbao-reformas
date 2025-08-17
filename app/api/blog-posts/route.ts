import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const BLOG_POSTS_FILE = path.join(DATA_DIR, "blog-posts.json")

const defaultBlogPosts = [
  {
    id: "1",
    title: "Cómo planificar una reforma integral paso a paso",
    excerpt:
      "Descubre los pasos esenciales para planificar tu reforma integral sin sorpresas. Desde el diseño inicial hasta la entrega final.",
    content:
      "Una reforma integral requiere una planificación meticulosa para garantizar el éxito del proyecto. En este artículo te explicamos todos los pasos que debes seguir...",
    category: "Guías",
    author: "Equipo Vascol",
    publishedAt: "2024-01-15",
    featuredImage: "/placeholder.svg?height=300&width=500",
    tags: ["planificación", "reforma integral", "consejos"],
    published: true,
  },
  {
    id: "2",
    title: "Tendencias en diseño de cocinas 2024",
    excerpt:
      "Las últimas tendencias en diseño de cocinas que marcarán este año. Colores, materiales y distribuciones que están de moda.",
    content:
      "El diseño de cocinas evoluciona constantemente, y 2024 trae consigo nuevas tendencias que combinan funcionalidad y estética...",
    category: "Tendencias",
    author: "Equipo Vascol",
    publishedAt: "2024-01-10",
    featuredImage: "/placeholder.svg?height=300&width=500",
    tags: ["cocinas", "diseño", "tendencias"],
    published: true,
  },
  {
    id: "3",
    title: "Reforma de baño: errores más comunes a evitar",
    excerpt:
      "Los errores más frecuentes en reformas de baño y cómo evitarlos. Consejos de expertos para que tu proyecto sea un éxito.",
    content:
      "Reformar un baño puede ser complejo si no se tienen en cuenta ciertos aspectos fundamentales. Te contamos los errores más comunes...",
    category: "Consejos",
    author: "Equipo Vascol",
    publishedAt: "2024-01-05",
    featuredImage: "/placeholder.svg?height=300&width=500",
    tags: ["baño", "errores", "consejos"],
    published: true,
  },
]

const BLOG_POSTS_BLOB_URL = "blog-posts.json"

// Get all blog posts
export async function GET() {
  try {
    let blogPosts = defaultBlogPosts

    try {
      const response = await fetch(
        `${process.env.BLOB_READ_WRITE_TOKEN ? "https://" + process.env.VERCEL_URL : ""}/api/blob/${BLOG_POSTS_BLOB_URL}`,
      )
      if (response.ok) {
        const data = await response.text()
        blogPosts = JSON.parse(data)
      }
    } catch (blobError) {
      console.log("No existing blog posts in blob, using defaults")
    }

    return NextResponse.json(blogPosts)
  } catch (error) {
    console.error("Error reading blog posts:", error)
    return NextResponse.json(defaultBlogPosts)
  }
}

// Save all blog posts
export async function POST(request: NextRequest) {
  try {
    const blogPosts = await request.json()

    const blob = await put(BLOG_POSTS_BLOB_URL, JSON.stringify(blogPosts, null, 2), {
      access: "public",
      contentType: "application/json",
    })

    console.log("Blog posts saved to blob:", blob.url)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving blog posts to blob:", error)
    return NextResponse.json({ error: "Failed to save blog posts" }, { status: 500 })
  }
}
