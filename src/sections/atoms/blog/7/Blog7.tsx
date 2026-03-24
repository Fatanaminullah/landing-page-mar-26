"use client"

import React, { useState } from "react"

import { cn } from "@/lib/utils"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection } from "@/lib"

type List = {
  id: number
  title: string
  description: string
  author: string
  date: string
  category: string
  link: string
}

export type AtomsBlog7Props = {
  data: {
    label?: string | null
    title?: string | null
    text?: string | null
    lists: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsBlog7 = ({ data, className, ...props }: AtomsBlog7Props) => {
  const [selectedCategory, setSelectedCategory] = useState("All Articles")
  if (!data || !data.status) return <></>

  const { label, title, text, lists } = data

  const categories = [
    "All Articles",
    ...Array.from(new Set(lists.map((item) => item.category))),
  ]

  const filteredData =
    selectedCategory === "All Articles"
      ? lists
      : lists.filter((item) => item.category === selectedCategory)

  return (
    <section className={cn(`py-20 lg:py-32`, className)} {...props}>
      <div className="container">
        <div className="flex flex-col items-center gap-6 text-center">
          <Anim>
            <Badge variant="secondary">{label}</Badge>
            {title && (
              <h2 className="text-4xl font-bold lg:text-7xl">{title}</h2>
            )}
            {text && <p className="text-balance lg:text-xl">{text}</p>}
          </Anim>
        </div>
        <div className="mx-auto mt-20 grid max-w-screen-xl grid-cols-1 gap-20 lg:grid-cols-4">
          <div className="hidden flex-col gap-2 lg:flex">
            <Anim>
              {categories.map((category) => (
                <Button
                  variant="ghost"
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "justify-start text-left",
                    selectedCategory === category &&
                      "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {category}
                </Button>
              ))}
            </Anim>
          </div>
          <div className="lg:col-span-3">
            <Anim>
              {filteredData.map((item) => (
                <React.Fragment key={item.id}>
                  <a href={item.link} className="flex flex-col gap-3">
                    <p className="text-sm font-semibold text-muted-foreground">
                      {item.category}
                    </p>
                    <h3 className="text-balance text-2xl font-semibold lg:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                    <div className="mt-3 flex items-center gap-2 text-sm">
                      <span className="font-medium">{item.author}</span>
                      <span className="text-muted-foreground">
                        on {item.date}
                      </span>
                    </div>
                  </a>
                  <Separator className="my-8" />
                </React.Fragment>
              ))}
            </Anim>
          </div>
        </div>
      </div>
    </section>
  )
}
