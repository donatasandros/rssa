import { Card, CardContent } from "#/components/ui/card"
import { Link } from "@tanstack/react-router"
import type { PostWithAuthorAndCategory } from "../types"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import { TrashIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { relativeDate } from "#/lib/date"
import { BookmarkButton } from "./bookmark-button"

type PostListProps = {
  posts: PostWithAuthorAndCategory[]
  canBookmark: boolean
}

export function PostList({ posts, canBookmark }: PostListProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Card key={post.id}>
          <CardContent>
            <div className="space-y-6">
              <div className="flex justify-between">
                <div className="space-y-0.5">
                  <Link
                    to="/forumas"
                    className="line-clamp-1 text-lg font-medium hover:underline"
                  >
                    {post.title}
                  </Link>
                  <div>
                    <Badge variant="secondary">{post.category.title}</Badge>
                  </div>
                </div>
                <div className="space-x-1">
                  {canBookmark && (
                    <BookmarkButton
                      isBookmarked={post.isBookmarked}
                      postId={post.id}
                    />
                  )}
                  <Button size="icon" variant="destructive">
                    <TrashIcon />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Avatar size="lg">
                  <AvatarImage
                    src={post.author.image ?? undefined}
                    alt={post.author.name}
                  />
                  <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                </Avatar>
                <div className="text-sm">
                  <Link to="/" className="hover:underline">
                    {post.author.name}
                  </Link>
                  <p className="text-muted-foreground">
                    {relativeDate(post.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
