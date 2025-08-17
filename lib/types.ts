export interface ProjectImage {
  id: string
  url: string
  alt: string
  stage: "antes" | "durante" | "reformado"
}

export interface Project {
  id: string
  title: string
  category: "integral" | "cocina" | "baño" | "salon" | "dormitorio" | "oficina"
  description: string
  summary: string
  duration: string
  area: string
  budget?: string
  location: string
  images: ProjectImage[]
  createdAt: Date
  updatedAt: Date
  featured: boolean
  status: "draft" | "published"
}

export interface CreateProjectData {
  title: string
  category: Project["category"]
  description: string
  summary: string
  duration: string
  area: string
  budget?: string
  location: string
  featured?: boolean
  status?: Project["status"]
}

export interface UpdateProjectData extends Partial<CreateProjectData> {
  id: string
}
