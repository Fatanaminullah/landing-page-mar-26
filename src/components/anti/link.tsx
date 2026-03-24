import { SITE_URL } from "@/lib"
import NextLink from "next/link"
import { ComponentProps } from "react"

export function Link({
  href,
  target,
  ...props
}: ComponentProps<typeof NextLink>) {
  const isRelativeURL = typeof href === "string" && href.startsWith("/")
  const resolvedHref = isRelativeURL ? `${SITE_URL}${href}` : href

  return (
    <NextLink
      href={resolvedHref}
      target={isRelativeURL ? target : "_blank"}
      {...props}
    />
  )
}
