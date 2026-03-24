import { useCallback, useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"

const useScrollTracker = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0)
  const [ref, inView] = useInView({ threshold: 0, triggerOnce: true })

  const handleScroll = useCallback(() => {
    const scrollTop = document.documentElement.scrollTop

    const scrollHeight = document.documentElement.scrollHeight
    const clientHeight = document.documentElement.clientHeight
    const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100
    const percentage = Math.round(scrolled)

    if (percentage >= 0 && percentage < 25) {
      setScrollPercentage(0)
    } else if (percentage >= 25 && percentage < 50) {
      setScrollPercentage(25)
    } else if (percentage >= 50 && percentage < 75) {
      setScrollPercentage(50)
    } else if (percentage >= 75 && percentage < 90) {
      setScrollPercentage(75)
    } else if (percentage >= 90 && percentage < 100) {
      setScrollPercentage(90)
    } else {
      setScrollPercentage(100)
    }
  }, [])

  useEffect(() => {
    if (inView) {
      window.addEventListener("scroll", handleScroll)
    }

    return () => window.removeEventListener("scroll", handleScroll)
  }, [inView, handleScroll])

  return { ref, scrollPercentage, setScrollPercentage }
}

export default useScrollTracker
