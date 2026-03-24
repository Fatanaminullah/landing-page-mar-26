/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib"
import { AdditionalTypeSection } from "@/lib"

type List = {
  img?: string | null
  label?: string | null
  description?: string | null
  link?: string | null
}

export type AtomsThumbnails10Props = {
  data?: {
    label?: string | null
    title?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsThumbnails10 = ({
  data,
  className,
  ...props
}: AtomsThumbnails10Props) => {
  if (!data || !data.status) return <></>
  const { label, title, lists } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div>
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-20">
            <div className="lg:col-span-3">
              <p className="text-lg text-muted-foreground">{label}</p>
              <h2 className="mt-6 text-4xl lg:text-7xl">{title}</h2>
            </div>
            <div className="lg:col-span-2">
              <div className="mt-10 flex flex-wrap gap-2">
                <Button size="lg">Contact an Advisor</Button>
                <Button size="lg" variant="secondary">
                  Explore Plans
                </Button>
              </div>
            </div>
          </div>
        </div>
        <Separator className="mb-6 mt-24" />
        <div className="container grid gap-8 lg:grid-cols-3">
          {lists?.map((post, index) => (
            <a
              key={index}
              href={post.link || "#"}
              className="group relative grid overflow-hidden sm:grid-cols-2 lg:grid-cols-1"
            >
              <div className="absolute left-0 top-0 z-20 flex w-full justify-between gap-2 p-6 text-background sm:bottom-0 sm:left-1/2 sm:w-1/2 sm:flex-col lg:bottom-auto lg:left-0 lg:w-full lg:flex-row lg:items-center">
                <div>
                  <h3 className="text-lg font-medium">{post.label}</h3>
                  <p>{post.description}</p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-primary sm:self-end lg:size-14 lg:self-auto">
                  <ArrowRight />
                </span>
              </div>
              <img
                src={post.img || ""}
                alt={post.label || "placeholder"}
                className="scale-105 transition-all duration-500 group-hover:scale-[1.1]"
              />
              <div className="z-10 bg-primary"></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
