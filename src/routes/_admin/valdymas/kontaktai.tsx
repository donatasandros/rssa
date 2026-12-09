import * as React from "react"
import { createFileRoute, useRouter } from "@tanstack/react-router"
import { MailOpenIcon, TrashIcon } from "lucide-react"
import { PageHeader } from "#/features/admin/components/page-header"
import {
  deleteContact,
  getAdminContacts,
  setContactRead,
} from "#/features/admin/contacts"
import type { AdminContact } from "#/features/admin/contacts"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "#/components/ui/alert-dialog"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "#/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table"
import { toast } from "#/components/ui/toast"
import { relativeDate } from "#/lib/date"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_admin/valdymas/kontaktai")({
  head: () =>
    seoMeta({
      title: "Kontaktai",
      description: "RSŠA kontaktų pranešimų administravimas.",
      noIndex: true,
    }),
  loader: () => getAdminContacts(),
  component: RouteComponent,
})

function RouteComponent() {
  const contacts = Route.useLoaderData()
  const router = useRouter()

  const [selected, setSelected] = React.useState<AdminContact | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<AdminContact | null>(
    null,
  )
  const [isPending, startTransition] = React.useTransition()

  const unreadCount = contacts.filter((contact) => !contact.read).length

  function openContact(contact: AdminContact) {
    setSelected(contact)

    if (contact.read) {
      return
    }

    startTransition(async () => {
      try {
        await setContactRead({ data: { id: contact.id, read: true } })
        await router.invalidate()
      } catch {
        toast.add({
          type: "error",
          title: "Nepavyko pažymėti kontakto",
          description: "Pabandykite dar kartą vėliau.",
        })
      }
    })
  }

  function toggleRead(contact: AdminContact) {
    startTransition(async () => {
      try {
        await setContactRead({
          data: { id: contact.id, read: !contact.read },
        })
        await router.invalidate()
        setSelected({ ...contact, read: !contact.read })
      } catch {
        toast.add({
          type: "error",
          title: "Nepavyko atnaujinti kontakto",
          description: "Pabandykite dar kartą vėliau.",
        })
      }
    })
  }

  function handleDelete() {
    if (!deleteTarget) {
      return
    }

    startTransition(async () => {
      try {
        await deleteContact({ data: { id: deleteTarget.id } })
        await router.invalidate()
        toast.add({
          type: "success",
          title: "Žinutė ištrintas",
        })
        setDeleteTarget(null)
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti žinutę",
          description: "Pabandykite dar kartą vėliau.",
        })
      }
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kontaktai"
        description="Svetainės kontaktų formos pranešimai."
        action={
          unreadCount > 0 ? (
            <Badge variant="secondary">{unreadCount} neperskaityti</Badge>
          ) : undefined
        }
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="w-8" />
              <TableHead>Vardas</TableHead>
              <TableHead>El. paštas</TableHead>
              <TableHead>Žinutė</TableHead>
              <TableHead>Gauta</TableHead>
              <TableHead className="text-right">Veiksmai</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((contact) => (
              <TableRow
                key={contact.id}
                className={!contact.read ? "font-medium" : ""}
                onClick={() => openContact(contact)}
              >
                <TableCell>
                  <span
                    className={
                      contact.read
                        ? "bg-muted block size-2 rounded-full"
                        : "bg-primary block size-2 rounded-full"
                    }
                  />
                </TableCell>
                <TableCell>
                  {contact.forename} {contact.surname}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {contact.email}
                </TableCell>
                <TableCell className="max-w-[320px] truncate">
                  {contact.message}
                </TableCell>
                <TableCell className="text-muted-foreground whitespace-nowrap">
                  {relativeDate(contact.createdAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label="Peržiūrėti kontaktą"
                    onClick={(event) => {
                      event.stopPropagation()
                      openContact(contact)
                    }}
                  >
                    <MailOpenIcon />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="destructive"
                    aria-label="Ištrinti kontaktą"
                    className="bg-transparent"
                    onClick={(event) => {
                      event.stopPropagation()
                      setDeleteTarget(contact)
                    }}
                  >
                    <TrashIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null)
          }
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {selected?.forename} {selected?.surname}
            </DialogTitle>
            <DialogDescription>
              {selected?.email}
              {selected ? ` · ${relativeDate(selected.createdAt)}` : ""}
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm whitespace-pre-wrap">{selected?.message}</p>
          <DialogFooter>
            <Button
              variant="ghost"
              disabled={isPending}
              onClick={() => {
                if (selected) {
                  toggleRead(selected)
                }
              }}
            >
              {selected?.read ? "Žymėti neperskaitytu" : "Žymėti perskaitytu"}
            </Button>
            <Button
              variant="destructive"
              disabled={isPending}
              onClick={() => {
                if (selected) {
                  setDeleteTarget(selected)
                  setSelected(null)
                }
              }}
            >
              Ištrinti
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Ištrinti žinutę?</AlertDialogTitle>
            <AlertDialogDescription>
              Ar jūs įsitikine, kad norite ištrinti šią žinutę? Šio veiksmo
              anuliuoti negalima.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Atšaukti</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={isPending}
              onClick={handleDelete}
            >
              {isPending ? "Trinama..." : "Ištrinti"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
