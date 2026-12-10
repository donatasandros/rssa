import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import { getUpcomingEvents } from "#/features/events/server"
import { formatEventDate } from "#/lib/date.ts"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import * as React from "react"

export const Route = createFileRoute("/_site/")({
  loader: () => getUpcomingEvents(),
  head: () => seoMeta(),
  component: RouteComponent,
})

function RouteComponent() {
  const events = Route.useLoaderData()
  const nextEvent = events.at(0)

  return (
    <React.Fragment>
      <section className="py-12 sm:py-16 md:py-32">
        <div className="container mx-auto px-8">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 pb-12">
              {nextEvent &&
                nextEvent.daysUntil >= 0 &&
                nextEvent.daysUntil <= 7 && (
                  <Link
                    to="/varzybos/$eventSlug"
                    params={{ eventSlug: nextEvent.slug }}
                    className="mb mx-auto mb-1 scale-100 md:scale-110"
                  >
                    <Badge
                      variant="outline"
                      className="group h-auto w-auto gap-1.5 p-0.5 pr-2"
                    >
                      <Badge>
                        {nextEvent.daysUntil === 0 ? (
                          <p>Jau šiandien!</p>
                        ) : (
                          <p>Jau greitai!</p>
                        )}
                      </Badge>
                      {nextEvent.daysUntil === 0 ? (
                        <p>Varžybos vyks šiandien!</p>
                      ) : (
                        <p>
                          Varžybos po {nextEvent.daysUntil}{" "}
                          {nextEvent.daysUntil === 1 ? "dienos" : "dienų"}
                        </p>
                      )}
                      <ArrowRightIcon
                        className="text-muted-foreground size-3 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Badge>
                  </Link>
                )}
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
                  nativeButton={false}
                  render={<a href="#varzybos" />}
                >
                  Varžybų sąrašas
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  nativeButton={false}
                  render={<Link to="/kontaktai" />}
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
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <h2 className="text-3xl font-semibold lg:text-5xl">Apie mus</h2>
            <p className="text-muted-foreground text-balance lg:text-lg">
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
      <section id="varzybos" className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-semibold lg:text-5xl">
              Artimiausios varžybos
            </h2>
            <p className="text-muted-foreground text-balance lg:text-lg">
              Pamatykite artimiausias mūsų rengiamas varžybas
            </p>
          </div>
          {events.length > 0 ? (
            <div className="mx-auto mt-14 flex max-w-6xl columns-3 justify-center gap-8">
              {events.map((event) => (
                <article key={event.id} className="flex flex-col gap-3">
                  <Link
                    to="/varzybos/$eventSlug"
                    params={{ eventSlug: event.slug }}
                    className="text-base leading-snug font-semibold text-balance underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                  >
                    <h3>{event.title}</h3>
                  </Link>
                  <p className="text-muted-foreground line-clamp-2 text-sm text-pretty">
                    {event.excerpt}
                  </p>
                  <time className="text-muted-foreground text-xs tabular-nums">
                    {formatEventDate(event.date)}
                  </time>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground mt-14 text-center">
              Panašu, kad artimiausiu metu jokios varžybos nevyks.
            </p>
          )}
        </div>
      </section>
      <section className="py-12 sm:py-16 md:py-32">
        <div className="container mx-auto px-8">
          <div className="bg-accent flex w-full flex-col gap-5 overflow-hidden rounded-lg p-8 lg:flex-row lg:items-center lg:gap-16 lg:p-12">
            <div className="flex flex-1 flex-col gap-3 md:gap-4 lg:gap-6">
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
                Susiekite su mumis
              </h2>
              <p className="text-muted-foreground max-w-xl lg:text-lg">
                Jei svetainėje neradote jus dominančios informacijos,
                susisiekite su mumis ir mes pasistengsime kuo skubiau jums
                atsakyti.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link to="/kontaktai" />}
              >
                Mūsų kontaktai
              </Button>
            </div>
          </div>
        </div>
      </section>
    </React.Fragment>
  )
}
