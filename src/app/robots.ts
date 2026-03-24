// https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
import { MetadataRoute } from "next"
import { IS_PRODUCTION } from "@/lib/constants"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: IS_PRODUCTION ? "/" : "/",
    },
    sitemap: `${process.env.SITE_URL}/sitemap.xml`,
  }
}
