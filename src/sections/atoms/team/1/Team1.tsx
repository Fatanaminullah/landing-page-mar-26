import { Dribbble, Github, Linkedin } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

type Person = {
  id?: string | null
  name?: string | null
  role?: string | null
  text?: string | null
  avatar?: string | null
}

export type AtomsTeam1Props = {
  data?: {
    title?: string | null
    text?: string | null
    list?: Person[]
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export const AtomsTeam1 = ({ data, className, ...props }: AtomsTeam1Props) => {
  if (!data || !data.status) return <></>
  const { title, text, list } = data

  return (
    <section className={cn("py-32", className)} {...props}>
      <div className="container flex flex-col items-start text-left">
        <Anim>
          {title && (
            <h2 className="my-6 text-pretty text-2xl font-bold lg:text-4xl">
              {title}
            </h2>
          )}
          {text && (
            <p className="mb-8 max-w-3xl text-muted-foreground lg:text-xl">
              {text}
            </p>
          )}
        </Anim>
      </div>
      <div className="container mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-4">
        <Anim>
          {list?.map((item, i) => (
            <div key={i} className="flex flex-col items-start">
              <Avatar className="mb-4 size-20 md:mb-5 lg:size-24">
                <AvatarImage src={item.avatar ?? undefined} />
                <AvatarFallback>{item.name}</AvatarFallback>
              </Avatar>
              <p className="font-medium">{item.name}</p>
              <p className="text-muted-foreground">{item.role}</p>
              <p className="py-3 text-sm text-muted-foreground">{item.text}</p>
              <div className="mt-2 flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github className="size-5 text-muted-foreground" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="size-5 text-muted-foreground" />
                </a>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble profile"
                >
                  <Dribbble className="size-5 text-muted-foreground" />
                </a>
              </div>
            </div>
          ))}
        </Anim>
      </div>
    </section>
  )
}
