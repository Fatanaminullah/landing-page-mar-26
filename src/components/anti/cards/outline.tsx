import { cn } from "@/lib/utils"
import Image from "next/image"
import { CardContentProp, CardProp, CardPropImage } from "./types"
import { bgDefault } from "@/assets"

export type OutlineCardProp = CardProp & React.HTMLAttributes<HTMLDivElement>

export function OutlineCard({
  className,
  children,
  ...props
}: OutlineCardProp) {
  return (
    <>
      <div
        className={cn(`relative border border-neutral-200`, className)}
        {...props}
      >
        {children}
      </div>
    </>
  )
}

type OutlineCardImageProp = CardPropImage & React.HTMLAttributes<HTMLDivElement>

function OutlineCardImage({
  alt,
  img = bgDefault,
  className,
  ...props
}: OutlineCardImageProp) {
  return (
    <div
      className={cn(`relative aspect-[16/9] overflow-hidden`, className)}
      {...props}
    >
      {img && <Image src={img} alt={alt} fill className="object-cover" />}
    </div>
  )
}
OutlineCard.Image = OutlineCardImage

type OutlineCardContentProp = CardContentProp &
  React.HTMLAttributes<HTMLDivElement>

function OutlineCardContent({
  title,
  text,
  label,
  children,
  className,
  headingLevel = "h3",
  ...props
}: OutlineCardContentProp) {
  const HeadingTag = headingLevel

  return (
    <>
      <div className={cn(`p-6`, className)} {...props}>
        {label && (
          <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-neutral-400">
            {label}
          </div>
        )}
        {title && (
          <HeadingTag className="mb-3 text-2xl font-bold">{title}</HeadingTag>
        )}
        {text && <p className="text-sm">{text}</p>}

        {children}
      </div>
    </>
  )
}
OutlineCard.Content = OutlineCardContent
