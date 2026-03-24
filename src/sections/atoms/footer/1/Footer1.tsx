import Anim from "@/components/global/Anim"
import { Separator } from "@/components/ui/separator"
import { AdditionalTypeSection, cn, ImageResponse } from "@/lib"
import Image from "next/image"
import { Link } from "@/components/anti/link"

export type AtomsFooter1Props = {
  data?: {
    title?: string | null
    img?: ImageResponse
    description?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsFooter1({ data, className, ...props }: AtomsFooter1Props) {
  if (!data || !data.status) return <></>
  const { title, img, description } = data

  return (
    <section
      className={cn(
        `dark relative overflow-hidden bg-background py-12 text-foreground lg:py-20`,
        className
      )}
      {...props}
    >
      <div className="container">
        <div className="flex items-start justify-between">
          <Anim>
            <div className="relative aspect-[2/1] w-[200px]">
              {img && (
                <Image
                  src={img?.url}
                  alt="Logo"
                  fill
                  className="object-contain object-top"
                />
              )}
            </div>
          </Anim>
          <div className="max-w-md">
            <Anim>
              <h3 className="mb-2 text-xl lg:text-2xl">{title}</h3>
              <p className="text-muted">{description}</p>
            </Anim>
          </div>
        </div>

        <Separator className="my-8 bg-foreground/20" />

        <div className="flex items-center justify-between">
          <div>
            <Anim>
              <p>© 2025 CKY Foundation. All rights reserved.</p>
            </Anim>
          </div>
          <div>
            <Anim>
              <ul className="flex items-center gap-5 text-sm">
                <li>
                  <Link href={"/privacy-policy"} className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href={"/terms-conditions"} className="hover:underline">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </Anim>
          </div>
        </div>
      </div>
    </section>
  )
}
