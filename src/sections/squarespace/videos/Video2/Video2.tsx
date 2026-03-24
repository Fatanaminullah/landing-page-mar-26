import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"

export type SectionVideo2Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionVideo2({ className, ...props }: SectionVideo2Prop) {
  return (
    <>
      <section
        className={cn(`relative overflow-hidden py-10`, className)}
        {...props}
      >
        <div className="container">
          <Anim className="text-center">
            <h2 className="text-8xl lg:leading-tight xl:text-9xl">Make it</h2>
          </Anim>

          <Anim className="relative bottom-6 mx-auto max-w-5xl lg:bottom-20">
            <video className="w-full" controls>
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </Anim>
        </div>
      </section>
    </>
  )
}
