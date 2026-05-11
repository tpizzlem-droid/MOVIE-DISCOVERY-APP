import Link from "next/link"
import { Film } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
        <Film className="h-12 w-12 text-muted-foreground" />
      </div>
      <h1 className="mb-2 text-3xl font-bold text-foreground">Movie Not Found</h1>
      <p className="mb-6 text-muted-foreground">
        The movie you are looking for does not exist or may have been removed.
      </p>
      <Link href="/">
        <Button>Back to Movies</Button>
      </Link>
    </div>
  )
}
