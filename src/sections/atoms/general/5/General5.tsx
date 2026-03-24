import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

export type AtomsGeneral5Props = {
  data?: {
    title?: string | null
    text?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsGeneral5({
  data,
  className,
  ...props
}: AtomsGeneral5Props) {
  if (!data || !data.status) return <></>
  const { title, text } = data

  return (
    <section className={cn(`py-24`, className)} {...props}>
      <div className="container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="col-span-4">
            {title && (
              <Anim>
                <h2 className="text-2xl font-bold lg:text-4xl">{title}</h2>
              </Anim>
            )}
          </div>
          <div className="col-span-8">
            {text && (
              <Anim delay={100}>
                <div
                  className="text-balance text-sm"
                  dangerouslySetInnerHTML={{ __html: text }}
                ></div>
              </Anim>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
