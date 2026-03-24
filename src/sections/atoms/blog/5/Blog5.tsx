import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { Link } from "@/components/anti/link"
import { OutlineCard } from "@/components/anti/cards"
import { AdditionalTypeSection, ButtonResponse, cn, ImageResponse } from "@/lib"

type BlogPost = {
  date?: string | null
  category?: string | null
  title?: string | null
  description?: string | null
  img?: ImageResponse
}

export type AtomsBlog5Props = {
  data?: {
    title?: string | null
    description?: string | null
    button?: ButtonResponse
    posts?: BlogPost[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBlog5({ data, className, ...props }: AtomsBlog5Props) {
  if (!data || !data.status) return <></>
  const { title, description, button, posts } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="mb-8 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <Anim>
            {title && (
              <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
            )}
            <div className="max-w-md">
              {description && (
                <p className="mb-2 text-sm font-light tracking-wide">
                  {description}
                </p>
              )}

              {button?.label && button?.link && (
                <Button asChild variant="link" size="sm" className="px-0">
                  <Link href={`${button?.link || "#"}`}>{button?.label}</Link>
                </Button>
              )}
            </div>
          </Anim>
        </div>

        <Anim>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {posts?.map((post, i) => (
              <OutlineCard
                key={i}
                className="relative aspect-square rounded-lg bg-white"
              >
                <div className="h-full w-full">
                  <OutlineCard.Image
                    className="absolute inset-0 left-0 top-0 -z-10 aspect-auto rounded-lg"
                    alt=""
                  />

                  <OutlineCard.Content className="h-full p-4">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <p>{post.date}</p>
                          <p className="text-sm">{post.category}</p>
                        </div>

                        <h3 className="text-xl font-bold">{post.title}</h3>
                      </div>

                      <div>
                        <p className="text-sm">{post.description}</p>
                      </div>
                    </div>
                  </OutlineCard.Content>
                </div>
              </OutlineCard>
            ))}
          </div>
        </Anim>
      </div>
    </section>
  )
}
