import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { Link } from "@/components/anti/link"

type List = {
  title?: string | null
  description?: string | null
  date?: string | null
  category?: string | null
  link?: string | null
}

export type AtomsBlog6Props = {
  data?: {
    title?: string | null
    button?: ButtonResponse
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsBlog6 = ({ data, className, ...props }: AtomsBlog6Props) => {
  if (!data || !data.status) return <></>
  const { title, button, lists } = data

  return (
    <section className={cn(`py-20 lg:py-32`, className)} {...props}>
      <div className="container">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-1">
          <Anim>
            <h2 className="text-2xl font-semibold md:text-4xl">{title}</h2>
            {button?.label && button?.link && (
              <Button
                variant="outline"
                className="md:h-10 md:px-4 md:py-2"
                size="sm"
                asChild
              >
                <Link href={`${button?.link}`}>{button?.label}</Link>
              </Button>
            )}
          </Anim>
        </div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <Anim>
            {lists?.map((item, i) => (
              <Link
                key={i}
                href={`${item.link || "#"}`}
                className="flex flex-col gap-2"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  {item.category}
                </span>
                <h3 className="mb-1 text-lg font-semibold">{item.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {item.description}
                </p>
                <span className="text-sm font-medium text-muted-foreground">
                  {item.date}
                </span>
              </Link>
            ))}
          </Anim>
        </div>
      </div>
    </section>
  )
}
