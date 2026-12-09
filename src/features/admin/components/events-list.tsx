import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table"
import { formatEventDate } from "#/lib/date"
import { Link } from "@tanstack/react-router"
import type { AdminEvent } from "../events"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import { ExternalLinkIcon, PencilIcon, TrashIcon } from "lucide-react"

type EventsListProps = {
  events: AdminEvent[]
  onDelete: (event: AdminEvent) => void
}

export function EventsList({ events, onDelete }: EventsListProps) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead>Pavadinimas</TableHead>
            <TableHead>Kategorijos</TableHead>
            <TableHead>Dalyviai</TableHead>
            <TableHead className="w-[130px] text-right">Veiksmai</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event.id}>
              <TableCell className="whitespace-nowrap">
                {formatEventDate(event.date)}
              </TableCell>
              <TableCell>
                <Link
                  to="/varzybos/$eventSlug"
                  params={{ eventSlug: event.slug }}
                  className="font-medium hover:underline"
                >
                  {event.title}
                </Link>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {event.categories.map((category) => (
                    <Badge key={category} variant="secondary">
                      {category}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <Link
                  to="/valdymas/dalyviai/$eventId"
                  params={{ eventId: event.id }}
                  className="underline underline-offset-4"
                >
                  {event.participantCount}
                </Link>
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    nativeButton={false}
                    render={
                      <Link
                        to="/valdymas/redaguoti-varzybas/$eventId"
                        params={{ eventId: event.id }}
                      />
                    }
                    aria-label="Redaguoti varžybas"
                  >
                    <PencilIcon />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    nativeButton={false}
                    render={
                      <Link
                        to="/varzybos/$eventSlug"
                        params={{ eventSlug: event.slug }}
                      />
                    }
                    aria-label="Atidaryti viešą puslapį"
                  >
                    <ExternalLinkIcon />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="destructive"
                    onClick={() => onDelete(event)}
                    aria-label="Ištrinti varžybas"
                    className="bg-transparent"
                  >
                    <TrashIcon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
