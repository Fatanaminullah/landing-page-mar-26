import { ChevronRight, LayoutTemplate } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { Link } from "@/components/anti/link"

export type AtomsGeneral10Props = {
  data?: {
    title?: string | null
    text?: string | null
    label?: string | null
    button?: ButtonResponse
    img?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral10 = ({
  data,
  className,
  ...props
}: AtomsGeneral10Props) => {
  if (!data || !data.status) {
    return <></>
  }
  const { title, text, img, button, label } = data

  return (
    <section className={cn("mb-32 border-b pt-32", className)} {...props}>
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between text-sm">
          <Anim>
            <div className="flex items-center gap-1 text-muted-foreground">
              <LayoutTemplate className="size-5" />
              {label && <p>{label}</p>}
            </div>
            {button?.label && button?.link && (
              <Link
                className="hover:text-primary hover:underline"
                href={`${button?.link || "#"}`}
              >
                {button?.label}
                <ChevronRight className="ml-2 inline-block size-4" />
              </Link>
            )}
          </Anim>
        </div>
        <Separator className="mb-8 mt-3" />
        <Anim>
          <div className="flex flex-col justify-between gap-6 md:flex-row">
            {title && (
              <h2 className="text-3xl font-medium md:w-1/2">{title}</h2>
            )}
            {text && (
              <p className="leading-7 text-muted-foreground md:w-1/2">{text}</p>
            )}
          </div>
        </Anim>
        {img && (
          <Anim>
            <div className="relative mt-20 aspect-[2/1] max-h-96 w-full rounded-t-lg">
              <Image
                src={img}
                alt="placeholder"
                className="object-cover"
                fill
                sizes="100vw"
              />
            </div>
          </Anim>
        )}
      </div>
    </section>
  )
}
