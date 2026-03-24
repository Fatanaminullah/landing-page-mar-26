import { StaticImageData } from "next/image"

export type Loader = "initial" | "animate" | "exit" | "end"

export type MegamenuVariant = "default" | "full" | string

export type YoastSeoProp = {
  canonical: string
  title: string
  metaDesc: string
  focuskw: string
  metaRobotsNoindex: string
  metaRobotsNofollow: string
  opengraphAuthor: string
  opengraphDescription: string
  opengraphTitle: string
  opengraphImage: {
    sourceUrl?: string
    altText?: string
  } | null
  opengraphUrl: string
  opengraphSiteName: string
  opengraphPublishedTime: string
  opengraphModifiedTime: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: {
    altText?: string
    sourceUrl?: string
    srcSet?: string
  }
  breadcrumbs: Array<{
    url: string
    text: string
  }>
  cornerstone: boolean
  readingTime: number
}

export type AdditionalTypeSection = {
  status?: boolean
}

export type ButtonResponse = {
  label: string | null
  link: string | null
}

export type ImageResponse = {
  fileId: string
  name: string
  url: string | StaticImageData
  alt: string
  caption: string
  description: string
}
