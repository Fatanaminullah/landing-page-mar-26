import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro2Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro2({
  className,
  ...props
}: SectionIntro2Props) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="flex h-full items-center">
                <div className="max-w-xl">
                  <Anim>
                    <div className="mb-2 text-lg font-medium">
                      Introduce your brand
                    </div>
                    <h2 className="mb-6 text-pretty text-3xl font-semibold lg:text-4xl">
                      Take a minute to write an introduction that is short,
                      sweet, and to the point
                    </h2>

                    <Button>sign up</Button>
                  </Anim>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative aspect-square bg-slate-200 lg:aspect-[8/9]">
                <Image
                  src={bgDefault}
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
