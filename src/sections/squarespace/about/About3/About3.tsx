import { imgDummy1 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout3Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout3({
  className,
  ...props
}: SectionAbout3Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="relative aspect-auto xl:aspect-[16/9]">
          <div className="grid h-full grid-cols-1 lg:grid-cols-2">
            <div className="container h-full">
              <div className="h-full py-10 lg:w-[120%] lg:py-0">
                <div className="flex h-full flex-col justify-center">
                  <p className="mb-4 text-lg">Make it stand out.</p>
                  <div className="w-full">
                    <h2 className="text-3xl lg:text-5xl">
                      It all begins with an idea. Maybe you want to launch a
                      business.
                    </h2>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative -z-10">
              <div className="aspect-square">
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
