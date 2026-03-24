"use client"
import useScrollTracker from "@/hooks/useScrollTracker"
import { sendGTMEvent } from "@next/third-parties/google"
import React, { useEffect, useState } from "react"

export default function ScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [scrollMarked, setScrollMarked] = useState<number>(1)
  const { ref, scrollPercentage } = useScrollTracker()

  useEffect(() => {
    if (scrollMarked < scrollPercentage) {
      sendGTMEvent({
        event: "scroll_depth",
        percent_scroll: `${scrollPercentage}`,
      })

      setScrollMarked(scrollPercentage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollPercentage])

  return <div ref={ref}>{children}</div>
}
