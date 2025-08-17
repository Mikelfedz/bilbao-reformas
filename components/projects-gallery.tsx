"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Home, ChevronLeft, ChevronRight, X, ArrowRight } from "lucide-react"

interface ProjectImage {
  id: string
  url: string
  alt: string
  stage: "antes" | "durante" | "reformado"
}

interface Project {
  id: string
  title: string
  description: string
  location: string
  duration: string
  area: string
  summary: string
  featured: boolean
  featuredImage?: string
  images: ProjectImage[]
}

interface ProjectsGalleryProps {
  showAll?: boolean
  maxProjects?: number
}

export default function ProjectsGallery({ showAll = false, maxProjects = 3 }: ProjectsGalleryProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeStage, setActiveStage] = useState<"antes" | "durante" | "reformado">("reformado")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [lightboxImages, setLightboxImages] = useState<ProjectImage[]>([])

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetch("/api/projects")
        if (response.ok) {
          const projectsData = await response.json()
          setProjects(projectsData)
        } else {
          // Fallback to localStorage if API fails
          const savedProjects = localStorage.getItem("vascol-projects")
          if (savedProjects) {
            const parsed = JSON.parse(savedProjects)
            setProjects(parsed)
          }
        }
      } catch (error) {
        console.error("Error loading projects:", error)
        // Fallback to localStorage
        const savedProjects = localStorage.getItem("vascol-projects")
        if (savedProjects) {
          try {
            const parsed = JSON.parse(savedProjects)
            setProjects(parsed)
          } catch (parseError) {
            console.error("Error parsing saved projects:", parseError)
          }
        }
      }
    }

    loadProjects()
  }, [])

  const displayedProjects = showAll ? projects : projects.slice(0, maxProjects)
  const hasMoreProjects = projects.length > maxProjects

  const openModal = (project: Project) => {
    setSelectedProject(project)
    const availableStages = ["reformado", "durante", "antes"] as const
    const firstAvailableStage = availableStages.find((stage) => project.images.some((img) => img.stage === stage))
    if (firstAvailableStage) {
      setActiveStage(firstAvailableStage)
    }
  }

  const getStageImages = (stage: "antes" | "durante" | "reformado") => {
    return selectedProject?.images.filter((img) => img.stage === stage) || []
  }

  const getAvailableStages = () => {
    if (!selectedProject) return []
    const stages = ["antes", "durante", "reformado"] as const
    return stages.filter((stage) => selectedProject.images.some((img) => img.stage === stage))
  }

  const openLightbox = (images: ProjectImage[], startIndex: number) => {
    setLightboxImages(images)
    setCurrentImageIndex(startIndex)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setCurrentImageIndex(0)
    setLightboxImages([])
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % lightboxImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length)
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!lightboxOpen) return

      if (e.key === "ArrowRight") nextImage()
      if (e.key === "ArrowLeft") prevImage()
      if (e.key === "Escape") closeLightbox()
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [lightboxOpen, lightboxImages.length])

  return (
    <section id="proyectos" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nuestros <span className="text-yellow-500">Proyectos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre algunas de nuestras <strong>reformas integrales</strong> más destacadas en Bilbao y alrededores
          </p>
        </div>

        {showAll ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6">
            {displayedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                onClick={() => openModal(project)}
              >
                <div className="relative">
                  <img
                    src={project.featuredImage || project.images[0]?.url || "/placeholder.svg?height=300&width=400"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {project.featured && (
                    <Badge className="absolute top-4 left-4 bg-yellow-500 text-black font-semibold">Destacado</Badge>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{project.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
              {displayedProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex-none w-80 bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group snap-start"
                  onClick={() => openModal(project)}
                >
                  <div className="relative">
                    <img
                      src={project.featuredImage || project.images[0]?.url || "/placeholder.svg?height=300&width=400"}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {project.featured && (
                      <Badge className="absolute top-4 left-4 bg-yellow-500 text-black font-semibold">Destacado</Badge>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{project.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!showAll && hasMoreProjects && (
          <div className="text-center mt-12">
            <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3">
              <a href="/proyectos" className="inline-flex items-center gap-2">
                Ver Todos los Proyectos
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        )}

        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-gray-900 text-white border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-yellow-500">{selectedProject?.title}</DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                {getAvailableStages().length > 1 && (
                  <div className="flex gap-2">
                    {getAvailableStages().map((stage) => (
                      <Button
                        key={stage}
                        variant={activeStage === stage ? "default" : "outline"}
                        onClick={() => setActiveStage(stage)}
                        className={
                          activeStage === stage
                            ? "bg-yellow-500 text-black hover:bg-yellow-600"
                            : "bg-gray-800 border-gray-600 text-white hover:bg-gray-700 hover:text-white"
                        }
                      >
                        {stage === "antes" && "Antes"}
                        {stage === "durante" && "Durante"}
                        {stage === "reformado" && "Reformado"}
                      </Button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4">
                  {getStageImages(activeStage).map((image, index) => (
                    <img
                      key={image.id}
                      src={image.url || "/placeholder.svg"}
                      alt={image.alt}
                      className="w-full h-64 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => openLightbox(getStageImages(activeStage), index)}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-yellow-500 mb-4">Detalles del Proyecto</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-yellow-500" />
                      <div>
                        <span className="text-gray-400">Ubicación:</span>
                        <span className="ml-2 text-white">{selectedProject?.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-yellow-500" />
                      <div>
                        <span className="text-gray-400">Duración:</span>
                        <span className="ml-2 text-white">{selectedProject?.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Home className="w-5 h-5 text-yellow-500" />
                      <div>
                        <span className="text-gray-400">Área:</span>
                        <span className="ml-2 text-white">{selectedProject?.area}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-yellow-500 mb-4">Descripción</h3>
                  <p className="text-gray-300 leading-relaxed">{selectedProject?.summary}</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {lightboxOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-95 z-[9999] flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center p-4">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {lightboxImages.length > 1 && (
                <button
                  onClick={prevImage}
                  className="absolute left-4 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
              )}

              <div className="max-w-full max-h-full flex items-center justify-center">
                <img
                  src={lightboxImages[currentImageIndex]?.url || "/placeholder.svg"}
                  alt={lightboxImages[currentImageIndex]?.alt}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              </div>

              {lightboxImages.length > 1 && (
                <button
                  onClick={nextImage}
                  className="absolute right-4 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              )}

              {lightboxImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full">
                  {currentImageIndex + 1} / {lightboxImages.length}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
