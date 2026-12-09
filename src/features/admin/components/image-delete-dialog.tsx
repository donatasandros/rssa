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
import { deleteImage } from "#/features/admin/images"
import type { AdminImage } from "#/features/admin/images"

type ImageDeleteDialogProps = {
  image: AdminImage | null
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}

export function ImageDeleteDialog({
  image,
  onOpenChange,
  onDeleted,
}: ImageDeleteDialogProps) {
  const router = useRouter()
  const [isDeleting, startDeleteTransition] = React.useTransition()

  function handleDelete() {
    if (!image) return

    startDeleteTransition(async () => {
      try {
        await deleteImage({ data: { id: image.id } })
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Nuotrauka sėkmingai ištrinta",
        })

        onOpenChange(false)
        onDeleted?.()
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti nuotrauką",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    })
  }

  return (
    <AlertDialog
      open={image !== null}
      onOpenChange={(open) => {
        if (!open && !isDeleting) {
          onOpenChange(false)
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ištrinti nuotrauką?</AlertDialogTitle>
          <AlertDialogDescription>
            Ar jūs įsitikine, kad norite ištrinti šią nuotrauką? Šio veiksmo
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
