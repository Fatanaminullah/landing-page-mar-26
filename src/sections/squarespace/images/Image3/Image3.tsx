import { imgDummy1, imgDummy2, imgDummy3 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage3Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage3({
  className,
  ...props
}: SectionImage3Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-8">
            <div className="grid gap-4">
              <div>
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy2}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy3}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
            </div>
            <div className="grid gap-4">
              <div>
                <Image
                  src={imgDummy2}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy3}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
            </div>
            <div className="grid gap-4">
              <div>
                <Image
                  src={imgDummy3}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy2}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
            </div>
            <div className="grid gap-4">
              <div>
                <Image
                  src={imgDummy2}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy3}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
              <div>
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  className="h-auto max-w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
