import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {
  AB_COOKIE_NAME,
  AB_TESTING_ENABLED,
  baseMetadata,
  ENVIRONMENT,
  YoastSeoProp,
} from "."
import crypto from "crypto"
import { sendGTMEvent as sendGTMEventThirdParties } from "@next/third-parties/google"
import { Metadata } from "next"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function scrollToElement(id: string, offset = 0) {
  const element = document.getElementById(id)

  if (element) {
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.scrollY - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    })
  }
}

export function convertToSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "")
}

export function YoastSeoToMetadata(data: YoastSeoProp) {
  return {
    title: data?.title || "",
    description: data?.metaDesc || "",
    alternates: {
      canonical: data?.canonical || `${process.env.SITE_URL}/`,
    },
    openGraph: {
      title: data?.opengraphTitle || "",
      description: data?.opengraphDescription || "",
      url: data?.opengraphUrl || "",
      siteName: data?.opengraphSiteName || "",
      images: [
        {
          url: data?.opengraphImage?.sourceUrl || "",
          alt: data?.opengraphImage?.altText || "",
        },
      ],
      type: "website",
    },
    twitter: {
      title: data?.twitterTitle || "",
      description: data?.twitterDescription || "",
      images: [
        {
          url: data?.twitterImage?.sourceUrl || "",
          alt: data?.twitterImage?.altText || "",
        },
      ],
    },
  }
}

export function generateIdentifier(): string {
  return Math.random().toString(36).substr(2, 10)
}

export function hashIdentifier(identifier: string): number {
  const hash = crypto.createHash("sha256").update(identifier).digest("hex")
  return parseInt(hash.substring(0, 8), 16)
}

export function assignGroup(identifier: string): "A" | "B" | "C" | "D" {
  const hash = hashIdentifier(identifier)
  const mod = hash % 2 // change the "2" following the number of variant
  if (mod === 0) {
    return "A"
  } else if (mod === 1) {
    return "B"
  } else if (mod === 2) {
    return "C"
  } else {
    return "D"
  }
}

export function setCookie(name: string, value: string, days: number): void {
  let expires = ""
  if (days) {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    expires = "; expires=" + date.toUTCString()
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/"
}

export function getCookie(name: string): string | null {
  const nameEQ = name + "="
  const cookies = document.cookie.split(";")
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i]
    while (cookie?.charAt(0) === " ") {
      cookie = cookie.substring(1, cookie.length)
    }
    if (cookie?.indexOf(nameEQ) === 0) {
      return cookie.substring(nameEQ.length, cookie.length)
    }
  }
  return null
}

export function getUserIdentifier(): string {
  let identifier = getCookie(AB_COOKIE_NAME)

  if (!identifier) {
    // Generate a unique identifier for the user
    const userIdentifier = generateIdentifier()
    const groupIdentifier = assignGroup(userIdentifier)
    identifier = `${userIdentifier}-${groupIdentifier}`
    // Set the cookie with the generated identifier (expires in 30 days)
    setCookie(AB_COOKIE_NAME, identifier, 30) // change the "30" for expiration days
  }

  return identifier
}

export function sendGTMEvent(
  eventName: string,
  event: Record<string, unknown>
) {
  if (!AB_TESTING_ENABLED) {
    sendGTMEventThirdParties({
      event: eventName,
      ...event,
    })
    return
  }

  const identifier = getUserIdentifier()
  const variant = identifier.charAt(identifier.length - 1)

  if (event.hasOwnProperty("experience_variant")) {
    event["experience_variant"] = `${event["experience_variant"]}-v${variant}`
  }

  sendGTMEventThirdParties({
    event: eventName,
    ...event,
  })
}

export function objectToQueryString(
  object: Record<string, string | number | boolean>
) {
  const params = new URLSearchParams()
  for (const key in object) {
    if (object.hasOwnProperty(key)) {
      params.append(key, String(object[key]))
    }
  }
  return params.toString()
}

export function generateMetadataSeo(data: Metadata): Metadata {
  return {
    ...baseMetadata,
    ...data,
    ...(ENVIRONMENT !== "production" && {
      robots: "noindex, nofollow",
    }),
  }
}
