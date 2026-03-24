import { OverlayCard } from "@/components/anti/cards"
import Anim from "@/components/global/Anim"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn, ImageResponse } from "@/lib"
import { AdditionalTypeSection } from "@/lib"

type List = {
  img?: ImageResponse
  title?: string | null
}

export type AtomsThumbnails6Props = {
  data?: {
    title?: string | null
    text?: string | null
    tabs?: {
      value: string
      label: string
      lists?: List[]
    }[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsThumbnails6({
  data,
  className,
  ...props
}: AtomsThumbnails6Props) {
  if (!data || !data.status) return <></>
  const { title, text, tabs } = data

  return (
    <section className={cn(`py-32`, className)} {...props}>
      <div className="container">
        <div className="mx-auto max-w-lg text-center">
          <Anim>
            {title && (
              <h2 className="mb-2 text-xl font-medium lg:mb-3 lg:text-3xl">
                {title}
              </h2>
            )}
            {text && <p className="mb-8 text-sm lg:text-base">{text}</p>}
          </Anim>
        </div>

        <div>
          {tabs && tabs.length > 0 && (
            <Tabs defaultValue={tabs[0]?.value}>
              <Anim>
                <TabsList className="mx-auto grid w-full max-w-lg grid-cols-4">
                  {tabs.map((tab) => (
                    <TabsTrigger key={tab.value} value={tab.value}>
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Anim>
              {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                  <TabCards posts={tab.lists} />
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </div>
    </section>
  )
}

type TabCardsProps = {
  posts?: List[]
}

function TabCards({ posts }: TabCardsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4">
      <Anim>
        {posts?.map((item, i) => (
          <OverlayCard key={i} className="rounded-none">
            {item.img && <OverlayCard.Image alt="" img={item.img?.url} />}
            <OverlayCard.Content title={item.title || ""}></OverlayCard.Content>
          </OverlayCard>
        ))}
      </Anim>
    </div>
  )
}
