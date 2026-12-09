import { createFileRoute, notFound } from "@tanstack/react-router"
import { Badge } from "#/components/ui/badge"
import { getEventBySlug } from "#/features/admin/events"
import { EventRegistrationDialog } from "#/features/events/components/event-registration-dialog"
import { formatEventDate } from "#/lib/date"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_site/varzybos/$eventSlug")({
  loader: async ({ params }) => {
    const event = await getEventBySlug({
      data: { slug: params.eventSlug },
    })

    if (!event) {
      throw notFound()
    }

    return event
  },
  head: ({ loaderData }) =>
    seoMeta({
      title: loaderData?.title ?? "Varžybos",
      description: loaderData
        ? `${loaderData.title} – ${formatEventDate(loaderData.date)} Respublikinės sportinio šaudymo asociacijos varžybos.`
        : "Respublikinės sportinio šaudymo asociacijos varžybos.",
      type: "article",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const event = Route.useLoaderData()
  const participantLabel =
    event.participantCount === 1
      ? "1 dalyvis"
      : event.participantCount > 1 && event.participantCount < 10
        ? `${event.participantCount} dalyviai`
        : `${event.participantCount} dalyvių`

  return (
    <article className="container mx-auto flex-1 px-4 py-8 md:px-8 md:py-12">
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              {event.title}
            </h1>
            <div className="mt-2 flex gap-2">
              {event.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
          {event.registrationOpen && (
            <div>
              <EventRegistrationDialog
                eventId={event.id}
                categories={event.categories}
              />
            </div>
          )}
        </div>
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <time dateTime={event.date.toISOString()}>
            {formatEventDate(event.date)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{participantLabel}</span>
        </div>
      </div>
      <div
        className="typeset mt-8"
        dangerouslySetInnerHTML={{ __html: event.content }}
      />
    </article>
  )
}
