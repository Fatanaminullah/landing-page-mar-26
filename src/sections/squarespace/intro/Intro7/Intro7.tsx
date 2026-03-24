import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro7Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro7({
  className,
  ...props
}: SectionIntro7Props) {
  return (
    <>
      <section className={cn(`relative overflow-hidden`, className)} {...props}>
        <div className="pointer-events-none -z-10 aspect-square w-full lg:aspect-[16/9]">
          <div className="absolute left-0 top-[27%] h-full w-full lg:top-[33%]">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="absolute left-0 top-0 w-full py-10">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <Anim>
                <div className="mb-3">Make it stand out.</div>
                <h2 className="mb-10 text-2xl font-medium uppercase lg:text-6xl">
                  introduce your brand
                </h2>
                <Button>make it</Button>
              </Anim>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
