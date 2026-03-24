import { cn } from "@/lib/utils"

export type SectionAbout10Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout10({
  className,
  ...props
}: SectionAbout10Prop) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <h2 className="mb-10 text-3xl lg:mb-20">Make it stand out.</h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p>
                It all begins with an idea. Maybe you want to launch a business.
                Maybe you want to turn a hobby into something more. Or maybe you
                have a creative project to share with the world. Whatever it is,
                the way you tell your story online can make all the difference.
              </p>
            </div>
            <div>
              <p>
                Dont worry about sounding proffesional. Sounds like you. There
                are over 1.5 billion websites out there, but your story is whats
                going to separate this one from the rest. If you read the words
                back and dont hear your own voice in your head, thats a good
                sign you still have more work to do.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
