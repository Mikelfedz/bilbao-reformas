export interface ProjectImage {
  id: string
  url: string
  alt: string
  stage: "antes" | "durante" | "reformado"
}

export interface Project {
  id: string
  title: string
  description: string
  location: string
  duration: string
  area: string
  budget?: string
  featured: boolean
  summary: string
  images: ProjectImage[]
  category: "reforma-integral"
}

export const getProjects = (): Project[] => {
  if (typeof window === "undefined") return []

  const savedProjects = localStorage.getItem("vascol-projects")
  return savedProjects ? JSON.parse(savedProjects) : []
}

export const saveProjects = (projects: Project[]): void => {
  if (typeof window === "undefined") return

  localStorage.setItem("vascol-projects", JSON.stringify(projects))
}

export const addProject = (project: Project): void => {
  const projects = getProjects()
  projects.push(project)
  saveProjects(projects)
}

export const updateProject = (updatedProject: Project): void => {
  const projects = getProjects()
  const index = projects.findIndex((p) => p.id === updatedProject.id)
  if (index !== -1) {
    projects[index] = updatedProject
    saveProjects(projects)
  }
}

export const deleteProject = (projectId: string): void => {
  const projects = getProjects()
  const filteredProjects = projects.filter((p) => p.id !== projectId)
  saveProjects(filteredProjects)
}
