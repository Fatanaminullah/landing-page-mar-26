"use client"
import { AB_TESTING_ENABLED, getUserIdentifier } from "@/lib"
import React from "react"

export default function AbTestingProvider({
  children,
}: {
  children: React.ReactNode
}) {
  React.useEffect(() => {
    if (AB_TESTING_ENABLED) {
      getUserIdentifier()
    } else {
      // clear cookie if there is no AB testing
      document.cookie = "_ab=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    }
  }, [])

  return <>{children}</>
}
