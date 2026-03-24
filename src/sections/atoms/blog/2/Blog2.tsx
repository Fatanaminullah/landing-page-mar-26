import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { OverlayCard } from "@/components/anti/cards"
import { imgDummy1 } from "@/assets"
import { Link } from "@/components/anti/link"
import { ArrowUpRight } from "lucide-react"
import Anim from "@/components/global/Anim"

type List = {
  label?: string | null
  title?: string | null
  button?: ButtonResponse
  img?: {
    src?: string | null
    alt?: string | null
  } | null
}

export type AtomsBlog2Props = {
  data?: {
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBlog2({ data, className, ...props }: AtomsBlog2Props) {
  if (!data || !data.status) return <></>
  const { lists } = data

  const featuredList = lists?.[0]
  const otherLists = lists?.slice(1)

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="relative aspect-square">
            {featuredList && (
              <Anim>
                <OverlayCard className="aspect-square cursor-default">
                  <OverlayCard.Image alt="" img={imgDummy1} />
                  <OverlayCard.Content
                    label={featuredList?.label || ""}
                    title={featuredList?.title || ""}
                  >
                    {featuredList?.button?.label &&
                      featuredList?.button?.link && (
                        <Link
                          href={`${featuredList.button?.link}`}
                          className="relative flex items-center gap-1"
                        >
                          {featuredList.button?.label}
                          <ArrowUpRight />
                        </Link>
                      )}
                  </OverlayCard.Content>
                </OverlayCard>
              </Anim>
            )}
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full space-y-3">
              <Anim>
                {otherLists?.map((item, i) => (
                  <div key={i} className="border-b border-muted/30 py-3">
                    <p className="text-sm text-muted">{item.label}</p>
                    <h3 className="mb-2 line-clamp-1 text-2xl">{item.title}</h3>
                    {item?.button?.label && item?.button?.link && (
                      <Link
                        href={`${item?.button?.link}`}
                        className="relative flex items-center gap-1"
                      >
                        {item?.button?.label}
                        <ArrowUpRight size={20} />
                      </Link>
                    )}
                  </div>
                ))}
              </Anim>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
