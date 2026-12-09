import * as React from "react"
import { useRouter } from "@tanstack/react-router"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "#/components/ui/alert-dialog"
import { Spinner } from "#/components/ui/spinner"
import { toast } from "#/components/ui/toast"
import { deleteEvent } from "#/features/admin/events"
import type { AdminEvent } from "#/features/admin/events"

type EventDeleteDialogProps = {
  event: AdminEvent | null
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}

export function EventDeleteDialog({
  event,
  onOpenChange,
  onDeleted,
}: EventDeleteDialogProps) {
  const router = useRouter()
  const [isDeleting, startDeleteTransition] = React.useTransition()

  function handleDelete() {
    if (!event) return

    startDeleteTransition(async () => {
      try {
        await deleteEvent({ data: { id: event.id } })
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Varžybos sėkmingai ištrintos",
        })

        onOpenChange(false)
        onDeleted?.()
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti varžybas",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    })
  }

  return (
    <AlertDialog
      open={event !== null}
      onOpenChange={(open) => {
        if (!open && !isDeleting) {
          onOpenChange(false)
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ištrinti varžybas?</AlertDialogTitle>
          <AlertDialogDescription>
            Ar jūs įsitikine, kad norite ištrinti šias varžybas? Šio veiksmo
            anuliuoti negalima.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Atšaukti</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
            {isDeleting && <Spinner className="size-4" />}
            {isDeleting ? "Trinama..." : "Ištrinti"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
