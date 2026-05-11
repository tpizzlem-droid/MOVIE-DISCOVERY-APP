"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, Clock, Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/star-rating"
import { useMovies } from "@/context/movie-context"
import type { Movie } from "@/lib/types"
import { cn } from "@/lib/utils"

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const { toggleLike, toggleWatchLater, isLiked, isWatchLater } = useMovies()
  const liked = isLiked(movie.id)
  const watchLater = isWatchLater(movie.id)

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <Link href={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
              <Play className="h-6 w-6 fill-current" />
            </div>
          </div>

          {/* Kind badge */}
          <Badge 
            variant="secondary" 
            className="absolute left-2 top-2 bg-black/70 text-white backdrop-blur-sm"
          >
            {movie.kind}
          </Badge>
        </div>
      </Link>

      <CardContent className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/movie/${movie.id}`}>
            <h3 className="line-clamp-1 font-semibold text-foreground transition-colors hover:text-primary">
              {movie.title}
            </h3>
          </Link>
          <StarRating rating={movie.rating} size="sm" />
        </div>

        <div className="flex flex-wrap gap-1">
          <Badge variant="outline" className="text-xs">
            {movie.category}
          </Badge>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            {movie.type}
          </Badge>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {movie.epilogue}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-muted-foreground">
            {new Date(movie.dateReleased).getFullYear()}
          </span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-8 transition-colors",
                liked && "text-red-500 hover:text-red-400"
              )}
              onClick={(e) => {
                e.preventDefault()
                toggleLike(movie.id)
              }}
              aria-label={liked ? "Remove from liked" : "Add to liked"}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-8 transition-colors",
                watchLater && "text-primary hover:text-primary/80"
              )}
              onClick={(e) => {
                e.preventDefault()
                toggleWatchLater(movie.id)
              }}
              aria-label={watchLater ? "Remove from watch later" : "Add to watch later"}
            >
              <Clock className={cn("h-4 w-4", watchLater && "fill-current")} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
