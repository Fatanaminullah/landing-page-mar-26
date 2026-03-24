"use client"
import { cn } from "@/lib/utils"
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react"

import Image from "next/image"
import { bgDefault2 } from "@/assets"
import { Button } from "@/components/ui/button"
import { useRef, RefObject } from "react"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { SwiperHoverNavigation } from "@/components/anti/swiper/navigation/hover"
import { useHover } from "usehooks-ts"
import Anim from "@/components/global/Anim"

export type SectionIntro6Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro6({ className, ...props }: SectionIntro6Props) {
  const areaRef = useRef<HTMLElement>(null)
  const swiperRef = useRef<SwiperRef>(null)

  const isHover = useHover(areaRef as RefObject<HTMLElement>)

  return (
    <>
      <section
        ref={areaRef}
        className={cn(`relative overflow-hidden`, className)}
        {...props}
      >
        <div className="relative aspect-[4/6] lg:aspect-[16/9]">
          <Swiper
            ref={swiperRef}
            slidesPerView={1}
            className="relative h-full"
            autoplay
            loop
          >
            <SwiperHoverNavigation swiperRef={swiperRef} isHovered={isHover} />

            {[...Array(5)].map((_, i) => (
              <SwiperSlide key={i}>
                <div className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-full">
                  <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-full bg-black/10"></div>

                  <Image
                    src={bgDefault2}
                    alt="bg-default"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="pointer-events-none flex h-full w-full items-center justify-center">
                  <div className="mx-auto max-w-2xl text-center">
                    <Anim className="space-y-6">
                      <h2 className="pointer-events-auto text-2xl font-medium lg:text-5xl">
                        Take a minute to write an introduction that is short,
                        sweet, and to the point.
                      </h2>
                      <div className="pointer-events-auto">
                        <Button>sign up</Button>
                      </div>
                    </Anim>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  )
}
