"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image, { StaticImageData } from "next/image"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

type Integration = {
  title: string
  text: string
  img: StaticImageData | string
}

export type AtomsGeneral11Props = {
  data?: {
    title?: string | null
    text?: string | null
    badge?: string | null
    integrations?: Integration[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral11 = ({
  data,
  className,
  ...props
}: AtomsGeneral11Props) => {
  const [activeTabId, setActiveTabId] = useState<number>(0)

  if (!data || !data.status) return <></>
  const { title, text, badge, integrations } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container">
        <div className="mb-16 max-w-xl">
          <Anim>
            {badge && (
              <Badge
                variant="outline"
                className="mb-6 bg-muted text-sm font-normal"
              >
                {badge}
              </Badge>
            )}
            {title && <h1 className="mb-3 text-4xl font-medium">{title}</h1>}
            {text && <p>{text}</p>}
          </Anim>
        </div>
        <Tabs defaultValue="0">
          <TabsList className="mb-10 grid h-full grid-cols-1 gap-8 bg-transparent md:grid-cols-4">
            <Anim>
              {integrations?.map((item, index) => (
                <TabsTrigger
                  key={index}
                  value={index.toString()}
                  className="block cursor-pointer whitespace-normal rounded-lg p-4 md:hover:bg-muted-foreground/5"
                  onClick={() => setActiveTabId(index)}
                >
                  <div className="flex flex-row items-start gap-6 md:flex-col md:items-stretch">
                    <div className="relative flex items-center justify-start">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-solid border-muted-foreground/10 ${activeTabId === index && "md:bg-indigo-600 md:text-white md:shadow-[0px_0px_10px_rgba(0,0,255,0.3),_0px_0px_25px_rgba(0,0,255,0.1)]"}`}
                      >
                        {index + 1}
                      </div>
                      <div className="absolute left-7 hidden h-[2px] w-[calc(100%_+_32px)] bg-muted-foreground/5 md:block" />
                      <div className="absolute left-[13px] top-[26px] block h-full w-[2px] bg-muted-foreground/5 md:hidden" />
                    </div>
                    <div className="text-left">
                      <div
                        className={`text-base font-medium ${activeTabId === index ? "md:text-indigo-600" : "md:text-black"}`}
                      >
                        {item.title}
                      </div>
                      <div className="text-sm">{item.text}</div>
                    </div>
                  </div>
                  <div className="mt-6 block aspect-[1.5] w-full rounded-lg border border-solid border-muted-foreground/25 bg-muted-foreground/20 p-10 md:hidden">
                    <div className="relative h-full w-full">
                      <Image
                        src={item.img}
                        alt={item.title}
                        className="rounded-lg border border-solid border-muted-foreground/25 object-cover"
                        fill
                        sizes="100vw"
                      />
                    </div>
                  </div>
                </TabsTrigger>
              ))}
            </Anim>
          </TabsList>
          <Anim>
            <TabsContent
              value={activeTabId.toString()}
              className="hidden aspect-[1.5] w-full rounded-lg border border-solid border-muted-foreground/15 bg-muted-foreground/10 p-10 md:block"
            >
              <div className="relative h-full w-full">
                <Image
                  src={integrations?.[activeTabId]?.img || ""}
                  alt={integrations?.[activeTabId]?.title || ""}
                  className="rounded-lg border border-solid border-muted-foreground/25 object-cover"
                  fill
                  sizes="100vw"
                />
              </div>
            </TabsContent>
          </Anim>
        </Tabs>
      </div>
    </section>
  )
}
