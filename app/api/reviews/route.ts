import { type NextRequest, NextResponse } from "next/server"
import { getGoogleReviews, getRecentGoogleReviews, getAverageRating } from "@/lib/google-reviews"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit")
    const recent = searchParams.get("recent")
    const stats = searchParams.get("stats")

    if (stats === "true") {
      const ratingStats = await getAverageRating()
      return NextResponse.json({ stats: ratingStats })
    }

    let reviews
    if (recent === "true" || limit) {
      const limitNumber = limit ? Number.parseInt(limit) : 6
      reviews = await getRecentGoogleReviews(limitNumber)
    } else {
      reviews = await getGoogleReviews()
    }

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("Error fetching Google reviews:", error)
    return NextResponse.json({ error: "Error fetching reviews" }, { status: 500 })
  }
}
