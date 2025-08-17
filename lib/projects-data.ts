import type { Project } from "./types"

// Simulamos una base de datos en memoria para el ejemplo
const projects: Project[] = [
  {
    id: "1",
    title: "Reforma Integral Cocina Moderna",
    category: "cocina",
    description:
      "Cocina completa con isla central, encimera de mármol y electrodomésticos integrados de última generación.",
    summary:
      "Transformación completa de cocina tradicional en espacio moderno y funcional con isla central, sistema de iluminación LED y electrodomésticos premium integrados.",
    duration: "3 semanas",
    area: "25 m²",
    budget: "15.000€ - 20.000€",
    location: "Bilbao Centro",
    images: [
      {
        id: "1-antes-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Cocina antes de la reforma",
        stage: "antes",
      },
      {
        id: "1-durante-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Cocina durante la reforma",
        stage: "durante",
      },
      {
        id: "1-reformado-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Cocina reformada moderna",
        stage: "reformado",
      },
    ],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    featured: true,
    status: "published",
  },
  {
    id: "2",
    title: "Baño Principal de Lujo",
    category: "baño",
    description: "Baño principal con bañera exenta, ducha de obra y acabados en mármol travertino.",
    summary:
      "Reforma completa de baño principal creando un espacio de lujo con bañera exenta, ducha de obra con mampara de cristal y acabados premium en mármol.",
    duration: "2 semanas",
    area: "12 m²",
    budget: "8.000€ - 12.000€",
    location: "Las Arenas",
    images: [
      {
        id: "2-antes-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Baño antes de la reforma",
        stage: "antes",
      },
      {
        id: "2-durante-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Baño durante la reforma",
        stage: "durante",
      },
      {
        id: "2-reformado-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Baño reformado de lujo",
        stage: "reformado",
      },
    ],
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    featured: true,
    status: "published",
  },
  {
    id: "3",
    title: "Reforma Integral Piso 90m²",
    category: "integral",
    description: "Reforma completa de piso de 3 habitaciones con redistribución de espacios y diseño contemporáneo.",
    summary:
      "Reforma integral completa incluyendo redistribución de espacios, nueva instalación eléctrica y de fontanería, suelos de parquet, cocina abierta al salón y dos baños completos.",
    duration: "8 semanas",
    area: "90 m²",
    budget: "45.000€ - 60.000€",
    location: "Deusto",
    images: [
      {
        id: "3-antes-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Piso antes de la reforma integral",
        stage: "antes",
      },
      {
        id: "3-durante-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Piso durante la reforma integral",
        stage: "durante",
      },
      {
        id: "3-reformado-1",
        url: "/placeholder.svg?height=400&width=600",
        alt: "Piso completamente reformado",
        stage: "reformado",
      },
    ],
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
    featured: true,
    status: "published",
  },
]

export const getProjects = async (): Promise<Project[]> => {
  return projects.filter((p) => p.status === "published")
}

export const getProjectById = async (id: string): Promise<Project | null> => {
  return projects.find((p) => p.id === id) || null
}

export const getFeaturedProjects = async (): Promise<Project[]> => {
  return projects.filter((p) => p.featured && p.status === "published")
}

export const getProjectsByCategory = async (category: string): Promise<Project[]> => {
  if (category === "todos") return getProjects()
  return projects.filter((p) => p.category === category && p.status === "published")
}
