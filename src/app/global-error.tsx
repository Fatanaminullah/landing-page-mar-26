"use client" // Error boundaries must be Client Components

import { Button } from "@/components/ui/button"
import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-background text-foreground">
      <h1 className="mb-2 text-8xl font-bold">Something went wrong!</h1>
      <p className="mb-6 text-2xl font-medium">
        {"We're"} sorry, but an unexpected error has occurred. Please try
        refreshing the page or come back later.
      </p>
      <Button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </Button>
    </div>
  )
}
