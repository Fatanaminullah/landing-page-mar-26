import { AdditionalTypeSection, cn } from "@/lib"

type List = {
  title: string
  description: string
}

export type AtomsGeneral2Props = {
  data?: {
    title?: string | null
    lists?: List[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsGeneral2 = ({
  data,
  className,
  ...props
}: AtomsGeneral2Props) => {
  if (!data || !data.status) return <></>
  const { title, lists } = data

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container">
        <div className="mb-10 md:mb-20">
          <h2 className="mb-2 text-center text-3xl font-semibold lg:text-5xl">
            {title}
          </h2>
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {lists?.map((item, i) => (
            <div key={i} className="flex flex-col">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-accent">
                {/* {item.icon} */}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
