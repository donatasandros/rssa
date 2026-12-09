import * as React from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { PlusIcon } from "lucide-react"
import { Button } from "#/components/ui/button"
import { PageHeader } from "#/features/admin/components/page-header"
import { EventDeleteDialog } from "#/features/admin/components/event-delete-dialog"
import { EventsList } from "#/features/admin/components/events-list"
import { getAdminEvents } from "#/features/admin/events"
import type { AdminEvent } from "#/features/admin/events"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_admin/valdymas/varzybos")({
  head: () =>
    seoMeta({
      title: "Varžybos",
      description: "RSŠA varžybų administravimas.",
      noIndex: true,
    }),
  loader: () => getAdminEvents(),
  component: RouteComponent,
})

function RouteComponent() {
  const events = Route.useLoaderData()
  const [deleteTarget, setDeleteTarget] = React.useState<AdminEvent | null>(
    null,
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Varžybos"
        description="Administruokite varžybas ir jų dalyvius."
        action={
          <Button
            nativeButton={false}
            render={<Link to="/valdymas/prideti-varzybas" />}
          >
            <PlusIcon />
            Pridėti varžybas
          </Button>
        }
      />
      <EventsList events={events} onDelete={setDeleteTarget} />
      <EventDeleteDialog
        event={deleteTarget}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null)
          }
        }}
      />
    </div>
  )
}
