"use client"

import AutoScroll from "embla-carousel-auto-scroll"
import { ChevronRight, Star, Zap } from "lucide-react"
import { useRef } from "react"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

type Testimonial = {
  name: string
  role: string
  avatar: string
  content: string
}

export type AtomsTestimony1Props = {
  data?: {
    title?: string | null
    text?: string | null
    button_label?: string | null
    button_link?: string | null
    list?: Testimonial[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsTestimony1 = ({
  data,
  className,
  ...props
}: AtomsTestimony1Props) => {
  const plugin = useRef(
    AutoScroll({
      startDelay: 500,
      speed: 0.7,
    })
  )

  if (!data || !data.status) return <></>
  const { title, text, button_label, button_link, list } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container flex flex-col items-center gap-4">
        <Anim>
          <div className="flex items-center gap-1 text-sm font-semibold">
            <Zap className="h-6 w-auto fill-primary" />
            Rated 5 stars by 1000+ clients
          </div>
          {title && (
            <h2 className="text-center text-3xl font-semibold lg:text-4xl">
              {title}
            </h2>
          )}
          {text && (
            <p className="text-center text-muted-foreground lg:text-lg">
              {text}
            </p>
          )}
          {button_label && button_link && (
            <a
              href={button_link || "#"}
              className="flex items-center gap-1 font-semibold"
            >
              {button_label}
              <ChevronRight className="mt-0.5 h-4 w-auto" />
            </a>
          )}
        </Anim>
      </div>
      <div className="lg:container">
        <Anim>
          <div className="mt-16 space-y-4">
            <Carousel
              opts={{
                loop: true,
              }}
              plugins={[plugin.current]}
              onMouseLeave={() => plugin.current.play()}
              className="relative before:absolute before:bottom-0 before:left-0 before:top-0 before:z-10 before:w-36 before:bg-gradient-to-r before:from-background before:to-transparent after:absolute after:bottom-0 after:right-0 after:top-0 after:z-10 after:w-36 after:bg-gradient-to-l after:from-background after:to-transparent"
            >
              <CarouselContent>
                {list?.map((item, i) => (
                  <CarouselItem key={i} className="basis-auto">
                    <Card className="max-w-96 select-none p-6">
                      <div className="flex justify-between">
                        <div className="mb-4 flex gap-4">
                          <Avatar className="size-14 rounded-full ring-1 ring-input">
                            <AvatarImage src={item.avatar} alt={item.name} />
                          </Avatar>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.role}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                        </div>
                      </div>
                      <q className="leading-7 text-muted-foreground">
                        {item.content}
                      </q>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </Anim>
      </div>
    </section>
  )
}
