import { imgDummyNews } from "@/assets"
import { Timeline, TimelineItem } from "@/components/anti/timeline"
import Anim from "@/components/global/Anim"
import Image, { StaticImageData } from "next/image"
import { AdditionalTypeSection, cn } from "@/lib"

type TimelineItemData = {
  id: number
  text?: string | null
  src?: StaticImageData | string | null
}

export type AtomsTimeline1Props = {
  data?: {
    title?: string | null
    description?: string | null
    items?: TimelineItemData[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsTimeline1({
  data,
  className,
  ...props
}: AtomsTimeline1Props) {
  if (!data || !data.status) return <></>
  const { title, description, items } = data

  return (
    <section className={cn(`py-24`, className)} {...props}>
      <div className="container">
        <div className="mb-8 max-w-lg">
          <Anim>
            {title && (
              <h2 className="mb-2 text-xl font-medium lg:mb-3 lg:text-3xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm lg:text-base">{description}</p>
            )}
          </Anim>
        </div>

        <div>
          <Timeline>
            {items?.map((item) => (
              <TimelineItem key={item.id}>
                <div className="flex items-center gap-4">
                  <div className="relative aspect-square w-48">
                    <Image
                      src={item.src || imgDummyNews}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  {item.text}
                </div>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  )
}
