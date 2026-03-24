import { imgDummy3 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage2Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage2({ className, ...props }: SectionImage2Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3 xl:gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="relative aspect-square">
                <Image
                  src={imgDummy3}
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
