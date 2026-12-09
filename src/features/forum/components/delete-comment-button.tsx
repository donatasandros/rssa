import * as React from "react"
import { useRouter } from "@tanstack/react-router"
import { TrashIcon } from "lucide-react"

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
import { Button } from "#/components/ui/button"
import { toast } from "#/components/ui/toast"
import { deleteComment } from "../server"
import { Spinner } from "#/components/ui/spinner"

type DeleteCommentButtonProps = {
  commentId: string
}

export function DeleteCommentButton({ commentId }: DeleteCommentButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = React.useTransition()

  function handleDelete() {
    startTransition(async () => {
      try {
        await deleteComment({ data: { commentId } })
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Komentaras sėkmingai ištrintas",
        })
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant ištrinti komentarą",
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
            size="icon-sm"
            variant="ghost"
            className="text-muted-foreground hover:text-destructive"
            disabled={isPending}
            aria-label="Ištrinti komentarą"
          />
        }
      >
        <TrashIcon />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ištrinti komentarą?</AlertDialogTitle>
          <AlertDialogDescription>
            Ar jūs įsitikine, kad norite ištrinti šį komentarą? Šio veiksmo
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
