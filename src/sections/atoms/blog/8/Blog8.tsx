"use client"
import { cn } from "@/lib/utils"
import { AdditionalTypeSection, ImageResponse } from "@/lib"
import Image from "next/image"

export type AtomsBlog8Props = {
  data: {
    img?: ImageResponse
    title?: string | null
    content?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsBlog8 = ({ data, className, ...props }: AtomsBlog8Props) => {
  if (!data || !data.status) return <></>
  const { img, title, content } = data

  return (
    <section className={cn(`py-20 lg:py-32`, className)} {...props}>
      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-10 aspect-[5/4] w-full overflow-hidden rounded-2xl">
              {img?.url && (
                <Image
                  src={img?.url}
                  alt={img?.alt || "Image Blog"}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </div>
          <div className="lg:col-span-7">
            <h1 className="mb-4 text-2xl font-bold lg:text-3xl">{title}</h1>
            <div
              className="prose max-w-full"
              dangerouslySetInnerHTML={{ __html: content || "" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
