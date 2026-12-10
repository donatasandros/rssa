import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card"
import { createFileRoute } from "@tanstack/react-router"
import { MailIcon, PhoneIcon } from "lucide-react"
import { ContactForm } from "#/features/contacts/components/contact-form"
import type { ContactFormHandle } from "#/features/contacts/components/contact-form"
import { Field } from "#/components/ui/field"
import { Button } from "#/components/ui/button"
import { seoMeta } from "#/lib/seo"
import React from "react"
import { Spinner } from "#/components/ui/spinner"
import { FacebookIcon } from "#/components/facebook-icon"

type OptionItem = {
  icon: React.ReactNode
  title: string
  description: string
  url?: string
}

const options = [
  {
    icon: <MailIcon />,
    title: "El. paštas",
    description: "zydrunas@rssa.lt",
    url: "mailto:zydrunas@rssa.lt",
  },
  {
    icon: <PhoneIcon />,
    title: "Tel. numeris",
    description: "+37061462604",
    url: "tel:+37061462604",
  },
  {
    icon: <FacebookIcon />,
    title: "Facebook",
    description: "RSŠA",
    url: "https://www.facebook.com/RespublikineSportinioSaudymoAsociacija",
  },
]

export const Route = createFileRoute("/_site/kontaktai")({
  head: () =>
    seoMeta({
      title: "Kontaktai",
      description:
        "Susisiekite su Respublikine sportinio šaudymo asociacija el. paštu, telefonu arba per svetainės formą.",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const formRef = React.useRef<ContactFormHandle>(null)

  return (
    <section className="flex-1 py-12 sm:py-16 md:py-32">
      <div className="container mx-auto px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-5 pb-12">
            <h1 className="mx-auto max-w-xl text-center text-4xl font-semibold tracking-tight text-pretty md:text-5xl lg:max-w-3xl lg:text-6xl">
              Susisiekite su mumis
            </h1>
            <p className="text-muted-foreground mx-auto max-w-5xl text-center text-lg text-balance md:text-xl">
              Jei svetainėje neradote jus dominančios informacijos, susisiekite
              su mumis ir mes pasistengsime kuo skubiau jums atsakyti.
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">{options.map(renderContactItem)}</div>
            <Card>
              <CardHeader>
                <CardTitle>Susisiekimo forma</CardTitle>
                <CardDescription>
                  Taip pat galite su mumis susisiektim, pasinaudodami šia forma.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm
                  ref={formRef}
                  onSubmittingChange={setIsSubmitting}
                />
              </CardContent>
              <CardFooter>
                <Field orientation="horizontal">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => formRef.current?.reset()}
                  >
                    Išvalyti
                  </Button>
                  <Button
                    type="submit"
                    form="contact-form"
                    disabled={isSubmitting}
                  >
                    {isSubmitting && <Spinner data-icon="inline-start" />}
                    {isSubmitting ? "Siunčiama..." : "Siųsti pranešimą"}
                  </Button>
                </Field>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

function renderContactItem(item: OptionItem) {
  return (
    <Card key={item.title} className="bg-muted">
      <CardContent>
        <div className="flex items-start gap-4">
          <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-lg">
            {item.icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center">
              <h3 className="font-semibold">{item.title}</h3>
            </div>
            {item.url ? (
              <a
                href={item.url}
                className="text-muted-foreground text-sm hover:underline"
              >
                {item.description}
              </a>
            ) : (
              <span className="text-muted-foreground text-sm">
                {item.description}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
