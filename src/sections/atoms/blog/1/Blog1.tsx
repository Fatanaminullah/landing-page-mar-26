import { BoxlessCard } from "@/components/anti/cards"
import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { AdditionalTypeSection, ButtonResponse, cn, ImageResponse } from "@/lib"
import { Link } from "@/components/anti/link"

type List = {
  img?: ImageResponse
  title?: string | null
  text?: string | null
  button?: ButtonResponse
}

export type AtomsBlog1Props = {
  data?: {
    title?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBlog1({ data, className, ...props }: AtomsBlog1Props) {
  if (!data || !data.status) return <></>
  const { title, lists } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container mb-8">
        <div>
          <Anim>
            {title && (
              <h2 className="mb-2 text-2xl font-medium lg:text-4xl">{title}</h2>
            )}
          </Anim>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {lists?.map((item, i) => (
            <BoxlessCard key={i}>
              <BoxlessCard.Image img={item.img?.url} alt="" />
              <BoxlessCard.Content
                title={item.title || ""}
                text={item.text || ""}
              >
                {item.button?.label && item.button?.link && (
                  <Button asChild variant={"link"} className="min-w-0 px-0">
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
