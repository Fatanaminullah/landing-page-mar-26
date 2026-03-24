import { imgDummy1 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionContact8Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact8({
  className,
  ...props
}: SectionContact8Prop) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <div className="mb-14 text-center">
            <h2 className="text-4xl">Follow our journey</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="relative aspect-square">
              <Image
                src={imgDummy1}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
