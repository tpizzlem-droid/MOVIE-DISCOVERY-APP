"use client"

import { useState } from "react"
import { Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface TrailerPlayerProps {
  trailerUrl: string
  title: string
}

function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

export function TrailerPlayer({ trailerUrl, title }: TrailerPlayerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const videoId = getYouTubeId(trailerUrl)

  return (
    <>
      <Button 
        onClick={() => setIsOpen(true)}
        className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Play className="h-4 w-4 fill-current" />
        Watch Trailer
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl border-border bg-card p-0">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="text-foreground">{title} - Trailer</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full">
            {videoId ? (
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title={`${title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-b-lg"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted">
                <p className="text-muted-foreground">Trailer not available</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
