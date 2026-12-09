import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
} from "@tanstack/react-router"
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { Badge } from "#/components/ui/badge"
import { BookmarkButton } from "#/features/forum/components/bookmark-button"
import { DeletePostButton } from "#/features/forum/components/delete-post-button"
import { getForumPost, getPostComments } from "#/features/forum/server"
import { relativeDate } from "#/lib/date"
import { seoMeta } from "#/lib/seo"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "#/components/ui/breadcrumb"
import { CommentForm } from "#/features/forum/components/comment-form"
import { CommentList } from "#/features/forum/components/comment-list"
import { Card, CardContent } from "#/components/ui/card"
import { PencilIcon } from "lucide-react"
import { Button } from "#/components/ui/button"

export const Route = createFileRoute("/_forum/forumas/$categorySlug/$postSlug")(
  {
    loader: async ({ params }) => {
      const post = await getForumPost({ data: params })

      if (!post) throw notFound()

      const comments = await getPostComments({
        data: { postId: post.id },
      })

      return { post, comments }
    },
    head: ({ loaderData }) =>
      seoMeta({
        title: loaderData?.post.title ?? "Forumo tema",
        description: loaderData
          ? `${loaderData.post.title} – RSŠA forumo tema kategorijoje „${loaderData.post.category.title}“.`
          : "RSŠA forumo tema.",
        type: "article",
      }),
    component: RouteComponent,
  },
)

function RouteComponent() {
  const {
    post,
    comments: { comments, canComment },
  } = Route.useLoaderData()
  const router = useRouter()

  return (
    <article className="mx-auto">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/forumas" />}>
              Pagrindinis
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={
                <Link
                  to="/forumas/$categorySlug"
                  params={{ categorySlug: post.category.slug }}
                />
              }
            >
              {post.category.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={
                <Link
                  to="/forumas/$categorySlug/$postSlug"
                  params={{
                    categorySlug: post.category.slug,
                    postSlug: post.slug,
                  }}
                />
              }
            >
              {post.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            {post.title}
          </h1>
          <div className="mt-2">
            <Badge variant="secondary">{post.category.title}</Badge>
          </div>
        </div>
        <div className="flex shrink-0 gap-1">
          {post.canBookmark && (
            <BookmarkButton isBookmarked={post.isBookmarked} postId={post.id} />
          )}
          {post.canEdit && (
            <Button
              variant="ghost"
              size="icon"
              nativeButton={false}
              render={
                <Link
                  to="/forumas/redaguoti-tema/$postId"
                  params={{ postId: post.id }}
                />
              }
            >
              <PencilIcon />
            </Button>
          )}
          {post.canDelete && (
            <DeletePostButton
              postId={post.id}
              onDeleted={() => {
                void router.navigate({
                  to: "/forumas/$categorySlug",
                  params: { categorySlug: post.category.slug },
                })
              }}
            />
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 py-8">
        <Link to="/forumas/profilis/$slug" params={{ slug: post.author.slug }}>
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
      <div
        className="typeset"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      <div className="mt-16">
        <section className="">
          <div className="mb-2 flex items-center gap-2">
            <h2 className="text-xl font-semibold">Komentarai</h2>
            <Badge variant="secondary">{comments.length}</Badge>
          </div>
          {canComment ? (
            <CommentForm postId={post.id} />
          ) : (
            <Card className="border border-dashed ring-0">
              <CardContent className="text-muted-foreground">
                <Link
                  to="/prisijungimas"
                  className="text-foreground font-medium hover:underline"
                >
                  Prisijunkite
                </Link>
                , kad galėtumėte komentuoti.
              </CardContent>
            </Card>
          )}
          <div className="mt-6">
            <CommentList comments={comments} canComment={canComment} />
          </div>
        </section>
      </div>
    </article>
  )
}
