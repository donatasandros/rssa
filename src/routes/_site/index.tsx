import { Button } from "#/components/ui/button"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import * as React from "react"

export const Route = createFileRoute("/_site/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <React.Fragment>
      <section className="py-16 sm:py-24 md:py-32">
        <div className="container mx-auto px-8">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 pb-12">
              <h1 className="mx-auto max-w-xl text-center text-4xl font-semibold tracking-tight text-pretty md:text-5xl lg:max-w-3xl lg:text-6xl">
                Respublikinė sportinio šaudymo asociacija
              </h1>
              <p className="text-muted-foreground mx-auto max-w-5xl text-center text-lg text-balance md:text-xl">
                Respublikinė sportinio šaudymo asociacija, tai 7 fizinių asmenų
                2011 m. įkurta asociacija, vienijanti šaudymo mėgėjus.
              </p>
              <div className="flex w-full flex-col items-center justify-center gap-2 sm:flex-row">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  render={<a href="#varzybos" />}
                >
                  Varžybų sąrašas
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  render={<Link to="/" />}
                >
                  Mūsų kontaktai
                </Button>
              </div>
            </div>
            <img
              src="/hero_image.png"
              alt="Pagrindinė puslapio nuotrauka"
              className="mx-auto aspect-video w-full max-w-5xl rounded-lg"
            />
          </div>
        </div>
      </section>
      <section>
        <div className="container mx-auto px-8">
          <div className="flex flex-col items-center gap-6 max-w-3xl text-center mx-auto">
            <h2 className="text-3xl font-semibold lg:text-5xl">Apie mus</h2>
            <p className="text-muted-foreground lg:text-lg text-balance">
              Respublikinė sportinio šaudymo asociacija (RSŠA) buvo įkurta 7
              fizinių asmenų 2011 metais. Šios asociacijos tikslas yra suvienyti
              šaudymo mėgėjus. Asociacijos steigėjai yra vedami didelio noro ir
              entuziazmo populiarinti šaudymo sportą tiek savame krašte, tiek
              visoje Lietuvoje. Asociacijos buveinė yra Marijampolėje.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <img
              src="/about_image_1.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg"
            />
            <img
              src="/about_image_2.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg max-md:hidden"
            />
            <img
              src="/about_image_3.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg"
            />
            <img
              src="/about_image_4.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg max-md:hidden"
            />
            <img
              src="/about_image_5.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg max-md:hidden"
            />
            <img
              src="/about_image_6.webp"
              alt="Nuotrauka iš varžybų"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>
    </React.Fragment>
  )
}
