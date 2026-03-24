import Anim from "@/components/global/Anim"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro5Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro5({
  className,
  ...props
}: SectionIntro5Props) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container space-y-4 lg:space-y-10">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-7">
              <div className="mx-auto max-w-xl">
                <Anim className="space-y-5">
                  <h2 className="text-xl lg:text-4xl">What do you do?</h2>
                  <p className="text-sm lg:text-base">
                    Take a minute to write an introduction that is short, sweet,
                    and to the point. If you sell something, use this space to
                    describe it in detail and tell us why we should make a
                    purchase. Tap into your creativity. {`You've`} got this
                  </p>
                </Anim>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Accordion type="single" collapsible className="w-full">
                <Anim>
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Dream it</AccordionTrigger>
                    <AccordionContent>
                      Yes. It adheres to the WAI-ARIA design pattern.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Build it</AccordionTrigger>
                    <AccordionContent>
                      Yes. It comes with default styles that matches the other
                      components&apos; aesthetic.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Grow it</AccordionTrigger>
                    <AccordionContent>
                      Yes. It&apos;s animated by default, but you can disable it
                      if you prefer.
                    </AccordionContent>
                  </AccordionItem>
                </Anim>
              </Accordion>
            </div>
          </div>

          <div className="relative z-10 aspect-[5/4] bg-black lg:aspect-[16/6]">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
