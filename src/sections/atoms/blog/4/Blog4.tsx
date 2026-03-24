import { AdditionalTypeSection, cn } from "@/lib"

export type AtomsBlog4Props = {
  data?: {} & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBlog4({ data, className, ...props }: AtomsBlog4Props) {
  if (!data || !data.status) return <></>

  return (
    <section
      className={cn(`relative overflow-hidden py-20 lg:py-32`, className)}
      {...props}
    >
      <div className="container"></div>
    </section>
  )
}
