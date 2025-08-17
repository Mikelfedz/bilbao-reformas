"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Edit, Plus, X, Upload, Star, FileText } from "lucide-react"
import { uploadImage, deleteImage, uploadMultipleImages } from "@/lib/blob-storage"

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
  budget?: string
  featured: boolean
  summary: string
  featuredImage?: string
  images: ProjectImage[]
  createdAt: string
}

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
  published: boolean
}

const defaultBlogPosts: BlogPost[] = [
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

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [projects, setProjects] = useState<Project[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [showProjectForm, setShowProjectForm] = useState(false)
  const [showPostForm, setShowPostForm] = useState(false)
  const [notification, setNotification] = useState("")
  const [activeStage, setActiveStage] = useState<"antes" | "durante" | "reformado">("antes")
  const [activeTab, setActiveTab] = useState("projects")
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load projects from API
        const projectsResponse = await fetch("/api/projects")
        if (projectsResponse.ok) {
          const projectsData = await projectsResponse.json()
          setProjects(projectsData)
        }

        // Load blog posts from API
        const blogResponse = await fetch("/api/blog-posts")
        if (blogResponse.ok) {
          const blogData = await blogResponse.json()
          setBlogPosts(blogData)
        }
      } catch (error) {
        console.error("Error loading data:", error)
        // Fallback to localStorage if API fails
        const savedProjects = localStorage.getItem("vascol-projects")
        if (savedProjects) {
          setProjects(JSON.parse(savedProjects))
        }

        const savedPosts = localStorage.getItem("vascol-blog-posts")
        if (savedPosts) {
          setBlogPosts(JSON.parse(savedPosts))
        } else {
          setBlogPosts(defaultBlogPosts)
        }
      }
    }

    loadData()
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === "vascol" && password === "reformas2024") {
      setIsAuthenticated(true)
      setNotification("Sesión iniciada correctamente")
      setTimeout(() => setNotification(""), 3000)
    } else {
      setNotification("Credenciales incorrectas")
      setTimeout(() => setNotification(""), 3000)
    }
  }

  const saveProjects = async (updatedProjects: Project[]) => {
    try {
      console.log("[v0] Saving projects to API:", updatedProjects.length, "projects")

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProjects),
      })

      if (response.ok) {
        console.log("[v0] Projects saved successfully to API")
        setProjects(updatedProjects)
        // Keep localStorage as backup
        localStorage.setItem("vascol-projects", JSON.stringify(updatedProjects))

        setTimeout(() => {
          window.location.reload()
        }, 1500)
      } else {
        console.error("[v0] API save failed, status:", response.status)
        throw new Error("Failed to save projects")
      }
    } catch (error) {
      console.error("[v0] Error saving projects to API:", error)
      // Fallback to localStorage
      localStorage.setItem("vascol-projects", JSON.stringify(updatedProjects))
      setProjects(updatedProjects)
      setNotification("Proyectos guardados localmente (sin sincronización)")
      setTimeout(() => setNotification(""), 3000)
    }
  }

  const saveBlogPosts = async (updatedPosts: BlogPost[]) => {
    try {
      console.log("[v0] Saving blog posts to API:", updatedPosts.length, "posts")

      const response = await fetch("/api/blog-posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedPosts),
      })

      if (response.ok) {
        console.log("[v0] Blog posts saved successfully to API")
        setBlogPosts(updatedPosts)
        // Keep localStorage as backup
        localStorage.setItem("vascol-blog-posts", JSON.stringify(updatedPosts))
      } else {
        console.error("[v0] Blog API save failed, status:", response.status)
        throw new Error("Failed to save blog posts")
      }
    } catch (error) {
      console.error("[v0] Error saving blog posts to API:", error)
      // Fallback to localStorage
      localStorage.setItem("vascol-blog-posts", JSON.stringify(updatedPosts))
      setBlogPosts(updatedPosts)
      setNotification("Artículos guardados localmente (sin sincronización)")
      setTimeout(() => setNotification(""), 3000)
    }
  }

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    stage: "antes" | "durante" | "reformado",
  ) => {
    const files = Array.from(e.target.files || [])

    if (files.length > 10) {
      setNotification("Máximo 10 imágenes por sección")
      setTimeout(() => setNotification(""), 3000)
      return
    }

    if (files.length === 0) return

    setUploading(true)
    try {
      const uploadedUrls = await uploadMultipleImages(files)

      const newImages: ProjectImage[] = uploadedUrls.map((url, index) => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        url,
        alt: `${stage} - ${files[index].name}`,
        stage,
      }))

      if (editingProject) {
        setEditingProject({
          ...editingProject,
          images: [...editingProject.images, ...newImages],
        })
        setNotification(
          `${files.length} imagen${files.length > 1 ? "es" : ""} subida${files.length > 1 ? "s" : ""} correctamente`,
        )
        setTimeout(() => setNotification(""), 3000)
      }
    } catch (error) {
      console.error("Error uploading images:", error)
      setNotification("Error al subir las imágenes")
      setTimeout(() => setNotification(""), 3000)
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  const handleFeaturedImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const url = await uploadImage(file)
      if (editingProject) {
        setEditingProject({
          ...editingProject,
          featuredImage: url,
        })
      }
      setNotification("Imagen destacada subida correctamente")
      setTimeout(() => setNotification(""), 3000)
    } catch (error) {
      console.error("Error uploading featured image:", error)
      setNotification("Error al subir la imagen destacada")
      setTimeout(() => setNotification(""), 3000)
    } finally {
      setUploading(false)
    }
  }

  const handleBlogImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const url = await uploadImage(file)
      if (editingPost) {
        setEditingPost({
          ...editingPost,
          featuredImage: url,
        })
      }
      setNotification("Imagen del artículo subida correctamente")
      setTimeout(() => setNotification(""), 3000)
    } catch (error) {
      console.error("Error uploading blog image:", error)
      setNotification("Error al subir la imagen del artículo")
      setTimeout(() => setNotification(""), 3000)
    } finally {
      setUploading(false)
    }
  }

  const createNewProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "",
      description: "",
      location: "",
      duration: "",
      area: "",
      budget: "",
      featured: false,
      summary: "",
      featuredImage: "",
      images: [],
      createdAt: new Date().toISOString(),
    }
    setEditingProject(newProject)
    setShowProjectForm(true)
  }

  const createNewPost = () => {
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: "",
      excerpt: "",
      content: "",
      category: "Consejos",
      author: "Equipo Vascol",
      publishedAt: new Date().toISOString().split("T")[0],
      featuredImage: "",
      tags: [],
      published: false,
    }
    setEditingPost(newPost)
    setShowPostForm(true)
  }

  const saveProject = () => {
    if (!editingProject) return

    if (!editingProject.title || !editingProject.description) {
      setNotification("Título y descripción son obligatorios")
      setTimeout(() => setNotification(""), 3000)
      return
    }

    console.log("[v0] Saving project:", editingProject.title)

    const existingIndex = projects.findIndex((p) => p.id === editingProject.id)
    let updatedProjects

    if (existingIndex >= 0) {
      updatedProjects = [...projects]
      updatedProjects[existingIndex] = editingProject
      console.log("[v0] Updating existing project at index:", existingIndex)
    } else {
      updatedProjects = [...projects, editingProject]
      console.log("[v0] Adding new project, total projects:", updatedProjects.length)
    }

    saveProjects(updatedProjects)
    setShowProjectForm(false)
    setEditingProject(null)
    setNotification("Proyecto guardado correctamente - Recargando página...")
    setTimeout(() => setNotification(""), 3000)
  }

  const saveBlogPost = () => {
    if (!editingPost) return

    if (!editingPost.title || !editingPost.excerpt || !editingPost.content) {
      setNotification("Título, extracto y contenido son obligatorios")
      setTimeout(() => setNotification(""), 3000)
      return
    }

    const existingIndex = blogPosts.findIndex((p) => p.id === editingPost.id)
    let updatedPosts

    if (existingIndex >= 0) {
      updatedPosts = [...blogPosts]
      updatedPosts[existingIndex] = editingPost
    } else {
      updatedPosts = [...blogPosts, editingPost]
    }

    saveBlogPosts(updatedPosts)
    setShowPostForm(false)
    setEditingPost(null)
    setNotification("Artículo guardado correctamente")
    setTimeout(() => setNotification(""), 3000)
  }

  const deleteProject = (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar este proyecto?")) {
      const updatedProjects = projects.filter((p) => p.id !== id)
      saveProjects(updatedProjects)
      setNotification("Proyecto eliminado")
      setTimeout(() => setNotification(""), 3000)
    }
  }

  const deleteBlogPost = (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar este artículo?")) {
      const updatedPosts = blogPosts.filter((p) => p.id !== id)
      saveBlogPosts(updatedPosts)
      setNotification("Artículo eliminado")
      setTimeout(() => setNotification(""), 3000)
    }
  }

  const removeImage = async (imageId: string) => {
    if (!editingProject) return

    const imageToRemove = editingProject.images.find((img) => img.id === imageId)
    if (imageToRemove && imageToRemove.url.includes("blob.vercel-storage.com")) {
      try {
        await deleteImage(imageToRemove.url)
      } catch (error) {
        console.error("Error deleting image from blob:", error)
      }
    }

    setEditingProject({
      ...editingProject,
      images: editingProject.images.filter((img) => img.id !== imageId),
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Card className="w-full max-w-md bg-gray-900 border-yellow-500">
          <CardHeader>
            <CardTitle className="text-yellow-500 text-center">Acceso Administrador</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="text"
                placeholder="Usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black">
                Iniciar Sesión
              </Button>
            </form>
            {notification && <div className="mt-4 p-3 bg-red-900 text-red-100 rounded">{notification}</div>}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="bg-gray-900 border-b border-yellow-500 p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-yellow-500">Panel de Administración - Vascol</h1>
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="border-gray-600 text-white hover:bg-gray-800"
          >
            Cerrar Sesión
          </Button>
        </div>
      </div>

      {notification && (
        <div className="fixed top-4 right-4 z-50 p-4 bg-green-900 text-green-100 rounded shadow-lg">{notification}</div>
      )}

      {uploading && (
        <div className="fixed top-4 left-4 z-50 p-4 bg-blue-900 text-blue-100 rounded shadow-lg">
          Subiendo imágenes...
        </div>
      )}

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800">
            <TabsTrigger value="projects" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black">
              <Star className="w-4 h-4 mr-2" />
              Proyectos
            </TabsTrigger>
            <TabsTrigger value="blog" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black">
              <FileText className="w-4 h-4 mr-2" />
              Blog
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Gestión de Proyectos</h2>
              <Button onClick={createNewProject} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Proyecto
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="bg-gray-900 border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-white flex items-center gap-2">
                        {project.title}
                        {project.featured && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                      </CardTitle>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            setEditingProject(project)
                            setShowProjectForm(true)
                          }}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => deleteProject(project.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {project.featuredImage && (
                      <img
                        src={project.featuredImage || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    <p className="text-gray-300 text-sm mb-2">{project.description}</p>
                    <p className="text-gray-400 text-xs">{project.location}</p>
                    <p className="text-gray-400 text-xs">{project.images.length} imágenes</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="blog" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Gestión del Blog</h2>
              <Button onClick={createNewPost} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Artículo
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Card key={post.id} className="bg-gray-900 border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-white text-sm line-clamp-2">{post.title}</CardTitle>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            setEditingPost(post)
                            setShowPostForm(true)
                          }}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => deleteBlogPost(post.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {post.featuredImage && (
                      <img
                        src={post.featuredImage || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    <p className="text-gray-300 text-xs mb-2 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span className="bg-yellow-500 text-black px-2 py-1 rounded">{post.category}</span>
                      <span className={post.published ? "text-green-400" : "text-red-400"}>
                        {post.published ? "Publicado" : "Borrador"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {showProjectForm && editingProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-yellow-500">
                  {projects.find((p) => p.id === editingProject.id) ? "Editar Proyecto" : "Nuevo Proyecto"}
                </h2>
                <Button
                  onClick={() => {
                    setShowProjectForm(false)
                    setEditingProject(null)
                  }}
                  variant="ghost"
                  size="sm"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Título *</label>
                    <Input
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Nombre del proyecto"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Descripción *</label>
                    <Textarea
                      value={editingProject.description}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Descripción breve del proyecto"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Ubicación</label>
                    <Input
                      value={editingProject.location}
                      onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Ej: Bilbao, Bizkaia"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Duración</label>
                      <Input
                        value={editingProject.duration}
                        onChange={(e) => setEditingProject({ ...editingProject, duration: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="Ej: 3 meses"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Área</label>
                      <Input
                        value={editingProject.area}
                        onChange={(e) => setEditingProject({ ...editingProject, area: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="Ej: 120m²"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Resumen detallado</label>
                    <Textarea
                      value={editingProject.summary}
                      onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Descripción detallada del proyecto realizado"
                      rows={4}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={editingProject.featured}
                      onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                      className="rounded"
                    />
                    <label htmlFor="featured" className="text-sm text-gray-300">
                      Proyecto destacado
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Imagen Destacada</label>
                    <div className="border-2 border-dashed border-gray-600 rounded-lg p-4">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleFeaturedImageUpload}
                        className="bg-gray-800 border-gray-700 text-white mb-2"
                      />
                      {editingProject.featuredImage && (
                        <div className="relative">
                          <img
                            src={editingProject.featuredImage || "/placeholder.svg"}
                            alt="Imagen destacada"
                            className="w-full h-32 object-cover rounded"
                          />
                          <Button
                            size="sm"
                            onClick={() => setEditingProject({ ...editingProject, featuredImage: "" })}
                            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex border-b border-gray-700 mb-4">
                      {(["antes", "durante", "reformado"] as const).map((stage) => (
                        <button
                          key={stage}
                          onClick={() => setActiveStage(stage)}
                          className={`px-4 py-2 font-medium capitalize ${
                            activeStage === stage
                              ? "text-yellow-500 border-b-2 border-yellow-500"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {stage} ({editingProject.images.filter((img) => img.stage === stage).length})
                        </button>
                      ))}
                    </div>

                    <div className="border-2 border-dashed border-gray-600 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Upload className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">Subir imágenes - {activeStage} (máximo 10)</span>
                      </div>
                      <Input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleImageUpload(e, activeStage)}
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {editingProject.images
                        .filter((img) => img.stage === activeStage)
                        .map((image) => (
                          <div key={image.id} className="relative">
                            <img
                              src={image.url || "/placeholder.svg"}
                              alt={image.alt}
                              className="w-full h-24 object-cover rounded"
                            />
                            <Button
                              size="sm"
                              onClick={() => removeImage(image.id)}
                              className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 p-1"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-gray-700">
                <Button
                  onClick={() => {
                    setShowProjectForm(false)
                    setEditingProject(null)
                  }}
                  variant="outline"
                  className="border-gray-600 text-white hover:bg-gray-800"
                >
                  Cancelar
                </Button>
                <Button onClick={saveProject} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  Guardar Proyecto
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPostForm && editingPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-yellow-500">
                  {blogPosts.find((p) => p.id === editingPost.id) ? "Editar Artículo" : "Nuevo Artículo"}
                </h2>
                <Button
                  onClick={() => {
                    setShowPostForm(false)
                    setEditingPost(null)
                  }}
                  variant="ghost"
                  size="sm"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Título *</label>
                    <Input
                      value={editingPost.title}
                      onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Título del artículo"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Extracto *</label>
                    <Textarea
                      value={editingPost.excerpt}
                      onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Resumen breve del artículo"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Categoría</label>
                      <Select
                        value={editingPost.category}
                        onValueChange={(value) => setEditingPost({ ...editingPost, category: value })}
                      >
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="Consejos">Consejos</SelectItem>
                          <SelectItem value="Tendencias">Tendencias</SelectItem>
                          <SelectItem value="Guías">Guías</SelectItem>
                          <SelectItem value="Reformas Específicas">Reformas Específicas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Fecha</label>
                      <Input
                        type="date"
                        value={editingPost.publishedAt}
                        onChange={(e) => setEditingPost({ ...editingPost, publishedAt: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tags (separados por comas)</label>
                    <Input
                      value={editingPost.tags.join(", ")}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          tags: e.target.value
                            .split(",")
                            .map((tag) => tag.trim())
                            .filter((tag) => tag),
                        })
                      }
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="reforma, diseño, cocina"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="published"
                      checked={editingPost.published}
                      onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked })}
                      className="rounded"
                    />
                    <label htmlFor="published" className="text-sm text-gray-300">
                      Publicar artículo
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Imagen Destacada</label>
                    <div className="border-2 border-dashed border-gray-600 rounded-lg p-4">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleBlogImageUpload}
                        className="bg-gray-800 border-gray-700 text-white mb-2"
                      />
                      {editingPost.featuredImage && (
                        <div className="relative">
                          <img
                            src={editingPost.featuredImage || "/placeholder.svg"}
                            alt="Imagen destacada"
                            className="w-full h-32 object-cover rounded"
                          />
                          <Button
                            size="sm"
                            onClick={() => setEditingPost({ ...editingPost, featuredImage: "" })}
                            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Contenido *</label>
                    <Textarea
                      value={editingPost.content}
                      onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Contenido completo del artículo..."
                      rows={12}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-gray-700">
                <Button
                  onClick={() => {
                    setShowPostForm(false)
                    setEditingPost(null)
                  }}
                  variant="outline"
                  className="border-gray-600 text-white hover:bg-gray-800"
                >
                  Cancelar
                </Button>
                <Button onClick={saveBlogPost} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  Guardar Artículo
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
