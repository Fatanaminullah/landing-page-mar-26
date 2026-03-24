import { AdditionalTypeSection, ButtonResponse, cn, ImageResponse } from "@/lib"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { Swiper, SwiperSlide } from "swiper/react"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Link } from "@/components/anti/link"

type List = {
  label?: string | null
  title?: string | null
  description?: string | null
  button?: ButtonResponse
  img?: ImageResponse
}

export type AtomsBanners2Props = {
  data?: {
    lists: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBanners2({
  data,
  className,
  ...props
}: AtomsBanners2Props) {
  const { handleNext, handlePrev, index, swiperRef } = useSwiperNav()
  if (!data || !data.status) return <></>
  const { lists } = data

  const activeList = lists[index]

  return (
    <section className={cn(`relative overflow-hidden`, className)} {...props}>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="container relative flex items-center justify-center">
          <div className="relative aspect-square pb-24 pt-10 lg:aspect-auto lg:py-8">
            {activeList && (
              <Anim>
                <p className="mb-2 text-muted">{activeList.label}</p>
                <h2 className="mb-2 text-3xl font-bold lg:text-4xl">
                  {activeList.title}
                </h2>
                <p className="mb-6">{activeList.description}</p>
                {activeList.button?.label && activeList.button?.link && (
                  <Button asChild>
                    <Link href={`${activeList.button?.link}`}>
                      {activeList.button?.label}
                    </Link>
                  </Button>
                )}
              </Anim>
            )}
          </div>

          {lists.length > 0 && (
            <div className="absolute inset-x-0 bottom-10 left-0">
              <div className="container flex items-center justify-between">
                <div className="text-muted">{index + 1} / 3</div>
                <div className="flex items-center gap-4">
                  <Anim>
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Previous slide"
                      className={cn(
                        `cursor-pointer rounded-full border p-3`,
                        index == 0 && `pointer-events-none opacity-50`
                      )}
                      onClick={handlePrev}
                      onKeyDown={(e) =>
                        (e.key === "Enter" || e.key === " ") && handlePrev()
                      }
                    >
                      <ArrowLeft size={18} />
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Next slide"
                      className={cn(
                        `cursor-pointer rounded-full border p-3`,
                        index == lists.length - 1 &&
                          `pointer-events-none opacity-50`
                      )}
                      onClick={handleNext}
                      onKeyDown={(e) =>
                        (e.key === "Enter" || e.key === " ") && handleNext()
                      }
                    >
                      <ArrowRight size={18} />
                    </div>
                  </Anim>
                </div>
              </div>
            </div>
          )}
        </div>
        <div>
          <Swiper
            slidesPerView={1}
            ref={swiperRef}
            className="relative aspect-square"
          >
            {lists.map((item, i) => (
              <SwiperSlide key={i}>
                {item.img?.url && (
                  <Image
                    src={item.img?.url}
                    alt=""
                    fill
                    className="object-cover object-center"
                  />
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
