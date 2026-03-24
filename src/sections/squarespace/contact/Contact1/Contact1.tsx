import { cn } from "@/lib/utils"
import Image from "next/image"
import { Contact1Form } from "../components/Contact1Form"
import { bgDefault } from "@/assets"

export type SectionContact1Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact1({
  className,
  ...props
}: SectionContact1Prop) {
  return (
    <>
      <section
        className={cn(`relative overflow-hidden py-24`, className)}
        {...props}
      >
        <div className="container h-full">
          <div>
            <div className="absolute left-[12%] top-0 aspect-square w-[150px] lg:-top-[150px] lg:w-[250px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute right-0 top-10 aspect-[5/6] w-[125px] lg:-right-[calc(300px/2)] lg:top-[10%] lg:aspect-square lg:w-[300px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute left-0 top-[300px] -z-10 aspect-square w-[100px] lg:-left-[200px] lg:top-1/2 lg:w-[300px] lg:-translate-y-1/2">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-[70%] right-0 -z-10 aspect-[4/6] w-[100px] lg:bottom-0 lg:right-0 lg:aspect-square lg:w-[200px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mx-auto max-w-2xl">
            <h2 className="mb-6 py-32 text-center text-3xl lg:py-0 lg:text-5xl">
              Lets work together
            </h2>

            <Contact1Form />
          </div>
        </div>
      </section>
    </>
  )
}
