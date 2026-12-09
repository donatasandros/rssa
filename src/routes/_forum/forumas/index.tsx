import { ForumListing } from "#/features/forum/components/forum-listing"
import { getForumPosts } from "#/features/forum/server"
import { createFileRoute, notFound } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/")({
  loader: async () => {
    const data = await getForumPosts({ data: { categorySlug: null } })

    if (!data) throw notFound()

    return data
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { posts, canBookmark } = Route.useLoaderData()

  return (
    <ForumListing
      posts={posts}
      selectedCategory={null}
      title="Forumas"
      description="Pagrindinis forumas"
      canBookmark={canBookmark}
    />
  )
}
