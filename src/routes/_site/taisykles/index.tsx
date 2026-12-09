import { Button } from "#/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "#/components/ui/card"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

export const Route = createFileRoute("/_site/taisykles/")({
  head: () =>
    seoMeta({
      title: "Taisyklės",
      description:
        "Susipažinkite su Respublikinės sportinio šaudymo asociacijos rengiamų varžybų taisyklėmis.",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="flex-1 py-12 sm:py-16 md:py-32">
      <div className="container mx-auto px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-5 pb-12">
            <h1 className="mx-auto max-w-xl text-center text-4xl font-semibold tracking-tight text-pretty md:text-5xl lg:max-w-3xl lg:text-6xl">
              Varžybų taisyklės
            </h1>
            <p className="text-muted-foreground mx-auto max-w-5xl text-center text-lg text-balance md:text-xl">
              Susipažinkite su mūsų rengiamų varžybų taisyklėmis.
            </p>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-2">
            <Card className="pt-0">
              <Link
                to="/taisykles/benchrest25"
                className="block w-full overflow-hidden"
              >
                <img
                  aria-hidden="true"
                  src="/b25_image.png"
                  alt="Nuotrauka iš varžybų"
                />
              </Link>
              <CardHeader>
                <Link
                  to="/taisykles/benchrest25"
                  className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  <h2 className="text-lg leading-snug font-semibold text-balance">
                    Benchrest 25 varžybų taisyklės
                  </h2>
                </Link>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed text-pretty">
                  Šios taisyklės skirtos TIK „BR25X“ varžyboms. Ginklams, kurių
                  kinetinė energija didesnė kaip 7,5 J, reikalingas leidimas.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="link"
                  nativeButton={false}
                  render={<Link to="/taisykles/benchrest25" />}
                >
                  Skaityti taisykles <ArrowRightIcon className="size-4" />
                </Button>
              </CardFooter>
            </Card>
            <Card className="pt-0">
              <Link to="/taisykles" className="block w-full overflow-hidden">
                <img
                  aria-hidden="true"
                  src="/hft_image.png"
                  alt="Nuotrauka iš varžybų"
                />
              </Link>
              <CardHeader>
                <Link
                  to="/taisykles"
                  className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  <h2 className="text-lg leading-snug font-semibold text-balance">
                    HFT varžybų taisyklės
                  </h2>
                </Link>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed text-pretty">
                  Informacija ruošiama… <br /> <br />
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="link"
                  nativeButton={false}
                  render={<Link to="/taisykles" />}
                >
                  Skaityti taisykles <ArrowRightIcon className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
