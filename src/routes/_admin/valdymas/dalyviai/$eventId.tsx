import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table"
import { PageHeader } from "#/features/admin/components/page-header"
import { getEventParticipants } from "#/features/admin/participants"
import { formatEventDate, relativeDate } from "#/lib/date"

export const Route = createFileRoute("/_admin/valdymas/dalyviai/$eventId")({
  loader: async ({ params }) => {
    const data = await getEventParticipants({
      data: { eventId: params.eventId },
    })

    if (!data) {
      throw notFound()
    }

    return data
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { event, participants } = Route.useLoaderData()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Varžybų dalyviai"
        description={`${event.title} · ${formatEventDate(event.date)}`}
        action={
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link to="/valdymas/varzybos" />}
          >
            Atgal
          </Button>
        }
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Vardas</TableHead>
              <TableHead>Pavardė</TableHead>
              <TableHead>Ginklas</TableHead>
              <TableHead>Optika</TableHead>
              <TableHead>Kategorija</TableHead>
              <TableHead>Užsiregistravo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {participants.map((participant) => (
              <TableRow key={participant.id}>
                <TableCell>{participant.forename}</TableCell>
                <TableCell>{participant.surname}</TableCell>
                <TableCell>{participant.gun}</TableCell>
                <TableCell>{participant.optics}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {participant.categories.map((category) => (
                      <Badge key={category} variant="secondary">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {relativeDate(participant.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
