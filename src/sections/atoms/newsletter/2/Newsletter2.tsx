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
import Anim from "@/components/global/Anim"
import { Input } from "@/components/ui/input"
import { AdditionalTypeSection, cn } from "@/lib"

const formSchema = z.object({
  email: z.string().email(),
})

export type AtomsNewsletter2Props = {
  data?: {
    text?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsNewsletter2({
  data,
  className,
  ...props
}: AtomsNewsletter2Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  if (!data?.status) {
    return <></>
  }
  const { text } = data

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <section className={cn(`py-10`, className)} {...props}>
      <div className="container">
        <Anim>
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-2">
            <div>{text && <p>{text}</p>}</div>
            <div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="col-span-8">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full rounded-md border border-border px-4 py-2"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="col-span-4">
                      <Button type="submit">Subscribe</Button>
                    </div>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </Anim>
      </div>
    </section>
  )
}
