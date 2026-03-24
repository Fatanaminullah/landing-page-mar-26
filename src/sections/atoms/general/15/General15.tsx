import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs"
import { ChevronRight } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Image from "next/image"
import { AdditionalTypeSection, cn } from "@/lib"

type Feature = {
  id: number
  header: string
  excerpt: string
  icon: React.ReactNode
  title: string
  text: string
  img: string
}

export type AtomsGeneral15Props = {
  data?: {
    list: Feature[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsGeneral15({
  data,
  className,
  ...props
}: AtomsGeneral15Props) {
  if (!data || !data.list || !data.status) return <></>
  const { list } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container">
        <Accordion
          type="multiple"
          className="flex flex-col gap-px overflow-hidden rounded-xl border bg-border lg:hidden"
        >
          {list.map((feature) => (
            <AccordionItem
              key={feature.id}
              value={feature.id.toString()}
              className="border-b-0 bg-muted px-7 py-4 data-[state=open]:bg-background"
            >
              <AccordionTrigger className="group relative items-start text-left hover:no-underline data-[state=active]:bg-background">
                <span className="absolute -left-7 -top-4 bottom-0 h-full w-[3px] bg-primary transition-opacity duration-300 group-data-[state=closed]:opacity-0"></span>
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-1.5">
                    {feature.icon}
                    <span className="text-sm font-medium">
                      {feature.header}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {feature.excerpt}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-7 rounded-xl border bg-muted/50 p-5 data-[state=inactive]:hidden">
                <div>
                  <h2 className="mb-2 font-medium">{feature.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    {feature.text}
                  </p>
                </div>
                <div className="relative aspect-video max-h-[450px] rounded-xl border">
                  <Image
                    src={feature.img}
                    alt="placeholder"
                    className="object-cover"
                    fill
                    sizes="100vw"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Tabs
          defaultValue="1"
          className="hidden grid-cols-3 gap-px overflow-hidden rounded-xl border bg-border lg:grid"
        >
          <TabsList className="flex flex-col gap-px bg-border">
            {list.map((feature) => (
              <TabsTrigger
                key={feature.id}
                value={feature.id.toString()}
                className="group relative flex flex-col gap-2.5 bg-muted px-6 py-9 transition-colors duration-300 data-[state=active]:bg-background xl:py-10"
              >
                <span className="absolute bottom-0 left-0 top-0 h-full w-[3px] bg-primary transition-opacity duration-300 group-data-[state=inactive]:opacity-0"></span>
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {feature.icon}
                    <span className="font-medium">{feature.header}</span>
                  </div>
                  <ChevronRight className="h-auto w-4" />
                </div>
                <p className="text-left text-muted-foreground">
                  {feature.excerpt}
                </p>
              </TabsTrigger>
            ))}
          </TabsList>
          {list.map((feature) => (
            <TabsContent
              value={feature.id.toString()}
              key={feature.id}
              className="col-span-2 flex flex-col gap-7 bg-background p-10 data-[state=inactive]:hidden"
            >
              <div>
                <h2 className="mb-2 text-2xl font-medium">{feature.title}</h2>
                <p className="text-muted-foreground">{feature.text}</p>
              </div>
              <div className="relative aspect-video max-h-[450px] rounded-xl">
                <Image
                  src={feature.img}
                  alt="placeholder"
                  className="object-cover"
                  fill
                  sizes="100vw"
                />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
