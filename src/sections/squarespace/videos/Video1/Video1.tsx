import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"

export type SectionVideo1Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionVideo1({
  className,
  ...props
}: SectionVideo1Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <Anim className="mx-auto mb-20 max-w-2xl text-center">
            <h2 className="mb-5 text-5xl">Make it stand out</h2>

            <p>
              It all begins with an idea. Maybe you want to launch a business.
              Maybe you want to turn a hobby into something more. Or maybe you
              have a creative project to share with the world. Whatever it is,
              the way you tell your story online can make all the difference.
            </p>
          </Anim>

          <Anim className="mx-auto max-w-4xl">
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
