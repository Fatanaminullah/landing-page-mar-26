import { ElevatedCard } from "@/components/anti/cards"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"
import { Swiper, SwiperSlide } from "swiper/react"

type ListItem = {
  position?: string | null
  name?: string | null
  img?: string | null
  text?: string | null
}

export type AtomsThumbnails11Data = {
  label?: string | null
  title?: string | null
  list?: ListItem[]
} & AdditionalTypeSection

type AtomsThumbnails11Props = {
  data?: AtomsThumbnails11Data
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsThumbnails11 = ({
  data,
  className,
  ...props
}: AtomsThumbnails11Props) => {
  if (!data || !data.status) return <></>
  const { list, label, title } = data

  return (
    <section
      className={cn("overflow-hidden pt-10 lg:py-20", className)}
      {...props}
    >
      <div className="container">
        <Anim>
          {label && (
            <p className="mb-2 text-center text-xs font-medium uppercase tracking-widest lg:mb-3 lg:text-sm">
              {label}
            </p>
          )}
          {title && (
            <h2 className="mb-6 text-center text-2xl font-medium lg:mb-12 lg:text-5xl">
              {title}
            </h2>
          )}
        </Anim>
      </div>
      <div className="container !px-0 lg:!px-[60px]">
        <Anim>
          <Swiper
            breakpoints={{
              0: {
                slidesPerView: 1.1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 2,
              },
            }}
            spaceBetween={16}
            className="!overflow-visible !px-4 !pb-20 lg:!px-0 lg:!pb-0"
          >
            {list?.map((item, i) => (
              <SwiperSlide key={i}>
                <ElevatedCard className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-neutral-200 shadow-xl lg:h-auto lg:grid-cols-2">
                  {item.img && (
                    <ElevatedCard.Image
                      img={item.img}
                      alt=""
                      className="aspect-square"
                    />
                  )}
                  <ElevatedCard.Content className="h-[244px] p-5 px-4 py-6">
                    <div className="flex h-full flex-col lg:justify-between">
                      {item.position && (
                        <p className="mb-2 lg:mb-0">{item.position}</p>
                      )}
                      <div>
                        {item.name && (
                          <p className="mb-2 text-xl font-medium">
                            {item.name}
                          </p>
                        )}
                        {item.text && <p>{item.text}</p>}
                      </div>
                    </div>
                  </ElevatedCard.Content>
                </ElevatedCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </Anim>
      </div>
    </section>
  )
}
