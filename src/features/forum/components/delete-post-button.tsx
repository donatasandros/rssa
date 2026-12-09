import { useRouter } from "@tanstack/react-router"
import * as React from "react"
import { deletePost } from "../server"
import { toast } from "#/components/ui/toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "#/components/ui/alert-dialog"
import { TrashIcon } from "lucide-react"
import { Button } from "#/components/ui/button"
import { Spinner } from "#/components/ui/spinner"

type DeletePostButtonProps = {
  postId: string
  onDeleted?: () => void
}

export function DeletePostButton({ postId, onDeleted }: DeletePostButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = React.useTransition()

  function handleDelete() {
    startTransition(async () => {
      try {
        await deletePost({ data: { postId } })
        await router.invalidate()
        onDeleted?.()

        toast.add({
          type: "success",
          title: "Tema sėkmingai ištrinta",
          description: "Tema ir jos komentarai buvo ištrinti.",
        })
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti temą",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    })
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            size="icon"
            variant="destructive"
            disabled={isPending}
            aria-label="Ištrinti temą"
            className="bg-transparent"
          />
        }
      >
        <TrashIcon />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ištrinti temą?</AlertDialogTitle>
          <AlertDialogDescription>
            Ar jūs įsitikine, kad norite ištrinti šią temą? Šio veiksmo
            anuliuoti negalima.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Atšaukti</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isPending}>
            {isPending && <Spinner className="size-4" />}
            {isPending ? "Trinama..." : "Ištrinti"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
