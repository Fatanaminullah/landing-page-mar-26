"use client"

import React, { useRef, useEffect, Fragment } from "react"
import { gsap } from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import { AnimationType, ANIMATION_CONFIGS } from "@/lib/animations"
import { useGeneralStore } from "@/store"

// Re-export AnimationType for external use
export type { AnimationType }

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

interface AnimProps {
  children: React.ReactNode
  variant?: AnimationType
  duration?: number
  delay?: number
  ease?: string
  fraction?: number
  className?: string
}

export function Anim({
  children,
  variant = "fadeIn",
  duration = 1,
  delay = 0,
  ease = "power2.out",
  fraction = 0.1,
  className = "",
}: AnimProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const loader = useGeneralStore((state) => state.loader)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Get animation configuration
    const config = ANIMATION_CONFIGS[variant] || ANIMATION_CONFIGS.fadeIn

    // Set initial state immediately (keeps element hidden/styled while waiting for splash screen)
    gsap.set(element, config.initialState)

    if (loader !== "end") {
      return
    }

    // Reset any previous animations
    gsap.set(element, { clearProps: "all" })

    // Re-apply initial state because clearProps removed it
    gsap.set(element, config.initialState)

    // Create the animation with ScrollTrigger
    const percent = `${fraction * 100}%`

    const tl = gsap.timeline({
      delay,
      scrollTrigger: {
        trigger: element,
        start: `top bottom-=${percent}`,
        end: "bottom top",
        toggleActions: "play none none none",
      },
    })

    // Use custom timeline if provided, otherwise use standard animation
    if (config.customTimeline) {
      config.customTimeline(element, duration, tl)
    } else {
      tl.to(element, {
        ...config.animationState,
        duration,
        ease: config.ease || ease,
      })
    }

    // Cleanup function
    const scrollTrigger = tl.scrollTrigger

    return () => {
      if (scrollTrigger) {
        scrollTrigger.kill()
      }
      gsap.killTweensOf(element)
    }
  }, [variant, duration, delay, ease, fraction, loader])

  // Get animation configuration for wrapper logic
  const config = ANIMATION_CONFIGS[variant] || ANIMATION_CONFIGS.fadeIn
  const needsOverflowHidden = config.needsOverflowHidden
  const wrapperClassName = needsOverflowHidden ? "h-full overflow-hidden" : ""

  return needsOverflowHidden ? (
    <div className={wrapperClassName}>
      <div ref={elementRef} className={className}>
        {children}
      </div>
    </div>
  ) : (
    <Fragment>
      <div ref={elementRef} className={className}>
        {children}
      </div>
    </Fragment>
  )
}

// Default export for easier importing
export default Anim
