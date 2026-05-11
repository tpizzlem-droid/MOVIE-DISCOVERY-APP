"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Heart, Clock, Calendar, Users, Tag, Film } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { StarRating } from "@/components/star-rating"
import { TrailerPlayer } from "@/components/trailer-player"
import { useMovies } from "@/context/movie-context"
import type { Movie } from "@/lib/types"
import { cn } from "@/lib/utils"

interface MovieDetailProps {
  movie: Movie
}

export function MovieDetail({ movie }: MovieDetailProps) {
  const { toggleLike, toggleWatchLater, isLiked, isWatchLater } = useMovies()
  const liked = isLiked(movie.id)
  const watchLater = isWatchLater(movie.id)

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link href="/">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Movies
        </Button>
      </Link>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-[350px_1fr]">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 350px"
          />
          <Badge 
            variant="secondary" 
            className="absolute left-3 top-3 bg-black/70 text-white backdrop-blur-sm"
          >
            {movie.kind}
          </Badge>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
                {movie.title}
              </h1>
              <StarRating rating={movie.rating} size="lg" />
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="default" className="bg-primary text-primary-foreground">
                {movie.category}
              </Badge>
              <Badge variant="outline">{movie.type}</Badge>
            </div>
          </div>

          {/* Synopsis */}
          <Card className="border-border bg-card/50">
            <CardContent className="p-4">
              <h2 className="mb-2 font-semibold text-foreground">Synopsis</h2>
              <p className="text-muted-foreground">{movie.epilogue}</p>
            </CardContent>
          </Card>

          {/* Info Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border-border bg-card/50">
              <CardContent className="flex items-center gap-3 p-4">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Release Date</p>
                  <p className="font-medium text-foreground">
                    {new Date(movie.dateReleased).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardContent className="flex items-center gap-3 p-4">
                <Film className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium text-foreground">{movie.type}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cast */}
          <Card className="border-border bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-foreground">Cast</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {movie.actors.map((actor) => (
                  <Badge key={actor} variant="secondary">
                    {actor}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Keywords */}
          <Card className="border-border bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-foreground">Keywords</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {movie.keywords.map((keyword) => (
                  <Badge key={keyword} variant="outline" className="text-muted-foreground">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <TrailerPlayer trailerUrl={movie.trailer} title={movie.title} />
            
            <Button
              variant={liked ? "default" : "outline"}
              className={cn(
                "gap-2",
                liked && "bg-red-500 text-white hover:bg-red-600"
              )}
              onClick={() => toggleLike(movie.id)}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
              {liked ? "Liked" : "Like"}
            </Button>
            
            <Button
              variant={watchLater ? "default" : "outline"}
              className="gap-2"
              onClick={() => toggleWatchLater(movie.id)}
            >
              <Clock className={cn("h-4 w-4", watchLater && "fill-current")} />
              {watchLater ? "In Watch List" : "Watch Later"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
