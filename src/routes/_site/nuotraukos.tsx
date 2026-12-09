import { getGalleryImages } from "#/features/gallery/server"
import { seoMeta } from "#/lib/seo"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_site/nuotraukos")({
  head: () =>
    seoMeta({
      title: "Nuotraukos",
      description:
        "Respublikinės sportinio šaudymo asociacijos rengtų varžybų nuotraukų galerija.",
    }),
  loader: () => getGalleryImages(),
  component: RouteComponent,
})

function RouteComponent() {
  const images = Route.useLoaderData()

  return (
    <section className="flex-1 py-12 sm:py-16 md:py-32">
      <div className="container mx-auto px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-5 pb-12">
            <h1 className="mx-auto max-w-xl text-center text-4xl font-semibold tracking-tight text-pretty md:text-5xl lg:max-w-3xl lg:text-6xl">
              Nuotraukos
            </h1>
            <p className="text-muted-foreground mx-auto max-w-5xl text-center text-lg text-balance md:text-xl">
              Pamatykite nuotraukas iš mūsų rengtų varžybų.
            </p>
          </div>
          <div className="columns-1 gap-4 md:columns-2">
            {images.map((photo) => (
              <img
                key={photo.id}
                src={photo.url}
                alt="Nuotrauka iš varžybų"
                loading="lazy"
                decoding="async"
                className="mb-4 block h-auto w-full break-inside-avoid rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
