"use client"

import { MoveRight } from "lucide-react"
import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Link } from "@/components/anti/link"
import { AdditionalTypeSection, cn } from "@/lib"

type TabData = {
  id: number
  title: string
  img: string
  text: string
}

export type AtomsGeneral12Props = {
  data?: {
    title?: string | null
    subtitle?: string | null
    buttonLabel?: string | null
    tabs?: TabData[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral12 = ({
  data,
  className,
  ...props
}: AtomsGeneral12Props) => {
  const [activeTabId, setActiveTabId] = useState<number | null>(null)
  const [activeImage, setActiveImage] = useState<string>(
    data?.tabs?.[0]?.img || ""
  )

  if (!data || !data.status) return <></>
  const { title, subtitle, buttonLabel, tabs } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container">
        {subtitle && (
          <span className="text-sm uppercase text-muted-foreground">
            {subtitle}
          </span>
        )}
        {title && (
          <h2 className="mb-5 mt-4 text-3xl font-extrabold">{title}</h2>
        )}
        <div className="mb-20 flex flex-col items-start gap-1 md:flex-row md:items-center md:gap-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-muted-foreground hover:cursor-pointer"
          >
            All blocks examples
            <span className="transform transition-transform duration-300 group-hover:translate-x-2">
              <MoveRight className="size-4" />
            </span>
          </Link>
          <Link
            href="/"
            className="group flex items-center gap-2 text-muted-foreground hover:cursor-pointer"
          >
            All features examples
            <span className="transform transition-transform duration-300 group-hover:translate-x-2">
              <MoveRight className="size-4" />
            </span>
          </Link>
        </div>

        <div className="mb-12 flex w-full items-center justify-between gap-28">
          <div className="w-full md:max-w-[400px]">
            <Accordion type="single" className="w-full" defaultValue="item-1">
              {tabs?.map((tab) => (
                <AccordionItem
                  key={tab.id}
                  value={`item-${tab.id}`}
                  className={`border-b-0 border-t-2 px-2 transition hover:bg-accent ${tab.id === activeTabId && "border-foreground"}`}
                >
                  <AccordionTrigger
                    onClick={() => {
                      setActiveImage(tab.img)
                      setActiveTabId(tab.id)
                    }}
                    className="cursor-pointer py-5 !no-underline transition"
                  >
                    <h6
                      className={`text-xl font-semibold text-muted-foreground ${tab.id === activeTabId ? "text-black" : "text-muted-foreground"}`}
                    >
                      {tab.title}
                    </h6>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="mt-3 text-muted-foreground">{tab.text}</p>
                    <div className="mt-4 md:hidden">
                      <div className="relative h-full max-h-80 w-full rounded-md">
                        <Image
                          src={tab.img}
                          alt="placeholder"
                          className="object-cover"
                          fill
                          sizes="100vw"
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="relative m-auto hidden w-[calc(100%-100px)] max-w-[1266px] overflow-hidden md:block">
            <div className="absolute bottom-0 left-0 right-0 z-[2] h-[100px] bg-[linear-gradient(to_top,white_0%,rgba(255,255,255,0)_100%)]"></div>
            <div className="relative aspect-square max-h-[490px] w-full rounded-md object-cover transition-opacity duration-300">
              <Image
                src={activeImage}
                alt="placeholder"
                className="object-cover"
                fill
                sizes="100vw"
              />
            </div>
          </div>
        </div>

        {buttonLabel && <Button variant="outline">{buttonLabel}</Button>}
      </div>
    </section>
  )
}
