import { BoxlessCard } from "@/components/anti/cards"
import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { StaticImageData } from "next/image"
import { Link } from "@/components/anti/link"

type List = {
  img?: StaticImageData | string | null
  title?: string | null
  text?: string | null
  button?: ButtonResponse
}

export type AtomsThumbnails1Props = {
  data?: {
    title?: string | null
    text?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsThumbnails1({
  data,
  className,
  ...props
}: AtomsThumbnails1Props) {
  if (!data || !data.status) return <></>
  const { title, text, lists } = data

  return (
    <section className={cn(`py-20 lg:py-32`, className)} {...props}>
      <div className="container mb-8">
        <div>
          <Anim>
            {title && (
              <h2 className="mb-2 text-2xl font-medium lg:text-4xl">{title}</h2>
            )}
            {text && <p className="text-sm lg:text-base">{text}</p>}
          </Anim>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {lists?.map((item, i) => (
            <BoxlessCard key={i}>
              <BoxlessCard.Image img={item.img} alt="" />
              <BoxlessCard.Content
                title={item.title || ""}
                text={item.text || ""}
              >
                {item.button?.label && item.button?.link && (
                  <Button asChild variant={"link"} className="px-0">
                    <Link href={`${item.button?.link || "#"}`}>
                      {item.button?.label}
                    </Link>
                  </Button>
                )}
              </BoxlessCard.Content>
            </BoxlessCard>
          ))}
        </div>
      </div>
    </section>
  )
}
