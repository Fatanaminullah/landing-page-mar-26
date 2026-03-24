import { AdditionalTypeSection, cn, ImageResponse } from "@/lib"
import { Cover } from "@/components/anti/cover"

export type AtomsBanners1Props = {
  data?: {
    label?: string | null
    description?: string | null
    title?: string | null
    bg?: ImageResponse
    bgMobile?: ImageResponse
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsBanners1({
  data,
  className,
  ...props
}: AtomsBanners1Props) {
  if (!data || !data.status) return <></>
  const { title, bg, bgMobile, description, label } = data

  return (
    <section className={cn(`relative overflow-hidden`, className)} {...props}>
      <Cover className="dark aspect-square lg:aspect-[16/9]">
        {bg && <Cover.Image bg={bg?.url} bgMobile={bgMobile?.url || bg?.url} />}

        <Cover.Wrapper>
          <Cover.Content
            label={label || ""}
            text={description || ""}
            title={title || ""}
          ></Cover.Content>
        </Cover.Wrapper>
      </Cover>
    </section>
  )
}
