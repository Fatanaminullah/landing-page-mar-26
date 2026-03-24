import { SectionsMappingProps } from "@/sections/map-sections"

export type HttpHandlerResult<T> = {
  success: true
  statusCode: 200
  message: string
  data: T
  meta: Meta
}

export type Meta = {
  memoryusage: string
  elapstime: number
  timestamp: number
}

export type MetaSeo = {
  meta_table_of_content: string
  meta_robots: string
  meta_title: string
  meta_description: string
  meta_keywords: string
}

export type DataPage = {
  id: string
  sort: number
  slug: string
  status: string
  published_at: string
  featured_image: string
  featured_image_alt: string
  title: string
  content: string | null
  meta: MetaSeo
  custom_fields?: SectionsMappingProps
  author: {
    id: string
    name: string
  }
  tags: Array<{ id: string; name: string; slug: string }>
  categories: Array<{ id: string; name: string; slug: string }>
}
