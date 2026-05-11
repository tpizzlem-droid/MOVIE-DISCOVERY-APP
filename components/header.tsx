"use client"

import Link from "next/link"
import { Film, Heart, Clock } from "lucide-react"
import { useMovies } from "@/context/movie-context"
import { Badge } from "@/components/ui/badge"

export function Header() {
  const { likedMovies, watchLaterMovies } = useMovies()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Film className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">MovieHub</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link 
            href="/?view=liked" 
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Liked</span>
            {likedMovies.size > 0 && (
              <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5">
                {likedMovies.size}
              </Badge>
            )}
          </Link>
          <Link 
            href="/?view=watchlater" 
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Clock className="h-4 w-4" />
            <span className="hidden sm:inline">Watch Later</span>
            {watchLaterMovies.size > 0 && (
              <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5">
                {watchLaterMovies.size}
              </Badge>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}
