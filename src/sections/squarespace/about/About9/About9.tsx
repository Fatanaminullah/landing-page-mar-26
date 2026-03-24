import { cn } from "@/lib/utils"

export type SectionAbout9Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout9({
  className,
  ...props
}: SectionAbout9Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-3xl">
              It all begins with an idea. Maybe you want to launch a business.
              Maybe you want to turn a hobby into something more. Or maybe you
              have a creative project to share with the world. Whatever it is,
              the way you tell your story online can make all the difference.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
