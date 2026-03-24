import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn, ImageResponse } from "@/lib"
import Image from "next/image"

export type AtomsGeneral4Props = {
  data?: {
    reverse?: boolean
    img?: ImageResponse
    title?: string | null
    text?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral4 = ({
  data,
  className,
  ...props
}: AtomsGeneral4Props) => {
  if (!data || !data.status) return <></>
  const { img, title, text, reverse } = data

  return (
    <section className={cn(`py-32`, className)} {...props}>
      <div className="container">
        <div
          className={cn(`lg:flex lg:gap-12`, reverse && `lg:flex-row-reverse`)}
        >
          {img && (
            <div className="lg:w-1/2">
              <Anim>
                <div className="mb-6 md:mb-8 lg:mb-0">
                  <div className="relative aspect-[4/3] w-full rounded-md border-border">
                    <Image
                      src={img?.url}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                  </div>
                </div>
              </Anim>
            </div>
          )}
          <div className="lg:flex lg:w-1/2 lg:items-center">
            <div>
              <Anim>
                {title && (
                  <h3 className="mb-3 text-xl font-semibold md:mb-4 md:text-4xl lg:mb-6">
                    {title}
                  </h3>
                )}
                {text && (
                  <div
                    className="text-muted-foreground lg:text-lg"
                    dangerouslySetInnerHTML={{ __html: text }}
                  ></div>
                )}
              </Anim>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
