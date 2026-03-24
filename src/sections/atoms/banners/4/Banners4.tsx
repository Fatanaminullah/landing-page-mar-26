import { AdditionalTypeSection, cn } from "@/lib"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/anti/link"
import Anim from "@/components/global/Anim"

export type AtomsBanners4Props = {
  data?: {
    title?: string | null
    description?: string | null
    // button: ButtonResponse
    button_label?: string | null
    button_link?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBanners4({
  data,
  className,
  ...props
}: AtomsBanners4Props) {
  if (!data || !data.status) return <></>
  const { title, description, button_label, button_link } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="max-w-full overflow-hidden border-y border-border bg-accent pt-10 md:pt-16 lg:pt-20">
        <div className="container relative flex flex-col md:flex-row md:space-x-12">
          <div className="mb-[18rem] md:mb-28 md:w-2/3 lg:shrink-0 xl:mb-20 xl:w-1/2">
            <Anim>
              <h3 className="mb-3 text-4xl font-semibold md:mb-4 md:text-5xl lg:mb-6">
                {title}
              </h3>
              <p className="mb-8 text-muted-foreground lg:text-lg">
                {description}
              </p>
              {button_label && button_link && (
                <Button asChild>
                  <Link href={`${button_link}`}>{button_label}</Link>
                </Button>
              )}
            </Anim>
          </div>
          <div className="absolute bottom-0 right-1/2 mr-6 h-min w-[110%] max-w-md translate-x-1/2 md:-right-36 md:mr-0 md:w-3/4 md:max-w-xl md:translate-x-0 lg:mt-auto xl:relative xl:right-0 xl:h-full xl:w-full xl:max-w-full">
            <div className="relative aspect-[8/5] h-full min-h-[16rem] w-full">
              <div className="md:max-xl:-translate-x-[8%] md:max-xl:translate-y-[16%] absolute right-0 top-0 z-40 flex aspect-[3/5] w-3/5 -translate-x-[24%] translate-y-[24%] -rotate-[30deg] justify-center overflow-clip rounded-3xl bg-background shadow-lg shadow-foreground/20"></div>
              <div className="md:max-xl:-translate-x-[6%] md:max-xl:translate-y-[6%] absolute right-0 top-0 z-40 flex aspect-[3/5] w-3/5 -translate-x-[16%] translate-y-[8%] -rotate-[15deg] justify-center overflow-clip rounded-3xl bg-background shadow-xl shadow-foreground/20"></div>
              <div className="absolute right-0 top-0 z-40 flex aspect-[3/5] w-3/5 items-center justify-center overflow-clip rounded-3xl bg-background shadow-2xl shadow-foreground/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
