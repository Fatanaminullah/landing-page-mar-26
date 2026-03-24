import { Link } from "@/components/anti/link"
import { Button } from "@/components/ui/button"
import { baseMetadata } from "@/lib"
import { Metadata } from "next"

export default function NotFoundPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-background text-foreground">
      <h1 className="mb-2 text-8xl font-bold">404</h1>
      <p className="mb-6 text-2xl font-medium">
        Looks like the page you are looking for cannot be found!
      </p>
      <Button asChild>
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  )
}

export const metadata: Metadata = {
  ...baseMetadata,
  title: "404 - Page Not Found",
  description: "The page you are looking for cannot be found!",
  robots: "noindex, nofollow",
}
