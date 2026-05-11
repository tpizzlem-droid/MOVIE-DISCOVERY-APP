"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { movies as allMovies, categories, getAllActors } from "@/lib/movies"
import type { Movie, MovieCategory } from "@/lib/types"

interface MovieContextType {
  movies: Movie[]
  filteredMovies: Movie[]
  likedMovies: Set<string>
  watchLaterMovies: Set<string>
  searchQuery: string
  selectedCategory: MovieCategory | "All"
  selectedActor: string
  setSearchQuery: (query: string) => void
  setSelectedCategory: (category: MovieCategory | "All") => void
  setSelectedActor: (actor: string) => void
  toggleLike: (movieId: string) => void
  toggleWatchLater: (movieId: string) => void
  isLiked: (movieId: string) => boolean
  isWatchLater: (movieId: string) => boolean
  getLikedMovies: () => Movie[]
  getWatchLaterMovies: () => Movie[]
  categories: readonly string[]
  actors: string[]
  getMovieById: (id: string) => Movie | undefined
}

const MovieContext = createContext<MovieContextType | undefined>(undefined)

const LIKED_STORAGE_KEY = "movie-app-liked"
const WATCH_LATER_STORAGE_KEY = "movie-app-watch-later"

export function MovieProvider({ children }: { children: ReactNode }) {
  const [likedMovies, setLikedMovies] = useState<Set<string>>(new Set())
  const [watchLaterMovies, setWatchLaterMovies] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<MovieCategory | "All">("All")
  const [selectedActor, setSelectedActor] = useState<string>("All")
  const [isHydrated, setIsHydrated] = useState(false)

  const actors = getAllActors()

  // Load from localStorage on mount
  useEffect(() => {
    const storedLiked = localStorage.getItem(LIKED_STORAGE_KEY)
    const storedWatchLater = localStorage.getItem(WATCH_LATER_STORAGE_KEY)
    
    if (storedLiked) {
      setLikedMovies(new Set(JSON.parse(storedLiked)))
    }
    if (storedWatchLater) {
      setWatchLaterMovies(new Set(JSON.parse(storedWatchLater)))
    }
    setIsHydrated(true)
  }, [])

  // Save to localStorage when state changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify([...likedMovies]))
    }
  }, [likedMovies, isHydrated])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(WATCH_LATER_STORAGE_KEY, JSON.stringify([...watchLaterMovies]))
    }
  }, [watchLaterMovies, isHydrated])

  const filteredMovies = allMovies.filter(movie => {
    const matchesSearch = searchQuery === "" || 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.actors.some(actor => actor.toLowerCase().includes(searchQuery.toLowerCase())) ||
      movie.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === "All" || movie.category === selectedCategory
    
    const matchesActor = selectedActor === "All" || 
      movie.actors.some(actor => actor === selectedActor)
    
    return matchesSearch && matchesCategory && matchesActor
  })

  const toggleLike = useCallback((movieId: string) => {
    setLikedMovies(prev => {
      const newSet = new Set(prev)
      if (newSet.has(movieId)) {
        newSet.delete(movieId)
      } else {
        newSet.add(movieId)
      }
      return newSet
    })
  }, [])

  const toggleWatchLater = useCallback((movieId: string) => {
    setWatchLaterMovies(prev => {
      const newSet = new Set(prev)
      if (newSet.has(movieId)) {
        newSet.delete(movieId)
      } else {
        newSet.add(movieId)
      }
      return newSet
    })
  }, [])

  const isLiked = useCallback((movieId: string) => likedMovies.has(movieId), [likedMovies])
  const isWatchLater = useCallback((movieId: string) => watchLaterMovies.has(movieId), [watchLaterMovies])

  const getLikedMovies = useCallback(() => {
    return allMovies.filter(movie => likedMovies.has(movie.id))
  }, [likedMovies])

  const getWatchLaterMovies = useCallback(() => {
    return allMovies.filter(movie => watchLaterMovies.has(movie.id))
  }, [watchLaterMovies])

  const getMovieById = useCallback((id: string) => {
    return allMovies.find(movie => movie.id === id)
  }, [])

  return (
    <MovieContext.Provider
      value={{
        movies: allMovies,
        filteredMovies,
        likedMovies,
        watchLaterMovies,
        searchQuery,
        selectedCategory,
        selectedActor,
        setSearchQuery,
        setSelectedCategory,
        setSelectedActor,
        toggleLike,
        toggleWatchLater,
        isLiked,
        isWatchLater,
        getLikedMovies,
        getWatchLaterMovies,
        categories,
        actors,
        getMovieById,
      }}
    >
      {children}
    </MovieContext.Provider>
  )
}

export function useMovies() {
  const context = useContext(MovieContext)
  if (context === undefined) {
    throw new Error("useMovies must be used within a MovieProvider")
  }
  return context
}
