"use client"
import { imgDummyNews } from "@/assets"
import { zodResolver } from "@hookform/resolvers/zod"
import { Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"
import { Link } from "@/components/anti/link"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { AdditionalTypeSection, cn } from "@/lib"

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  mobileNumber: z.string().min(10).max(15),
  topic: z.string(),
  message: z.string().min(1),
})

export type AtomsContact1Props = {
  data?: {
    title?: string | null
    titleForm?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

export function AtomsContact1({
  data,
  className,
  ...props
}: AtomsContact1Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      mobileNumber: "",
      topic: "",
    },
  })

  if (!data || !data.status) return <></>
  const { title, titleForm, address, phone, email } = data

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <section className={cn(``, className)} {...props}>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="dark relative flex aspect-square w-full items-end py-8 text-foreground">
          <div className="absolute inset-0 left-0 top-0 -z-10">
            <Image
              src={imgDummyNews}
              alt=""
              sizes="100vw"
              className="object-cover"
              fill
            />
          </div>
          <div className="container">
            <Anim>
              {title && (
                <h1 className="mb-8 text-2xl font-bold lg:text-4xl">{title}</h1>
              )}
            </Anim>

            <div className="space-y-4 text-sm">
              <Anim>
                {address && (
                  <div className="flex items-center gap-3">
                    <MapPin size={20} />
                    <p>{address}</p>
                  </div>
                )}
                {phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={20} />
                    <Link
                      href={`tel:${phone.trim().replaceAll(" ", "")}`}
                      className="hover-underline relative"
                    >
                      {phone}
                    </Link>
                  </div>
                )}
                {email && (
                  <div className="flex items-center gap-3">
                    <Mail size={20} />
                    <Link
                      href={`mailto:${email}`}
                      className="hover-underline relative"
                    >
                      {email}
                    </Link>
                  </div>
                )}
              </Anim>
            </div>
          </div>
        </div>
        <div className="flex items-center p-10">
          <div className="w-full">
            <Anim>
              {titleForm && (
                <h2 className="mb-4 text-xl font-bold lg:text-3xl">
                  {titleForm}
                </h2>
              )}

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="shadcn" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="example@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="mobileNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+62 812 3456 7890" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="topic"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Topic</FormLabel>
                          <FormControl>
                            <Input placeholder="Subject" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Input placeholder="Your message" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="col-span-2">
                    <Button type="submit" className="mt-2 w-full">
                      Submit
                    </Button>
                  </div>
                </form>
              </Form>
            </Anim>
          </div>
        </div>
      </div>
    </section>
  )
}
