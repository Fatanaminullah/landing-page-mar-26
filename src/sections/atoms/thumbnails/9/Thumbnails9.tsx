import { imgDummyNews } from "@/assets"
import { OverlayCard } from "@/components/anti/cards"
import Anim from "@/components/global/Anim"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"
import { cn, ImageResponse } from "@/lib"
import { AdditionalTypeSection } from "@/lib"
import React, { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Navigation } from "swiper/modules"

type ThumbnailPost = {
  img?: ImageResponse
  title?: string | null
  text?: string | null
}

export type AtomsThumbnails9Props = {
  data?: {
    title?: string | null
    text?: string | null
    lists?: ThumbnailPost[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsThumbnails9({
  data,
  className,
  ...props
}: AtomsThumbnails9Props) {
  const { swiperRef } = useSwiperNav()
  const [currentSlide, setCurrentSlide] = useState<number>(0)

  if (!data || !data.status) return <></>
  const { title, text, lists } = data

  return (
    <section
      className={cn(`w-screen overflow-hidden py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="mx-auto max-w-lg text-center">
          <Anim>
            {title && (
              <h2 className="mb-2 text-xl font-medium lg:mb-3 lg:text-3xl">
                {title}
              </h2>
            )}
            {text && <p className="mb-8 text-sm lg:text-base">{text}</p>}
          </Anim>
        </div>

        <Swiper
          modules={[Navigation, EffectCoverflow]}
          ref={swiperRef}
          slidesPerView="auto"
          effect="coverflow"
          spaceBetween={15}
          breakpoints={{
            200: {
              slidesPerView: 1.25,
            },
            768: {
              slidesPerView: 3,
            },
          }}
          coverflowEffect={{
            depth: 100,
            modifier: 1,
            rotate: 0,
            scale: 0.9,
            slideShadows: false,
            stretch: 0,
          }}
          loop={true}
          centeredSlides={true}
          className="mb-10"
          onSlideChange={(slide) => {
            setCurrentSlide(slide.realIndex)
          }}
        >
          {lists?.map((item, i) => (
            <SwiperSlide key={i}>
              <OverlayCard>
                {item.img && (
                  <OverlayCard.Image
                    alt=""
                    img={item.img?.url || imgDummyNews}
                  />
                )}
                <OverlayCard.Content
                  title={item.title || ""}
                  text={item.text || ""}
                ></OverlayCard.Content>
              </OverlayCard>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex items-center justify-center">
          <div className="flex items-center justify-center gap-2 font-light">
            <div>{(currentSlide + 1).toString().padStart(2, "0")}</div>
            <div className="h-[1px] w-[25px] bg-foreground"></div>
            <div>{lists?.length}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
