import { Config } from "next-i18n-router/dist/types"

const i18nConfig: Config = {
  locales: ["id", "en"],
  defaultLocale: "id",
  localeDetector: false,
}

export type Locales = "en" | "id"

export type PageProps<T = unknown> = {
  params: { locale: Locales; slug?: string } & T
}

export default i18nConfig
