import { Locales } from "@/i18nConfig"
import { API_URL } from "./constants"
import { DataPage } from "./types/http-handler"
import { objectToQueryString } from "."

// this fetch is for SSG or ISR purpose
async function fetchAPI(
  path: string,
  method: string,
  lang: Locales,
  body?: BodyInit
) {
  const headers =
    method === "POST"
      ? undefined
      : { "Content-Type": "application/json", "X-Locale": lang }
  const response = await fetch(`${API_URL}/api/v1/${path}`, {
    method,
    body,
    headers,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch API: ${response.statusText}`)
  }

  const json = await response.json()

  if (json.errors) {
    throw new Error(`API Error: ${JSON.stringify(json.errors)}`)
  }

  return json.data
}

export async function getPages(lang: Locales = "en"): Promise<DataPage> {
  const data: DataPage = await fetchAPI(`pages`, "GET", lang)

  return data
}

export async function getPage(
  page: string,
  lang: Locales = "en"
): Promise<DataPage> {
  const data: DataPage = await fetchAPI(`pages/${page}`, "GET", lang)

  return data
}

export async function getCategoriesByType(type: string, lang: Locales = "en") {
  const data: DataPage = await fetchAPI(`categories/type/${type}`, "GET", lang)

  return data
}

export async function getPostsByType(
  type: string,
  queries: {
    direction?: "asc" | "desc"
    featured?: number
    field?: string
    load?: number
    page?: number
    shouldPaginate?: number
  } = {},
  lang: Locales = "en"
) {
  const queryString = objectToQueryString(queries)

  const data: DataPage = await fetchAPI(
    `posts/type/${type}?${queryString}`,
    "GET",
    lang
  )

  return data
}

export async function getPost(slug: string, lang: Locales = "en") {
  const data = await fetchAPI(`posts/${slug}`, "GET", lang)

  return data
}
