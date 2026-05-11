import { Suspense } from "react"
import { MovieDiscovery } from "@/components/movie-discovery"

function MovieDiscoveryFallback() {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Suspense fallback={<MovieDiscoveryFallback />}>
        <MovieDiscovery />
      </Suspense>
    </div>
  )
}
