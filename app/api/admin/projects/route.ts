import { type NextRequest, NextResponse } from "next/server"
import type { CreateProjectData, Project } from "@/lib/types"

// Simulamos una base de datos en memoria
const projects: Project[] = []

export async function GET() {
  try {
    // En producción, aquí obtendrías todos los proyectos incluyendo borradores
    const { getProjects } = await import("@/lib/projects-data")
    const allProjects = await getProjects()
    return NextResponse.json({ projects: allProjects })
  } catch (error) {
    console.error("Error fetching admin projects:", error)
    return NextResponse.json({ error: "Error fetching projects" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: CreateProjectData & { images: any[] } = await request.json()

    const newProject: Project = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // En producción, aquí guardarías en la base de datos
    projects.push(newProject)

    return NextResponse.json({ project: newProject }, { status: 201 })
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json({ error: "Error creating project" }, { status: 500 })
  }
}
