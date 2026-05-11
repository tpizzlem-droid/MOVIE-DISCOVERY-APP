export type MovieCategory = 
  | "Action" 
  | "Drama" 
  | "Comedy" 
  | "Horror" 
  | "Sci-Fi" 
  | "Romance" 
  | "Thriller" 
  | "Documentary" 
  | "Animation"
  | "Adventure"

export type MovieType = "Feature Film" | "Documentary" | "Short Film"

export type MovieKind = "G" | "PG" | "PG-13" | "R" | "NC-17"

export interface Movie {
  id: string
  title: string
  epilogue: string
  dateReleased: string
  category: MovieCategory
  type: MovieType
  actors: string[]
  trailer: string
  rating: number
  keywords: string[]
  kind: MovieKind
  posterUrl: string
}
