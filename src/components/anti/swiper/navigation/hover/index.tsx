"use client"
import { cn } from "@/lib/utils"
import { RefObject, MouseEvent, useEffect, useState } from "react"
import { BsArrowLeft, BsArrowRight } from "react-icons/bs"
import { SwiperRef } from "swiper/react"

type SwiperHoverNavigation = {
  swiperRef: RefObject<SwiperRef | null>
  isHovered?: boolean
}

export function SwiperHoverNavigation({
  swiperRef,
  isHovered = true,
}: SwiperHoverNavigation) {
  const [activeSlide, setActiveSlide] = useState<number>(0)
  const [length, setLength] = useState<number>(0)
  const [slidesPerView, setSlidesPerView] = useState<number>(1)

  const handleNext = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!swiperRef.current) return

    swiperRef.current.swiper.slideNext()
  }

  const handlePrev = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!swiperRef.current) return

    swiperRef.current.swiper.slidePrev()
  }

  useEffect(() => {
    const currentSwiper = swiperRef.current
    if (!currentSwiper) return

    const updateState = () => {
      if (currentSwiper) {
        setActiveSlide(currentSwiper.swiper.realIndex)
        setLength(currentSwiper.swiper.slides.length)
        setSlidesPerView(currentSwiper.swiper.params.slidesPerView as number)
      }
    }

    updateState()
    currentSwiper.swiper.on("slideChange", updateState)
    currentSwiper.swiper.on("init", updateState)

    return () => {
      if (currentSwiper) {
        currentSwiper.swiper.off("slideChange", updateState)
        currentSwiper.swiper.off("init", updateState)
      }
    }
  }, [swiperRef])

  const isEnd =
    Math.floor(Number(length) - Number(slidesPerView)) === activeSlide

  const isBeginning = activeSlide === 0

  return (
    <>
      <div
        className={cn(
          `max-md:hidden pointer-events-none absolute bottom-4 left-0 z-10 w-full transition-opacity duration-150 lg:top-1/2`,
          isHovered ? `opacity-100` : `lg:opacity-0`
        )}
      >
        <div className="container">
          <div className="hidden lg:flex lg:justify-between">
            {!isBeginning ? (
              <div
                role="button"
                tabIndex={0}
                aria-label="Previous slide"
                onClick={handlePrev}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handlePrev(e as unknown as MouseEvent<HTMLDivElement>)
                  }
                }}
                className={cn(
                  `pointer-events-auto cursor-pointer select-none opacity-100 transition-opacity duration-150 hover:opacity-80`
                )}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground">
                  <BsArrowLeft className="text-xl text-background lg:text-4xl" />
                </div>
              </div>
            ) : (
              <>&nbsp;</>
            )}

            {!isEnd ? (
              <div
                role="button"
                tabIndex={0}
                aria-label="Next slide"
                onClick={handleNext}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleNext(e as unknown as MouseEvent<HTMLDivElement>)
                  }
                }}
                className={cn(
                  `pointer-events-auto cursor-pointer select-none opacity-100 transition-opacity duration-150 hover:opacity-80`
                )}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground">
                  <BsArrowRight className="text-xl text-background lg:text-4xl" />
                </div>
              </div>
            ) : (
              <>&nbsp;</>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
