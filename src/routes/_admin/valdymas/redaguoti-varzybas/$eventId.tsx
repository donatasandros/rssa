import { createFileRoute, notFound } from "@tanstack/react-router"
import { EventForm } from "#/features/admin/components/event-form"
import { PageHeader } from "#/features/admin/components/page-header"
import { getEventForEdit } from "#/features/admin/events"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute(
  "/_admin/valdymas/redaguoti-varzybas/$eventId",
)({
  loader: async ({ params }) => {
    const event = await getEventForEdit({ data: { id: params.eventId } })

    if (!event) {
      throw notFound()
    }

    return event
  },
  head: ({ loaderData }) =>
    seoMeta({
      title: loaderData
        ? `Redaguoti: ${loaderData.title}`
        : "Redaguoti varžybas",
      description: "RSŠA varžybų redagavimas.",
      noIndex: true,
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const event = Route.useLoaderData()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Redaguoti varžybas"
        description="Atnaujinkite varžybų informaciją."
      />

      <EventForm mode="edit" event={event} />
    </div>
  )
}
