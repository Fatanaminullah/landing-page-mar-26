import { cn } from "@/lib/utils"
import Image from "next/image"
import { CardContentProp, CardProp, CardPropImage } from "./types"
import { bgDefault } from "@/assets"

export type BoxlessCardProp = CardProp & React.HTMLAttributes<HTMLDivElement>

export function BoxlessCard({
  className,
  children,
  ...props
}: BoxlessCardProp) {
  return (
    <>
      <div className={cn(`relative`, className)} {...props}>
        {children}
      </div>
    </>
  )
}

type BoxlessCardImageProp = CardPropImage & React.HTMLAttributes<HTMLDivElement>

function BoxlessCardImage({
  alt,
  img = bgDefault,
  className,
  ...props
}: BoxlessCardImageProp) {
  return (
    <div
      className={cn(
        `relative aspect-[16/9] overflow-hidden rounded-xl`,
        className
      )}
      {...props}
    >
      {img && <Image src={img} alt={alt} fill className="object-cover" />}
    </div>
  )
}
BoxlessCard.Image = BoxlessCardImage

type BoxlessCardContentProp = CardContentProp &
  React.HTMLAttributes<HTMLDivElement>

function BoxlessCardContent({
  title,
  text,
  label,
  children,
  className,
  headingLevel = "h3",
  ...props
}: BoxlessCardContentProp) {
  const HeadingTag = headingLevel

  return (
    <>
      <div className={cn(`py-3`, className)} {...props}>
        {label && <div className="text-xs-spacing mb-2">{label}</div>}
        {title && (
          <HeadingTag className="mb-3 text-xl font-medium">{title}</HeadingTag>
        )}
        {text && <p className="mb-4 text-sm">{text}</p>}

        {children}
      </div>
    </>
  )
}
BoxlessCard.Content = BoxlessCardContent
