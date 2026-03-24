import { AdditionalTypeSection, ButtonResponse, cn, ImageResponse } from "@/lib"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Anim from "@/components/global/Anim"
import { Link } from "@/components/anti/link"

export type AtomsBanners3Props = {
  data?: {
    title?: string | null
    description?: string | null
    button?: ButtonResponse
    img?: ImageResponse
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBanners3({
  data,
  className,
  ...props
}: AtomsBanners3Props) {
  if (!data || !data.status) return <></>
  const { title, description, button, img } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="mb-8 grid grid-cols-1 gap-4 py-4 lg:grid-cols-2 lg:gap-6">
          <Anim>
            <h1 className="text-3xl font-medium lg:text-5xl">{title}</h1>
            <div>
              <p className="mb-4">{description}</p>
              {button?.label && button?.link && (
                <Button asChild>
                  <Link href={`${button?.link}`}>{button?.label}</Link>
                </Button>
              )}
            </div>
          </Anim>
        </div>

        <Anim>
          <div className="relative aspect-square lg:aspect-[16/9]">
            {img && (
              <Image
                src={img?.url}
                alt=""
                fill
                className="object-cover object-center"
              />
            )}
          </div>
        </Anim>
      </div>
    </section>
  )
}
