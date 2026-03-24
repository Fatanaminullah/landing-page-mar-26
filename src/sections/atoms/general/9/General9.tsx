import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"
import Image, { StaticImageData } from "next/image"

type List = {
  img?: StaticImageData | string | null
  title?: string | null
  text?: string | null
}

export type AtomsGeneral9Props = {
  data?: {
    list: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral9 = ({
  data,
  className,
  ...props
}: AtomsGeneral9Props) => {
  if (!data || !data.status) {
    return <></>
  }

  return (
    <section className={cn(`py-32`, className)} {...props}>
      <div className="container">
        <Anim>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
            {data.list?.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col justify-between rounded-lg bg-accent ${[0, 3].includes(index) ? "md:col-span-2" : "md:col-span-3"}`}
              >
                {item.img && (
                  <div className="relative aspect-video h-full max-h-72 w-full">
                    <Image
                      src={item.img}
                      alt={item.title || ""}
                      className="object-cover"
                      fill
                      sizes="100vw"
                    />
                  </div>
                )}
                <div className="p-6">
                  {item.title && (
                    <p className="mb-3 text-lg font-semibold">{item.title}</p>
                  )}
                  {item.text && (
                    <p className="text-muted-foreground">{item.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Anim>
      </div>
    </section>
  )
}
