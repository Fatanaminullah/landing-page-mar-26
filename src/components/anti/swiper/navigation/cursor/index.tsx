// WORK IN PROGRESS
import { RefObject, useState, MouseEvent, useEffect } from "react"
import { useInView } from "react-intersection-observer"
import { cn } from "@/lib/utils"
import { useCursorStore } from "@/store"
import { SwiperRef } from "swiper/react"
import { Cursor } from "@/components/anti/cursor"

type Prop = {
  swiperRef: RefObject<SwiperRef>
}

export default function SwiperCursorNavigation({ swiperRef }: Prop) {
  const [text, setText] = useState<string>("")
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)
  const { inView, ref } = useInView({
    threshold: [0.5, 1],
  })
  const { setIsHovered } = useCursorStore((state) => state)

  useEffect(() => {
    const currentSwiper = swiperRef.current
    if (!currentSwiper) return

    const updateState = () => {
      if (currentSwiper) {
        setIsBeginning(currentSwiper.swiper.isBeginning)
        setIsEnd(currentSwiper.swiper.isEnd)
      }
    }

    updateState()
    currentSwiper.swiper.on("slideChange", updateState)

    return () => {
      if (currentSwiper) {
        currentSwiper.swiper.off("slideChange", updateState)
      }
    }
  }, [swiperRef])

  const handleMouseOver = (dir: string) => {
    setIsHovered(true)
    setText(dir)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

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

  return (
    <>
      {inView && <Cursor>{text}</Cursor>}

      <div
        ref={ref}
        className={cn(
          `pointer-events-none absolute left-0 top-0 z-10 h-full w-full`
        )}
      >
        {!isBeginning && (
          <div
            role="button"
            tabIndex={0}
            aria-label="Previous slide"
            className="pointer-events-auto absolute left-0 top-0 hidden h-full w-[250px] md:block"
            onMouseOver={() => {
              handleMouseOver("previous")
            }}
            onClick={handlePrev}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                handlePrev(e as unknown as MouseEvent<HTMLDivElement>)
              }
            }}
            onMouseLeave={handleMouseLeave}
          />
        )}

        {!isEnd && (
          <div
            role="button"
            tabIndex={0}
            aria-label="Next slide"
            className="pointer-events-auto absolute -right-10 top-0 hidden h-full w-[250px] md:block"
            onMouseOver={() => {
              handleMouseOver("next")
            }}
            onClick={handleNext}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                handleNext(e as unknown as MouseEvent<HTMLDivElement>)
              }
            }}
            onMouseLeave={handleMouseLeave}
          />
        )}
      </div>
    </>
  )
}
