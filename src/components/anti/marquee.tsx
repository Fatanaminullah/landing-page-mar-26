import { cn } from "@/lib/utils"

export type MarqueeProp = React.HTMLAttributes<HTMLDivElement>

export function Marquee({ children, className, ...props }: MarqueeProp) {
  return (
    <div className={cn(`flex items-center gap-5`, className)} {...props}>
      <div className="animate-marquee whitespace-nowrap">{children}</div>
      <div className="animate-marquee2 absolute whitespace-nowrap">
        {children}
      </div>
    </div>
  )
}
