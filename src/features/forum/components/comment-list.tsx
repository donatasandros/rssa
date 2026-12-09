import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { Card, CardContent, CardDescription } from "#/components/ui/card"
import { relativeDate } from "#/lib/date"
import { Link } from "@tanstack/react-router"

import type { CommentWithAuthor } from "../types"
import { DeleteCommentButton } from "./delete-comment-button"

type CommentListProps = {
  comments: CommentWithAuthor[]
  canComment: boolean
}

export function CommentList({ comments, canComment }: CommentListProps) {
  if (comments.length === 0 && canComment) {
    return (
      <Card className="border border-dashed ring-0">
        <CardContent>
          <CardDescription>
            Kol kas komentarų nėra. Būkite pirmas!
          </CardDescription>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <article key={comment.id} className="flex gap-3">
          <Link
            to="/forumas/profilis/$slug"
            params={{ slug: comment.author.slug }}
          >
            <Avatar size="lg">
              <AvatarImage
                src={comment.author.image ?? undefined}
                alt={comment.author.name}
              />
              <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  to="/forumas/profilis/$slug"
                  params={{ slug: comment.author.slug }}
                  className="text-sm font-medium hover:underline"
                >
                  {comment.author.name}
                </Link>
                <p className="text-muted-foreground text-xs">
                  {relativeDate(comment.createdAt)}
                </p>
              </div>
              {comment.canDelete && (
                <DeleteCommentButton commentId={comment.id} />
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
              {comment.content}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
