import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { ChevronRight } from "lucide-react"
import { Link } from "@/components/anti/link"

type List = {
  title?: string | null
  text?: string | null
  icon?: React.ReactNode
  button?: ButtonResponse
}

export type AtomsGeneral3Props = {
  data?: {
    title?: string | null
    list?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral3 = ({
  data,
  className,
  ...props
}: AtomsGeneral3Props) => {
  if (!data || !data.status) return <></>
  const { title, list } = data

  return (
    <section
      className={cn(
        `relative py-32 before:absolute before:inset-0 before:bg-primary/10 before:[mask-image:url(/images/block/waves.svg)] before:[mask-repeat:repeat] before:[mask-size:_64px_32px]`,
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent to-background"></div>
      <div className="container relative">
        {title && (
          <h2 className="mb-8 max-w-screen-sm text-balance text-2xl font-semibold lg:text-4xl">
            {title}
          </h2>
        )}

        <div className="z-30 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list?.map((item, i) => (
            <div
              key={i}
              className="flex flex-col gap-10 rounded-lg border bg-background p-8"
            >
              <div>
                {item.icon}

                {item.title && (
                  <h3 className="mb-2 mt-6 font-medium">{item.title}</h3>
                )}
                {item.text && (
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                )}
              </div>

              {item.button?.link && item.button?.label && (
                <Link
                  href={item.button?.link || "#"}
                  className="flex items-center gap-2 text-sm font-medium"
                >
                  {item.button?.label}
                  <ChevronRight className="w-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
