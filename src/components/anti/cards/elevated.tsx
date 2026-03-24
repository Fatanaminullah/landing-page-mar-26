import { cn } from "@/lib/utils"
import Image from "next/image"
import { CardContentProp, CardProp, CardPropImage } from "./types"
import { bgDefault } from "@/assets"

export type ElevatedCardProp = CardProp & React.HTMLAttributes<HTMLDivElement>

export function ElevatedCard({ children, ...props }: ElevatedCardProp) {
  return (
    <>
      <div
        className={cn(
          `relative overflow-hidden rounded-xl border border-neutral-200 shadow-xl`
        )}
        {...props}
      >
        {children}
      </div>
    </>
  )
}

type ElevatedCardImageProp = CardPropImage &
  React.HTMLAttributes<HTMLDivElement>

function ElevatedCardImage({
  alt,
  img = bgDefault,
  className,
  ...props
}: ElevatedCardImageProp) {
  return (
    <div className={cn(`relative aspect-[16/9]`, className)} {...props}>
      {img && <Image src={img} alt={alt} fill className="object-cover" />}
    </div>
  )
}
ElevatedCard.Image = ElevatedCardImage

export type ElevatedCardContentProp = CardContentProp &
  React.HTMLAttributes<HTMLDivElement>

function ElevatedCardContent({
  label,
  title,
  text,
  headingLevel = "h3",
  children,
}: ElevatedCardContentProp) {
  const HeadingTag = headingLevel

  return (
    <>
      <div className="p-5">
        {label && <div className="text-xs-spacing mb-2">{label}</div>}

        {title && (
          <HeadingTag className="mb-3 text-xl font-bold">{title}</HeadingTag>
        )}
        {text && <p className="mb-4 text-sm">{text}</p>}

        {children}
      </div>
    </>
  )
}

ElevatedCard.Content = ElevatedCardContent
