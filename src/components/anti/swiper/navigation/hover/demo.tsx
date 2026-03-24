"use client"
import { OverlayCard } from "@/components/anti/cards"
import { useRef, useState } from "react"
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react"
import { SwiperHoverNavigation } from "."

export default function SwiperNavigationHoverDemo() {
  const swiperRef = useRef<SwiperRef>(null)
  const [isHovered, setIsHovered] = useState<boolean>(false)

  return (
    <div
      className="container py-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Swiper
        slidesPerView={3}
        spaceBetween={10}
        ref={swiperRef}
        className="relative"
      >
        <SwiperHoverNavigation swiperRef={swiperRef} isHovered={isHovered} />

        {[...Array(5)].map((_, i) => (
          <SwiperSlide key={i}>
            <OverlayCard key={i}>
              <OverlayCard.Image alt="" />
              <OverlayCard.Content
                title="Finansial"
                text="Innovative solutions for banking and finance to enhance security, efficiency, and customer experience."
              ></OverlayCard.Content>
            </OverlayCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
