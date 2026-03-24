/* eslint-disable @next/next/no-img-element */
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator"
import { AdditionalTypeSection } from "@/lib"

type Testimony = {
  name: string
  position: string
  company: string
  logo: string
  image: string
  quote: string
  stats: {
    value: string
    label: string
    description: string
  }[]
}

export type AtomsTestimony4Props = {
  data?: {
    testimonies: Testimony[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsTestimony4 = ({
  data,
  className,
  ...props
}: AtomsTestimony4Props) => {
  if (!data || !data.status) return <></>
  const { testimonies } = data

  return (
    <section className={`py-32 ${className}`} {...props}>
      <div className="container">
        <div className="relative rounded-2xl bg-muted">
          <Carousel className="static">
            <CarouselContent className="-ml-4">
              {testimonies.map((testimony, index) => (
                <CarouselItem
                  key={index}
                  className="grid grid-cols-1 gap-y-10 pb-14 pl-8 pr-4 pt-4 sm:pt-8 lg:grid-cols-3 lg:gap-10 lg:p-20"
                >
                  <div>
                    <img
                      src={testimony.image}
                      alt={testimony.name}
                      className="mx-auto max-h-80 rounded-xl lg:mx-0 lg:max-h-none"
                    />
                    <div className="mt-4 text-center">
                      <h3 className="font-semibold">{testimony.name}</h3>
                      <p className="text-muted-foreground">
                        {testimony.position}, {testimony.company}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="mb-6 flex items-center justify-center gap-2 lg:mb-8 lg:justify-start">
                      <img
                        src={testimony.logo}
                        alt="logo"
                        className="h-auto w-7 lg:w-11"
                      />
                      <span className="text-xl font-semibold lg:text-3xl">
                        {testimony.company}
                      </span>
                    </div>
                    <p className="text-center text-xl font-semibold lg:text-left lg:text-2xl">
                      {testimony.quote}
                    </p>
                    <Separator className="my-8 lg:my-10" />
                    <div className="grid justify-center gap-10 text-center md:grid-cols-2 lg:justify-start lg:text-left">
                      {testimony.stats.map((stat, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="mb-4 text-4xl font-semibold md:text-6xl">
                            {stat.value}
                          </span>
                          <span className="font-medium">{stat.label}</span>
                          <span className="text-muted-foreground">
                            {stat.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute bottom-6 right-6 z-10 lg:bottom-10 lg:right-10">
              <div className="relative flex items-center gap-4">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
