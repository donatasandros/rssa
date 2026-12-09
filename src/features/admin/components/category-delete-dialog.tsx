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
import { toast } from "#/components/ui/toast"
import { deleteCategory } from "#/features/admin/server"
import type { AdminCategory } from "#/features/admin/server"
import { Spinner } from "#/components/ui/spinner"

type CategoryDeleteDialogProps = {
  category: AdminCategory | null
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}

export function CategoryDeleteDialog({
  category,
  onOpenChange,
  onDeleted,
}: CategoryDeleteDialogProps) {
  const router = useRouter()
  const [isDeleting, startDeleteTransition] = React.useTransition()

  function handleDelete() {
    if (!category) return

    startDeleteTransition(async () => {
      try {
        await deleteCategory({ data: { id: category.id } })
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Kategorija sėkmingai ištrinta",
          description:
            category.postCount > 0
              ? `Kartu ištrinta temų: ${category.postCount}`
              : undefined,
        })

        onOpenChange(false)
        onDeleted?.()
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti kategoriją",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    })
  }

  return (
    <AlertDialog
      open={category !== null}
      onOpenChange={(open) => {
        if (!open && !isDeleting) {
          onOpenChange(false)
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ištrinti kategoriją?</AlertDialogTitle>
          <AlertDialogDescription>
            Ar jūs įsitikine, kad norite ištrinti šią kategoriją? Kartu bus
            ištrintos susijusios temos ir visi jų komentarai. Šio veiksmo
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
