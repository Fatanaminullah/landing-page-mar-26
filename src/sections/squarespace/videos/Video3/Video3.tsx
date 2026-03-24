import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"

export type SectionVideo3Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionVideo3({
  className,
  ...props
}: SectionVideo3Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <Anim>
              <h3 className="mb-4 text-4xl">Make it stand out</h3>
              <p>
                It all begins with an idea. Maybe you want to launch a business.
                Maybe you want to turn a hobby into something more. Or maybe you
                have a creative project to share with the world. Whatever it is,
                the way you tell your story online can make all the difference.
              </p>
            </Anim>

            <Anim>
              <div className="relative mx-auto max-w-5xl lg:bottom-20">
                <video className="w-full" controls>
                  <source
                    src="https://www.w3schools.com/html/mov_bbb.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
            </Anim>
          </div>
        </div>
      </section>
    </>
  )
}
