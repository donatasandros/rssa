import { Button } from "#/components/ui/button"
import { BookmarkIcon } from "lucide-react"
import * as React from "react"
import { toggleBookmark } from "../server"
import { useRouter } from "@tanstack/react-router"
import { toast } from "#/components/ui/toast"

type BookmarkButtonProps = {
  isBookmarked: boolean
  postId: string
}

export function BookmarkButton({ isBookmarked, postId }: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = React.useState(isBookmarked)
  const [isPending, startTransition] = React.useTransition()

  const router = useRouter()

  function handleBookmark() {
    startTransition(async () => {
      setBookmarked(!bookmarked)
      try {
        await toggleBookmark({ data: { postId: postId } })
        await router.invalidate()
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant išsaugoti temą",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    })
  }

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={handleBookmark}
      disabled={isPending}
      aria-pressed={bookmarked}
    >
      <BookmarkIcon className={bookmarked ? "fill-current" : ""} />
    </Button>
  )
}
