import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

const formSchema = z.object({
  email: z.string().email(),
})

export type AtomsNewsletter3Props = {
  data?: {
    text?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsNewsletter3({
  data,
  className,
  ...props
}: AtomsNewsletter3Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <section className={cn(`py-10`, className)} {...props}>
      <div className="container">
        <div className="mb-4 lg:mb-8">
          {data?.text && <p className="text-2xl font-semibold">{data.text}</p>}
        </div>

        <Anim>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-0">
                <div className="lg:col-span-9">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter email address"
                            className="h-16 border-none text-2xl tracking-wide outline-none ring-0 placeholder:text-3xl placeholder:font-thin placeholder:opacity-50 focus-visible:ring-0 lg:h-24 lg:text-7xl lg:placeholder:text-7xl"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="lg:col-span-3">
                  <Button type="submit" className="w-full">
                    Subscribe
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </Anim>
      </div>
    </section>
  )
}
