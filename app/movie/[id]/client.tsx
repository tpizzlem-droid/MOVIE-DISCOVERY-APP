"use client"

import { MovieDetail } from "@/components/movie-detail"
import type { Movie } from "@/lib/types"

interface MovieDetailClientProps {
  movie: Movie
}

export function MovieDetailClient({ movie }: MovieDetailClientProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <MovieDetail movie={movie} />
    </div>
  )
}
