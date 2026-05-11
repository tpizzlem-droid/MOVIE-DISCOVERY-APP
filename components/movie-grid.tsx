"use client"

import { MovieCard } from "@/components/movie-card"
import type { Movie } from "@/lib/types"
import { Film } from "lucide-react"

interface MovieGridProps {
  movies: Movie[]
  emptyMessage?: string
}

export function MovieGrid({ movies, emptyMessage = "No movies found" }: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <Film className="h-10 w-10 text-muted-foreground" />
        </div>
        <p className="text-lg text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
