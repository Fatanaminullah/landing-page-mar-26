import { ArrowRight } from "lucide-react"
import { AdditionalTypeSection, cn } from "@/lib"

export type AtomsGeneral14Props = {
  data?: {
    teamLeads?: {
      title?: string | null
      text?: string | null
      buttons?: { label: string | null; href: string | null }[]
      features?: { icon: React.ReactNode; text: string | null }[]
    }
    developers?: {
      title?: string | null
      text?: string | null
      buttons?: { label: string | null; href: string | null }[]
      features?: { icon: React.ReactNode; text: string | null }[]
    }
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsGeneral14({
  data,
  className,
  ...props
}: AtomsGeneral14Props) {
  if (!data || !data.status) return <></>
  const { teamLeads, developers } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container">
        <div className="mx-auto grid max-w-screen-xl gap-y-6 lg:grid-cols-2">
          <div className="rounded-md border p-6 md:p-10 lg:rounded-l-md lg:rounded-r-none lg:border-y lg:border-l lg:border-r-0">
            <h2 className="mb-6 text-3xl font-semibold md:text-4xl">
              {teamLeads?.title}
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              {teamLeads?.text}
            </p>
            <div className="flex flex-col gap-4">
              {teamLeads?.buttons?.map((link, i) => (
                <a
                  key={i}
                  href={link.href || "#"}
                  className="flex items-center gap-2 text-lg font-medium"
                >
                  {link.label}
                  <ArrowRight className="h-auto w-4" />
                </a>
              ))}
            </div>
            <div className="mt-10">
              {teamLeads?.features?.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-7 py-6 ${
                    i % 2 === 1 ? "border-y border-dashed border-primary" : ""
                  }`}
                >
                  {feature.icon}
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="dark rounded-md border bg-background p-6 text-primary md:p-10 lg:rounded-l-none lg:rounded-r-md">
            <h2 className="mb-6 text-3xl font-semibold md:text-4xl">
              {developers?.title}
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              {developers?.text}
            </p>
            <div className="flex flex-col gap-4">
              {developers?.buttons?.map((link, i) => (
                <a
                  key={i}
                  href={link.href || "#"}
                  className="flex items-center gap-2 text-lg font-medium"
                >
                  {link.label}
                  <ArrowRight className="h-auto w-4" />
                </a>
              ))}
            </div>
            <div className="mt-10">
              {developers?.features?.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-7 py-6 ${
                    i % 2 === 1 ? "border-y border-dashed border-primary" : ""
                  }`}
                >
                  {feature.icon}
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
