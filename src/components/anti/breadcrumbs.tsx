"use client"
import React from "react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib"
import { usePathname } from "next/navigation"

type BreadcrumbProps = {
  paths: {
    label: string
    href?: string
  }[]
} & React.HTMLAttributes<HTMLDivElement>

export default function Breadcrumbs({
  paths,
  className,
  ...props
}: BreadcrumbProps) {
  const pathname = usePathname()

  const jsonBreadcrumb = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${process.env.SITE_URL}/`,
      },
      paths.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        ...(item.href
          ? { item: `${process.env.SITE_URL}${item.href}` }
          : { item: `${process.env.SITE_URL}${pathname}` }),
      })),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonBreadcrumb),
        }}
      />

      <div className={cn(`container my-10`, className)} {...props}>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />

            {paths.map((item, i) => (
              <React.Fragment key={item.href ?? `${item.label}-${i}`}>
                <BreadcrumbItem>
                  {item.href ? (
                    <BreadcrumbLink href={item.href}>
                      {item.label}
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {i < paths.length - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </>
  )
}
