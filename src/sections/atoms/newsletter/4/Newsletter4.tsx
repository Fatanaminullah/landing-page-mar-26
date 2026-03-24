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
import { ArrowRight } from "lucide-react"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

const formSchema = z.object({
  contact: z.string().min(1, "Contact information is required"),
})

export type AtomsNewsletter4Props = {
  data?: {
    contactTitle?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    joinTitle?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsNewsletter4({
  data,
  className,
  ...props
}: AtomsNewsletter4Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <section className={cn(`py-20`, className)} {...props}>
      <div className="container">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center justify-center text-center">
            <div className="max-w-sm">
              <Anim>
                <h2 className="mb-4 text-xl font-medium lg:text-2xl">
                  {data?.contactTitle || "Contact Us"}
                </h2>

                <div className="text-black/70">
                  <p className="mb-6">{data?.address}</p>

                  <p>{data?.phone}</p>
                  <p>{data?.email}</p>
                </div>
              </Anim>
            </div>
          </div>
          <div className="flex items-center justify-center text-center">
            <div>
              <Anim>
                <h2 className="mb-4 text-xl font-medium lg:text-2xl">
                  {data?.joinTitle}
                </h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)}>
                    <div className="relative">
                      <FormField
                        control={form.control}
                        name="contact"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                className="h-12 w-80"
                                placeholder={"Enter email or mobile number"}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="absolute right-0 top-0">
                        <Button
                          type="submit"
                          className="aspect-square h-12 min-w-0 rounded-bl-none rounded-tl-none p-0"
                        >
                          <ArrowRight size={20} />
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </Anim>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
