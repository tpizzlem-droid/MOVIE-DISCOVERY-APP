"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"
import { useMovies } from "@/context/movie-context"
import type { MovieCategory } from "@/lib/types"

export function MovieFilters() {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    selectedActor, 
    setSelectedActor,
    categories,
    actors,
    setSearchQuery
  } = useMovies()

  const handleReset = () => {
    setSelectedCategory("All")
    setSelectedActor("All")
    setSearchQuery("")
  }

  const hasActiveFilters = selectedCategory !== "All" || selectedActor !== "All"

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        value={selectedCategory}
        onValueChange={(value) => setSelectedCategory(value as MovieCategory | "All")}
      >
        <SelectTrigger className="w-[160px] bg-input">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All Categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={selectedActor}
        onValueChange={(value) => setSelectedActor(value)}
      >
        <SelectTrigger className="w-[200px] bg-input">
          <SelectValue placeholder="Actor" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All Actors</SelectItem>
          {actors.map((actor) => (
            <SelectItem key={actor} value={actor}>
              {actor}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleReset}
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      )}
    </div>
  )
}
