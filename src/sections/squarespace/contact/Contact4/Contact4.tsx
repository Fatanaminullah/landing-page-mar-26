import { cn } from "@/lib/utils"

export type SectionContact4Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact4({
  className,
  ...props
}: SectionContact4Prop) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <div className="text-center">
            <h2 className="mb-10 text-6xl">Contact Us</h2>

            <div className="mx-auto max-w-5xl">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div>
                  <h4 className="font-bold">Hours</h4>
                  <p>Monday-Friday</p>
                  <p>10am-6pm</p>
                </div>
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p>(555) 555-555</p>
                </div>
                <div>
                  <h4 className="font-bold">Location</h4>
                  <p>123 Demo Street</p>
                  <p>New York, NY 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
