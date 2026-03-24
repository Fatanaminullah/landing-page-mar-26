import { cn } from "@/lib/utils"
import Image from "next/image"
import { CardContentProp, CardProp, CardPropImage } from "./types"
import { bgDefault } from "@/assets"

export type OverlayCardProp = CardProp & React.HTMLAttributes<HTMLDivElement>

export function OverlayCard({
  children,
  className,
  ...props
}: OverlayCardProp) {
  return (
    <>
      <div
        className={cn(
          `dark group relative aspect-[2/3] cursor-pointer overflow-hidden rounded-xl border border-neutral-200`,
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  )
}

type OverlayCardImageProp = CardPropImage & React.HTMLAttributes<HTMLDivElement>

function OverlayCardImage({
  alt,
  img = bgDefault,
  className,
  ...props
}: OverlayCardImageProp) {
  return (
    <div className={cn(`relative h-full w-full`, className)} {...props}>
      {img && <Image src={img} alt={alt} fill className="object-cover" />}
    </div>
  )
}
OverlayCard.Image = OverlayCardImage

export type OverlayCardContentProp = CardContentProp &
  React.HTMLAttributes<HTMLDivElement>

function OverlayCardContent({
  label,
  title,
  text,
  children,
  className,
  headingLevel = "h3",
  ...props
}: OverlayCardContentProp) {
  const HeadingTag = headingLevel

  return (
    <>
      <div
        className={cn(
          `absolute bottom-0 left-0 w-full bg-gradient-to-t from-background to-transparent p-4 text-foreground lg:p-6`,
          className
        )}
        {...props}
      >
        {label && (
          <div className="mb-1 text-xs font-semibold uppercase tracking-widest">
            {label}
          </div>
        )}
        {title && (
          <HeadingTag className="mb-3 text-base lg:text-2xl">
            {title}
          </HeadingTag>
        )}
        {text && <p className="text-xs lg:text-sm">{text}</p>}
        {children}
      </div>
    </>
  )
}
OverlayCard.Content = OverlayCardContent
