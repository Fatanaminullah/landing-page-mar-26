"use client"
import { useEffect } from "react"
import { IntersectionOptions, useInView } from "react-intersection-observer"

export default function useViewDatalayer(
  cb: () => void,
  options: IntersectionOptions | undefined = {
    threshold: 0.5,
    triggerOnce: false,
  }
) {
  const { ref, inView } = useInView(options)

  useEffect(() => {
    if (inView) {
      cb()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return { ref, inView }
}
