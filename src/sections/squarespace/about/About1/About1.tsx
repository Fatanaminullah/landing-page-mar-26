import { cn } from "@/lib/utils"

export type SectionAbout1Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout1({ className, ...props }: SectionAbout1Prop) {
  return (
    <>
      <section className={cn(`relative`, className)} {...props}>
        <div className="aspect-square xl:aspect-[16/9]">
          <div className="h-full py-10">
            <div className="flex h-full items-center justify-center">
              <div className="container">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-4">
                  <div className="flex items-center">
                    <h2 className="text-5xl">Make it stand out</h2>
                  </div>
                  <div>
                    <p className="max-w-xl">
                      It all begins with an idea. Maybe you want to launch a
                      business. Maybe you want to turn a hobby into something
                      more. Or maybe you have a creative project to share with
                      the world. Whatever it is, the way you tell your story
                      online can make all the difference.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
