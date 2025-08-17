import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json")

const defaultProjects = [
  {
    id: "1",
    title: "Reforma Integral Piso Zamudio 2023",
    description: "Transformación completa de vivienda familiar",
    location: "Zamudio, Bizkaia",
    duration: "3 meses",
    area: "120m²",
    summary:
      "Reforma integral de vivienda unifamiliar en Zamudio. Se renovó completamente la distribución, instalaciones eléctricas y de fontanería, suelos, pintura y mobiliario. El resultado es un hogar moderno, funcional y lleno de luz.",
    featured: true,
    featuredImage: "https://images.unsplash.com/photo-1617103996426-c0485f83594b?w=400&h=300&fit=crop&q=80",
    images: [
      { id: "1", url: "https://images.unsplash.com/photo-1617103996426-c0485f83594b?w=600&h=400&fit=crop&q=80", alt: "Cocina reformada", stage: "reformado" },
      { id: "2", url: "https://images.unsplash.com/photo-1615875605825-5eb9bb5c4245?w=600&h=400&fit=crop&q=80", alt: "Salón reformado", stage: "reformado" },
      { id: "3", url: "https://images.unsplash.com/photo-1583499382562-77ae04421438?w=600&h=400&fit=crop&q=80", alt: "Baño reformado", stage: "reformado" },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Reforma Integral Basauri 2025",
    description: "Modernización completa con acabados de lujo",
    location: "Basauri, Bizkaia",
    duration: "2.5 meses",
    area: "95m²",
    summary:
      "Modernización completa de un piso en Basauri con acabados de lujo y diseño contemporáneo. Cocina de diseño, baños premium y domótica integrada.",
    featured: true,
    featuredImage: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&h=300&fit=crop&q=80",
    images: [
      { id: "4", url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=400&fit=crop&q=80", alt: "Cocina de lujo", stage: "reformado" },
      { id: "5", url: "https://images.unsplash.com/photo-1620626825039-c62a1a8f4232?w=600&h=400&fit=crop&q=80", alt: "Baño premium", stage: "reformado" },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Cocina Moderna Revalde",
    description: "Espacio abierto y funcional",
    location: "Revalde, Bilbao",
    duration: "3 semanas",
    area: "25m²",
    summary: "Reforma completa de cocina creando un espacio abierto y funcional con isla central y acabados en cuarzo.",
    featured: false,
    featuredImage: "https://images.unsplash.com/photo-1556912173-35f25c9b3b58?w=400&h=300&fit=crop&q=80",
    images: [{ id: "6", url: "https://images.unsplash.com/photo-1556912173-35f25c9b3b58?w=600&h=400&fit=crop&q=80", alt: "Cocina con isla", stage: "reformado" }],
    createdAt: new Date().toISOString(),
  },
]

const PROJECTS_BLOB_URL = "projects.json"

export async function GET(request: NextRequest) {
  try {
    let projects = defaultProjects

    try {
      const response = await fetch(
        `${process.env.BLOB_READ_WRITE_TOKEN ? "https://" + process.env.VERCEL_URL : ""}/api/blob/${PROJECTS_BLOB_URL}`,
      )
      if (response.ok) {
        const data = await response.text()
        projects = JSON.parse(data)
      }
    } catch (blobError) {
      console.log("No existing projects in blob, using defaults")
    }

    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")

    let filteredProjects = projects

    if (featured === "true") {
      filteredProjects = projects.filter((project: any) => project.featured)
    }

    return NextResponse.json(filteredProjects)
  } catch (error) {
    console.error("Error fetching projects:", error)
    return NextResponse.json(defaultProjects)
  }
}

export async function POST(request: NextRequest) {
  try {
    const projects = await request.json()

    const blob = await put(PROJECTS_BLOB_URL, JSON.stringify(projects, null, 2), {
      access: "public",
      contentType: "application/json",
    })

    console.log("Projects saved to blob:", blob.url)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving projects to blob:", error)
    return NextResponse.json({ error: "Failed to save projects" }, { status: 500 })
  }
}
