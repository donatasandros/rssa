import { Card, CardContent } from "#/components/ui/card"
import { Link } from "@tanstack/react-router"
import type { PostWithAuthorAndCategory } from "../types"
import { Badge } from "#/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { relativeDate } from "#/lib/date"
import { BookmarkButton } from "./bookmark-button"
import { DeletePostButton } from "./delete-post-button"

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
                    to="/forumas/$categorySlug/$postSlug"
                    params={{
                      categorySlug: post.category.slug,
                      postSlug: post.slug,
                    }}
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
                  {post.canDelete && <DeletePostButton postId={post.id} />}
                </div>
              </div>
              <div className="flex gap-2">
                <Link
                  to="/forumas/profilis/$slug"
                  params={{ slug: post.author.slug }}
                >
                  <Avatar size="lg">
                    <AvatarImage
                      src={post.author.image ?? undefined}
                      alt={post.author.name}
                    />
                    <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                  </Avatar>
                </Link>
                <div className="text-sm">
                  <Link
                    to="/forumas/profilis/$slug"
                    params={{ slug: post.author.slug }}
                    className="hover:underline"
                  >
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
