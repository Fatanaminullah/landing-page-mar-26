"use client"
import { useCallback, useEffect, useRef } from "react"
import { useInView } from "react-intersection-observer"

/**
 *
 * @param {*} animation
 * @returns
 *
 * This custom hooks is not ready yet
 */
type variants = "fadeIn"

// if you want tailwind intellisense here, you need to add class attributes on settings first
const animVariants = {
  fadeIn: ["transition-opacity duration-700", "opacity-0", "opacity-100"],
}

export default function useScrollAnim(
  threshold: number[] = [0.25, 0.5, 0.75],
  animation: variants = "fadeIn",
  triggerOnce: boolean = true
) {
  const [ref, inView] = useInView({
    threshold,
    triggerOnce,
  })

  const hasSetRef = useRef(false)
  const initialClass = animVariants[animation][1]

  useEffect(() => {
    if (inView) {
      hasSetRef.current = true
    }
  }, [inView])

  const anim = useCallback(
    (delay: number) => {
      return hasSetRef.current
        ? `${animVariants[animation][0]} ${animVariants[animation][2]} delay-${delay}`
        : initialClass
    },
    [animation, initialClass]
  )

  return { ref, anim, inView }
}
