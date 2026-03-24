"use client"
import { AdditionalTypeSection, ButtonResponse, cn } from "@/lib"
import { Mail } from "lucide-react"
import { Link } from "@/components/anti/link"
import Anim from "@/components/global/Anim"

type List = {
  title?: string | null
  description?: string | null
  button?: ButtonResponse
}

export type AtomsContact2Props = {
  data?: {
    label?: string | null
    title?: string | null
    description?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsContact2({
  data,
  className,
  ...props
}: AtomsContact2Props) {
  if (!data || !data.status) return <></>
  const { title, label, description, lists } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="mb-14">
          <Anim>
            <span className="text-sm font-semibold">{label}</span>
            <h1 className="mb-3 mt-1 text-balance text-3xl font-semibold md:text-4xl">
              {title}
            </h1>
            <p className="text-lg text-muted-foreground">{description}</p>
          </Anim>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          <Anim>
            {lists?.map((item, i) => (
              <div key={i}>
                <span className="mb-3 flex size-12 flex-col items-center justify-center rounded-full bg-accent">
                  <Mail className="h-6 w-auto" />
                </span>
                <p className="mb-2 text-lg font-semibold">{item.title}</p>
                <div
                  className="mb-3 text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.description || "" }}
                ></div>
                {item?.button?.label && item?.button?.link && (
                  <Link
                    href={`${item.button?.link}`}
                    className="font-semibold hover:underline"
                  >
                    {item.button?.label}
                  </Link>
                )}
              </div>
            ))}
          </Anim>
        </div>
      </div>
    </section>
  )
}
