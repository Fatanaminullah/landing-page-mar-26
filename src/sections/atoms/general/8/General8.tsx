"use client"

import { LucideIcon } from "lucide-react"
import { useEffect, useState } from "react"

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Image, { StaticImageData } from "next/image"
import { AdditionalTypeSection, cn } from "@/lib"

type List = {
  id: string
  title?: string | null
  text?: string | null
  icon?: LucideIcon | string | null
  img?: StaticImageData | string | null
}

export type AtomsGeneral8Props = {
  data?: {
    list: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral8 = ({
  data,
  className,
  ...props
}: AtomsGeneral8Props) => {
  const [selection, setSelection] = useState(0)
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!carouselApi) {
      return
    }
    carouselApi.scrollTo(selection)
  }, [carouselApi, selection])

  useEffect(() => {
    if (!carouselApi) {
      return
    }
    const updateSelection = () => {
      setSelection(carouselApi.selectedScrollSnap())
    }
    carouselApi.on("select", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
    }
  }, [carouselApi])

  if (!data || !data.status) {
    return <></>
  }

  const { list } = data

  return (
    <section className={cn(`py-32`, className)} {...props}>
      <div className="overflow-x-auto">
        <div className="container flex w-fit flex-col-reverse gap-4 md:flex-row md:gap-8 lg:gap-16">
          <ul className="flex flex-row items-start gap-3 md:w-1/2 md:flex-col md:gap-4">
            {list?.map((item, i) => (
              <li
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={item.title ?? `Select option ${i + 1}`}
                aria-pressed={selection === i}
                className="group relative flex w-[min(24rem,80vw)] shrink-0 cursor-pointer transition md:w-full md:overflow-hidden md:rounded-lg md:px-4 md:py-6 md:data-[open]:bg-accent lg:p-6"
                data-open={selection === i ? "true" : undefined}
                onClick={() => setSelection(i)}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && setSelection(i)
                }
              >
                {item.icon && (
                  <item.icon className="mr-3 size-5 shrink-0 lg:mr-6 lg:size-6" />
                )}
                <div>
                  {item.title && (
                    <div className="mb-3 h-5 text-sm font-semibold text-accent-foreground md:text-muted-foreground md:group-hover:text-accent-foreground md:group-data-[open]:text-accent-foreground lg:mb-4 lg:text-lg">
                      {item.title}
                    </div>
                  )}
                  {item.text && (
                    <div className="text-xs text-muted-foreground md:hidden md:text-sm md:group-data-[open]:block lg:text-base">
                      {item.text}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <ul className="flex w-fit gap-3 md:hidden">
            {list?.map((feature) => (
              <li
                key={feature.id}
                className="md:aspect-w-1 md:aspect-h-1 h-[min(24rem,80vw)] w-[min(24rem,80vw)] shrink-0 md:h-auto md:w-full"
              >
                {feature.img && (
                  <div className="relative aspect-square overflow-clip rounded-lg border border-border bg-accent">
                    <Image
                      src={feature.img}
                      alt={feature.title || ""}
                      className="h-full w-full object-cover"
                      fill
                      sizes="100vw"
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="hidden overflow-clip rounded-lg border border-border bg-accent md:block md:w-1/2">
            <Carousel
              setApi={setCarouselApi}
              className="aspect-square h-full w-full [&>div]:h-full"
            >
              <CarouselContent className="mx-0 h-full w-full">
                {list?.map((feature) => (
                  <CarouselItem key={feature.id} className="px-0">
                    {feature.img && (
                      <div className="relative h-full w-full">
                        <Image
                          src={feature.img}
                          alt={feature.title || ""}
                          className="object-cover object-center"
                          fill
                          sizes="100vw"
                        />
                      </div>
                    )}
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  )
}
