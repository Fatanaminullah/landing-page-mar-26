import { cn } from "@/lib/utils"

export type SectionAbout2Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout2({ className, ...props }: SectionAbout2Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="col-span-3">
              <h3 className="mb-4 lg:text-2xl">Make it stand out</h3>
            </div>
            <div className="col-span-9">
              <p className="max-w-3xl text-3xl">
                It all begins with an idea. Maybe you want to launch a business.
                Maybe you want to turn a hobby into something more. Or maybe you
                have a creative project to share with the world. Whatever it is,
                the way you tell your story online can make all the difference.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
