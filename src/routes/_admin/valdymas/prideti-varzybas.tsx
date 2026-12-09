import { createFileRoute } from "@tanstack/react-router"
import { EventForm } from "#/features/admin/components/event-form"
import { PageHeader } from "#/features/admin/components/page-header"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_admin/valdymas/prideti-varzybas")({
  head: () =>
    seoMeta({
      title: "Pridėti varžybas",
      description: "Naujų RSŠA varžybų kūrimas.",
      noIndex: true,
    }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pridėti varžybas"
        description="Užpildykite varžybų informaciją. Nuoroda bus sugeneruota automatiškai."
      />
      <EventForm />
    </div>
  )
}
