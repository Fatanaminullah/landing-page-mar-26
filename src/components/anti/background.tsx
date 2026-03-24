"use client"
import { cn } from "@/lib/utils"
import { StaticImport } from "next/dist/shared/lib/get-img-props"
import Image from "next/image"
import { useMediaQuery } from "usehooks-ts"
import Anim from "../global/Anim"

type BackgroundProp = {
  alt: string
  bg: string | StaticImport
  bgMobile?: string | StaticImport
  className?: string
}

export default function Background({
  alt,
  className,
  bg,
  bgMobile,
  ...props
}: BackgroundProp) {
  const isDesktopView = useMediaQuery("(min-width: 1024px)")
  const bgSrc = isDesktopView ? bg : bgMobile || bg

  return (
    <Anim className="absolute inset-0 z-0 h-full w-full" variant="zoomInSm">
      <Image
        src={bgSrc}
        alt={alt}
        sizes={"100vw"}
        className={cn(`pointer-events-none z-0 object-cover`, className)}
        fill
        {...props}
      />
    </Anim>
  )
}
