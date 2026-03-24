"use client"

import { cn } from "@/lib/utils"
import { useGeneralStore } from "@/store"
import { AnimatePresence, motion } from "framer-motion"
import Image, { StaticImageData } from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
// import { useLenis } from "lenis/react" // Uncomment if using Lenis

type LogoConfig = {
  src: string | StaticImageData
  alt?: string
  className?: string
}

type SplashScreenProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  | "children"
  | "onDrag"
  | "onDragEnd"
  | "onDragStart"
  | "onAnimationStart"
  | "onDragCapture"
  | "onDragEndCapture"
  | "onDragEnter"
  | "onDragEnterCapture"
  | "onDragExit"
  | "onDragExitCapture"
  | "onDragLeave"
  | "onDragLeaveCapture"
  | "onDragOver"
  | "onDragOverCapture"
  | "onDragStartCapture"
  | "onDrop"
  | "onDropCapture"
> & {
  logo?: LogoConfig
  duration?: number
  showOnPaths?: string[]
  children?: React.ReactNode
}

const splashVariants = {
  initial: {
    opacity: 1,
  },
  animate: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut" as const,
      delay: 0.4,
    },
  },
}

const contentVariants = {
  initial: {
    opacity: 0,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
}

export function SplashScreen({
  logo,
  duration = 1000,
  className,
  showOnPaths,
  children,
  ...props
}: SplashScreenProps) {
  const { loader, setLoader } = useGeneralStore((state) => state)
  const pathname = usePathname()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Lenis smooth scroll support (requires lenis package)
  // Uncomment the following lines if your project uses Lenis
  // const lenis = useLenis()
  // useEffect(() => {
  //   if (lenis) {
  //     if (loader !== "end") {
  //       lenis.stop()
  //     } else {
  //       lenis.start()
  //     }
  //   }
  // }, [lenis, loader])

  const shouldShowOnPath = showOnPaths ? showOnPaths.includes(pathname) : true

  useEffect(() => {
    if (!shouldShowOnPath) {
      setLoader("end")
      return
    }

    if (loader === "initial") {
      document.body.style.overflow = "hidden"

      timeoutRef.current = setTimeout(() => {
        setLoader("animate")
      }, 600)
    }

    if (loader === "animate") {
      timeoutRef.current = setTimeout(() => {
        setLoader("exit")
      }, duration)
    }

    if (loader === "exit") {
      const totalExitTime = 900

      timeoutRef.current = setTimeout(() => {
        setLoader("end")
        document.body.style.overflow = "auto"
      }, totalExitTime)
    }

    if (loader === "end") {
      document.body.style.overflow = "auto"
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loader, duration, shouldShowOnPath])

  const isVisible = loader !== "end"
  const isLogoExiting = loader === "exit"

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          className={cn(
            `fixed left-0 top-0 z-50 flex h-screen w-screen items-center justify-center bg-black`,
            className
          )}
          variants={splashVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          {...props}
        >
          <AnimatePresence mode="wait">
            {!isLogoExiting ? (
              <motion.div
                key="logo-content"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {children ? (
                  children
                ) : logo ? (
                  <div
                    className={cn("relative", logo.className || "h-12 w-48")}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt || "Logo"}
                      fill
                      sizes="200px"
                      className="object-contain"
                      priority
                    />
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
