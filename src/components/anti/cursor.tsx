// WORK IN PROGRESS
"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useCursorStore } from "@/store/cursor"

type CursorProp = {
  children?: React.ReactNode
}

export function Cursor({ children }: CursorProp) {
  const { isHovered } = useCursorStore((state) => state)
  const mouse = useRef({ x: 0, y: 0 })
  const delayedMouse = useRef({ x: 0, y: 0 })
  const circle = useRef(null)
  const rafId = useRef<number | null>(null)
  const size = isHovered ? 80 : 30

  const lerp = (x: number, y: number, a: number) => x * (1 - a) + y * a

  const manageMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e

    mouse.current = {
      x: clientX,
      y: clientY,
    }
  }

  const animate = () => {
    const { x, y } = delayedMouse.current

    delayedMouse.current = {
      x: lerp(x, mouse.current.x, 0.3),
      y: lerp(y, mouse.current.y, 0.3),
    }

    moveCircle(delayedMouse.current.x, delayedMouse.current.y)

    rafId.current = window.requestAnimationFrame(animate)
  }

  const moveCircle = (x: number, y: number) => {
    gsap.set(circle.current, {
      x,
      y,
      xPercent: -50,
      yPercent: -50,
    })
  }

  useEffect(() => {
    if (!isHovered) return

    animate()
    window.addEventListener("mousemove", manageMouseMove)

    return () => {
      window.removeEventListener("mousemove", manageMouseMove)
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered])

  return (
    <div
      style={{
        backgroundColor: "#FFF",
        width: size,
        height: size,
        transition: `height 0.3s ease-out, width 0.3s ease-out`,
        transform: `translate(-50%, -50%)`,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-10 w-10 items-center justify-center rounded-full bg-white lg:flex"
      ref={circle}
    >
      {children}
    </div>
  )
}
