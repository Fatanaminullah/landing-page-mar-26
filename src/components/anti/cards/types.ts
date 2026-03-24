import { StaticImageData } from "next/image"

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

export type CardProp = {
  ratio?: number
}

export type CardPropImage = {
  alt: string
  img?: StaticImageData | string | null
}

export type CardContentProp = {
  label?: string
  title?: string
  text?: string
  headingLevel?: HeadingLevel
}
