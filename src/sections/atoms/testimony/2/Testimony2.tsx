import { Star, Zap } from "lucide-react"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

type Testimony = {
  rating?: number | null
  quote?: string | null
  text?: string | null
  avatar?: string | null
  name?: string | null
  position?: string | null
}

export type AtomsTestimony2Props = {
  data?: {
    title?: string | null
    subtitle?: string | null
    text?: string | null
    testimony?: Testimony | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsTestimony2 = ({
  data,
  className,
  ...props
}: AtomsTestimony2Props) => {
  if (!data || !data.status) return <></>
  const { title, subtitle, text, testimony } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container">
        <div className="flex flex-col items-center gap-4">
          <Anim>
            {subtitle && (
              <div className="flex items-center gap-1 text-sm font-semibold">
                <Zap className="h-6 w-auto fill-primary" />
                {subtitle}
              </div>
            )}
            {title && (
              <h2 className="text-center text-3xl font-semibold lg:text-4xl">
                {title}
              </h2>
            )}
            {text && (
              <p className="text-center text-muted-foreground lg:text-lg">
                {text}
              </p>
            )}
          </Anim>
        </div>
        {testimony && (
          <Anim>
            <div className="mx-auto mt-20 max-w-screen-lg rounded-2xl bg-muted p-6 md:p-20">
              <div className="mb-10">
                <div className="mb-6 flex gap-1">
                  {[...Array(testimony.rating || 0)].map((_, index) => (
                    <Star
                      key={index}
                      className="size-5 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
                <q className="text-2xl font-semibold md:text-4xl">
                  {testimony.quote}
                </q>
                <p className="mt-6 text-muted-foreground">{testimony.text}</p>
                <div className="mt-6 flex gap-4">
                  <Avatar className="size-14 rounded-full ring-1 ring-input">
                    <AvatarImage
                      src={testimony.avatar || ""}
                      alt={testimony.name || "avatar"}
                    />
                  </Avatar>
                  <div>
                    <p className="font-medium">{testimony.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimony.position}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Anim>
        )}
      </div>
    </section>
  )
}
