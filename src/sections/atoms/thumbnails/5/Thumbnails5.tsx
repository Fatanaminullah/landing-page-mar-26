"use client"
import { imgDummyNews } from "@/assets"
import { OverlayCard } from "@/components/anti/cards"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"
import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { ButtonResponse, cn, ImageResponse } from "@/lib"
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { AdditionalTypeSection } from "@/lib"
import { Link } from "@/components/anti/link"

type List = {
  img?: ImageResponse
  title?: string | null
  text?: string | null
  button?: ButtonResponse
}

export type AtomsThumbnails5Props = {
  data?: {
    title?: string | null
    text?: string | null
    button?: ButtonResponse
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsThumbnails5({
  data,
  className,
  ...props
}: AtomsThumbnails5Props) {
  const { handleNext, handlePrev, index, swiperRef } = useSwiperNav()

  if (!data || !data.status) return <></>
  const { title, text, button, lists } = data
  const slidesPerView = 2

  return (
    <section className={cn(`overflow-hidden py-32`, className)} {...props}>
      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="col-span-5 flex flex-col justify-between">
            <div className="lg:pt-10">
              {title && (
                <h2 className="mb-2 text-xl font-medium lg:mb-3 lg:text-3xl">
                  {title}
                </h2>
              )}
              {text && <p className="mb-8 text-sm lg:text-base">{text}</p>}
              {button?.label && button?.link && (
                <Button
                  variant={"link"}
                  className="hover-underline px-0 hover:no-underline"
                  asChild
                >
                  <Link href={`${button?.link}`}>
                    {button?.label} <ChevronRight />
                  </Link>
                </Button>
              )}
            </div>
            <div className="lg:pb-10">
              {lists && lists?.length > 0 && (
                <div className="flex items-center gap-4">
                  <Anim>
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Previous slide"
                      className={cn(
                        `cursor-pointer rounded-full border p-4`,
                        index == 0 && `pointer-events-none opacity-50`
                      )}
                      onClick={handlePrev}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          handlePrev()
                        }
                      }}
                    >
                      <ArrowLeft size={24} />
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Next slide"
                      className={cn(
                        `cursor-pointer rounded-full border p-4`,
                        index == lists?.length - Math.floor(slidesPerView) &&
                          `pointer-events-none opacity-50`
                      )}
                      onClick={handleNext}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          handleNext()
                        }
                      }}
                    >
                      <ArrowRight size={24} />
                    </div>
                  </Anim>
                </div>
              )}
            </div>
          </div>
          <div className="col-span-7">
            <Swiper
              ref={swiperRef}
              slidesPerView="auto"
              breakpoints={{
                200: {
                  slidesPerView: 1.25,
                },

                768: {
                  slidesPerView: slidesPerView,
                },
              }}
              spaceBetween={15}
              className="clip-r !overflow-visible"
            >
              {lists?.map((item, i) => (
                <SwiperSlide key={i}>
                  <OverlayCard className="aspect-[2/3]">
                    <OverlayCard.Image
                      alt=""
                      img={item.img?.url || imgDummyNews}
                    />
                    <OverlayCard.Content
                      title={item.title || ""}
                      text={item.text || ""}
                    ></OverlayCard.Content>
                  </OverlayCard>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  )
}
