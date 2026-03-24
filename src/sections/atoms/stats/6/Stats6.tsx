import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

export type AtomsStats6Props = {
  data?: {
    title?: string | null
    buttonPrimary?: {
      label: string | null
      link: string | null
    }
    buttonSecondary?: {
      label: string | null
      link: string | null
    }
    stats?: {
      value: string
      label: string
    }[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsStats6({ data, className, ...props }: AtomsStats6Props) {
  if (!data || !data.status) return <></>
  const { title, buttonPrimary, buttonSecondary, stats } = data

  return (
    <section className={cn(`bg-accent py-32`, className)} {...props}>
      <div className="container flex flex-col items-start text-left">
        <div className="mb-12 w-full md:mb-16">
          <Anim>
            {title && (
              <h2 className="mb-8 w-full max-w-[24rem] text-pretty text-3xl font-bold sm:text-4xl md:max-w-[30rem] lg:max-w-[37rem] lg:text-5xl">
                {title}
              </h2>
            )}
            <div className="flex flex-col justify-start gap-2 sm:flex-row">
              {buttonPrimary && (
                <Button asChild className="w-full sm:w-auto">
                  <a href={buttonPrimary.link || "#"}>
                    <ArrowRight className="mr-2 size-4" />
                    {buttonPrimary.label}
                  </a>
                </Button>
              )}
              {buttonSecondary && (
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <a href={buttonSecondary.link || "#"}>
                    {buttonSecondary.label}
                  </a>
                </Button>
              )}
            </div>
          </Anim>
        </div>
        <div className="grid w-full grid-cols-2 gap-12 sm:w-fit sm:grid-cols-4 lg:gap-16">
          <Anim>
            {stats?.map((stat, i) => (
              <div key={i} className="w-full">
                <div className="mb-2 text-4xl font-semibold sm:text-4xl lg:text-5xl">
                  {stat.value}
                </div>
                <div className="text-base leading-6 text-muted-foreground lg:text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </Anim>
        </div>
      </div>
    </section>
  )
}
