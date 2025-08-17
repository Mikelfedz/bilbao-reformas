export interface GoogleReview {
  id: string
  author_name: string
  author_url?: string
  language: string
  profile_photo_url: string
  rating: number
  relative_time_description: string
  text: string
  time: number
}

export interface GooglePlaceDetails {
  place_id: string
  name: string
  rating: number
  user_ratings_total: number
  reviews: GoogleReview[]
}

// Simulamos datos de Google Reviews para el ejemplo
// En producción, esto vendría de la Google Places API
const mockGoogleReviews: GoogleReview[] = [
  {
    id: "1",
    author_name: "María González Fernández",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 2 semanas",
    text: "Excelente trabajo en nuestra reforma integral. El equipo de Vascol fue muy profesional, cumplieron todos los plazos y el resultado superó nuestras expectativas. La cocina quedó espectacular y el baño es un sueño. Muy recomendable.",
    time: Date.now() - 14 * 24 * 60 * 60 * 1000, // 2 weeks ago
  },
  {
    id: "2",
    author_name: "Carlos Ruiz Mendoza",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 1 mes",
    text: "Reformaron nuestro piso completo de 90m². El equipo fue muy respetuoso, limpio y organizado. La calidad de los materiales es excepcional y el acabado impecable. Sin duda volveríamos a confiar en ellos.",
    time: Date.now() - 30 * 24 * 60 * 60 * 1000, // 1 month ago
  },
  {
    id: "3",
    author_name: "Ana Martínez López",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 3 semanas",
    text: "Nos ayudaron desde el diseño hasta la entrega final. El presupuesto fue muy detallado y transparente, sin sorpresas. La comunicación fue excelente durante todo el proceso. Totalmente recomendable para reformas en Bilbao.",
    time: Date.now() - 21 * 24 * 60 * 60 * 1000, // 3 weeks ago
  },
  {
    id: "4",
    author_name: "Javier Etxebarria",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 1 semana",
    text: "Reforma de cocina y salón perfecta. Muy profesionales, puntuales y con gran atención al detalle. El resultado final es exactamente lo que queríamos. Precio muy competitivo para la calidad ofrecida.",
    time: Date.now() - 7 * 24 * 60 * 60 * 1000, // 1 week ago
  },
  {
    id: "5",
    author_name: "Lucía Fernández",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 5 días",
    text: "Increíble transformación de nuestro baño principal. El equipo de Vascol demostró gran profesionalidad y experiencia. Materiales de primera calidad y acabados perfectos. ¡Estamos encantados con el resultado!",
    time: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
  },
  {
    id: "6",
    author_name: "Miguel Ángel Rodríguez",
    language: "es",
    profile_photo_url: "/placeholder.svg?height=40&width=40",
    rating: 5,
    relative_time_description: "hace 2 meses",
    text: "Reforma integral de nuestro piso en Deusto. Excelente trabajo, muy organizados y limpios. Cumplieron el cronograma al pie de la letra. La relación calidad-precio es inmejorable. Los recomiendo sin dudarlo.",
    time: Date.now() - 60 * 24 * 60 * 60 * 1000, // 2 months ago
  },
]

export const getGoogleReviews = async (): Promise<GoogleReview[]> => {
  // En producción, aquí harías la llamada a la Google Places API
  // const response = await fetch(`https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews&key=${API_KEY}`)

  // Simulamos un delay de red
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Ordenamos por fecha (más recientes primero)
  return mockGoogleReviews.sort((a, b) => b.time - a.time)
}

export const getRecentGoogleReviews = async (limit = 6): Promise<GoogleReview[]> => {
  const allReviews = await getGoogleReviews()
  return allReviews.slice(0, limit)
}

export const getAverageRating = async (): Promise<{ rating: number; total: number }> => {
  const reviews = await getGoogleReviews()
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0

  return {
    rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
    total: reviews.length,
  }
}
