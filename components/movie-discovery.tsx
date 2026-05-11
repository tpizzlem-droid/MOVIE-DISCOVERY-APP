"use client"

import { useSearchParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MovieSearch } from "@/components/movie-search"
import { MovieFilters } from "@/components/movie-filters"
import { MovieGrid } from "@/components/movie-grid"
import { useMovies } from "@/context/movie-context"
import { Film, Heart, Clock } from "lucide-react"

export function MovieDiscovery() {
  const searchParams = useSearchParams()
  const view = searchParams.get("view") || "all"
  const { filteredMovies, getLikedMovies, getWatchLaterMovies, likedMovies, watchLaterMovies } = useMovies()

  const likedList = getLikedMovies()
  const watchLaterList = getWatchLaterMovies()

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="space-y-4 text-center">
        <h1 className="text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Discover Your Next Favorite Movie
        </h1>
        <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
          Browse through our curated collection of films. Search, filter, and save the movies you love.
        </p>
      </section>

      {/* Search and Filters */}
      <section className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <MovieSearch />
        <MovieFilters />
      </section>

      {/* Tabs */}
      <Tabs defaultValue={view} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3 bg-muted">
          <TabsTrigger value="all" className="gap-2">
            <Film className="h-4 w-4" />
            <span className="hidden sm:inline">All Movies</span>
            <span className="sm:hidden">All</span>
          </TabsTrigger>
          <TabsTrigger value="liked" className="gap-2">
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Liked</span>
            <span className="sm:hidden">Liked</span>
            {likedMovies.size > 0 && (
              <span className="ml-1 text-xs">({likedMovies.size})</span>
            )}
          </TabsTrigger>
          <TabsTrigger value="watchlater" className="gap-2">
            <Clock className="h-4 w-4" />
            <span className="hidden sm:inline">Watch Later</span>
            <span className="sm:hidden">Later</span>
            {watchLaterMovies.size > 0 && (
              <span className="ml-1 text-xs">({watchLaterMovies.size})</span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <MovieGrid 
            movies={filteredMovies} 
            emptyMessage="No movies match your search criteria" 
          />
        </TabsContent>

        <TabsContent value="liked" className="mt-6">
          <MovieGrid 
            movies={likedList} 
            emptyMessage="You haven't liked any movies yet. Start exploring!" 
          />
        </TabsContent>

        <TabsContent value="watchlater" className="mt-6">
          <MovieGrid 
            movies={watchLaterList} 
            emptyMessage="Your watch later list is empty. Add some movies!" 
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
