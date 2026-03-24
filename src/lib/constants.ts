export const SITE_URL = process.env.SITE_URL || "" // TO DO: set fallback here
export const API_URL = process.env.API_URL || "" // TO DO: set fallback here
export const ENVIRONMENT = process.env.ENVIRONMENT || "development"
export const IS_PRODUCTION = ENVIRONMENT === "production"

export const AB_COOKIE_NAME = "_ab"
export const AB_TESTING_ENABLED: boolean =
  process.env.AB_TESTING_ENABLED == "true" ? true : false // toggle for AB testing
