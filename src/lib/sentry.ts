import * as Sentry from "@sentry/nextjs"

export function initSentry() {
  if (Sentry.getCurrentHub().getClient()) return
  Sentry.init({
    dsn: "https://452607fab4a691b6e580208ebe877e11@o1387317.ingest.us.sentry.io/4508357561548800",
    environment: process.env.NODE_ENV || "development",
    enabled: process.env.NODE_ENV === "production", //
  })
}

export function SentryError(
  error: unknown,
  context: Record<string, unknown> = {}
) {
  initSentry()
  Sentry.captureException(error, {
    extra: context,
  })
}
