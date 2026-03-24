import { cn } from "@/lib"
import Background from "../background"
import { StaticImport } from "next/dist/shared/lib/get-img-props"
import Anim from "@/components/global/Anim"
import ScrollHintGeneral from "./scroll-hint/general"
import ScrollHintMouse from "./scroll-hint/mouse"

export type ScrollHintType = "mouse" | "general"

export type CoverProp = {
  scrollHint?: ScrollHintType
} & React.HTMLAttributes<HTMLDivElement>

export function Cover({ className, children, scrollHint }: CoverProp) {
  return (
    <div
      className={cn(
        `relative flex aspect-[1/2] w-full items-end justify-start overflow-hidden py-16 text-foreground lg:aspect-[16/9]`,
        className
      )}
    >
      {children}

      {scrollHint && (
        <div className="absolute bottom-0 left-0 z-10">
          <div className="container relative">
            <Anim>
              <div className="relative flex w-fit cursor-pointer flex-col items-center">
                {scrollHint == "general" && <ScrollHintGeneral />}
                {scrollHint == "mouse" && <ScrollHintMouse />}
              </div>
            </Anim>
          </div>
        </div>
      )}
    </div>
  )
}

export type CoverImageProp = {
  bg: string | StaticImport
  bgMobile?: string | StaticImport
} & React.HTMLAttributes<HTMLImageElement>

function CoverImage({ bg, bgMobile, className, children }: CoverImageProp) {
  return (
    <div className={cn(`absolute left-0 top-0 h-full w-full`, className)}>
      <Background bg={bg} bgMobile={bgMobile} alt="" />

      {children}
    </div>
  )
}
Cover.Image = CoverImage

export type CoverContentWrapperProp =
  {} & React.HTMLAttributes<HTMLImageElement>

function CoverContentWrapper({ className, children }: CoverContentWrapperProp) {
  return <div className={cn(`container`, className)}>{children}</div>
}
Cover.Wrapper = CoverContentWrapper

export type CoverContentProp = {
  label?: string
  title?: string
  text?: string
  isUsingH1?: boolean
} & React.HTMLAttributes<HTMLImageElement>

function CoverContent({
  label,
  title,
  text,
  className,
  children,
  isUsingH1 = false,
}: CoverContentProp) {
  const HeadingTag = isUsingH1 ? "h1" : "h2"

  return (
    <div className={cn(`relative z-10 inline-block max-w-[660px]`, className)}>
      <div
        className={cn(
          `absolute left-0 top-0 z-0 h-full w-full scale-[1.1] rounded-[1000px] bg-background opacity-50 blur-[100px] lg:h-full lg:w-full`
        )}
      ></div>

      <div className="relative z-10">
        <Anim>
          {label && (
            <p className="mb-2 text-base uppercase text-muted">{label}</p>
          )}

          {title && (
            <>
              <HeadingTag className="mb-4 text-2xl lg:text-4xl">
                {title}
              </HeadingTag>
            </>
          )}

          {text && <p className="mb-4">{text}</p>}

          {children}
        </Anim>
      </div>
    </div>
  )
}
Cover.Content = CoverContent

export type CoverBreadcrumbProp = {} & React.HTMLAttributes<HTMLImageElement>

function CoverBreadcrumb({ className, children }: CoverBreadcrumbProp) {
  return (
    <div className={cn(`absolute left-0 top-6 z-10 w-full`, className)}>
      {children}
    </div>
  )
}
Cover.Breadcrumb = CoverBreadcrumb
