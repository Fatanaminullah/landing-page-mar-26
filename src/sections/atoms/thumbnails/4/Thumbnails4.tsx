import { imgDummyNews } from "@/assets"
import { BoxlessCard } from "@/components/anti/cards"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"
import Anim from "@/components/global/Anim"
import { ButtonResponse, cn } from "@/lib"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { AdditionalTypeSection } from "@/lib"
import { StaticImageData } from "next/image"

type List = {
  img?: StaticImageData | string | null
  title?: string | null
  text?: string | null
  button?: ButtonResponse
}

export type AtomsThumbnails4Props = {
  data?: {
    title?: string | null
    text?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsThumbnails4({
  data,
  className,
  ...props
}: AtomsThumbnails4Props) {
  const { handleNext, handlePrev, index, swiperRef } = useSwiperNav()

  if (!data || !data.status) return <></>
  const { title, text, lists } = data
  const slidesPerView = 4

  return (
    <section className={cn(`overflow-hidden py-24`, className)} {...props}>
      <div className="container">
        <div className="mb-2 flex items-center justify-between lg:mb-4">
          <div>
            <Anim>
              {title && (
                <h2 className="mb-2 text-xl font-medium lg:mb-3 lg:text-3xl">
                  {title}
                </h2>
              )}
              {text && <p className="mb-4 text-sm lg:text-base">{text}</p>}
            </Anim>
          </div>
          {lists && (
            <div className="flex items-center gap-4">
              <Anim>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Previous slide"
                  className={cn(
                    `cursor-pointer`,
                    index == 0 && `pointer-events-none opacity-50`
                  )}
                  onClick={handlePrev}
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && handlePrev()
                  }
                >
                  <ArrowLeft />
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Next slide"
                  className={cn(
                    `cursor-pointer`,
                    index == lists?.length - Math.floor(slidesPerView) &&
                      `pointer-events-none opacity-50`
                  )}
                  onClick={handleNext}
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && handleNext()
                  }
                >
                  <ArrowRight />
                </div>
              </Anim>
            </div>
          )}
        </div>

        <div>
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
                <BoxlessCard>
                  <BoxlessCard.Image alt="" img={item.img || imgDummyNews} />
                  <BoxlessCard.Content
                    title={item.title || ""}
                    text={item.text || ""}
                  ></BoxlessCard.Content>
                </BoxlessCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
