import { imgDummy1 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage1Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage1({ className, ...props }: SectionImage1Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-2 gap-4 xl:gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="relative aspect-[2/3]">
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
