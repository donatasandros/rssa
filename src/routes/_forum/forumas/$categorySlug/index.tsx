import { ForumListing } from "#/features/forum/components/forum-listing"
import { getForumPosts } from "#/features/forum/server"
import { createFileRoute, notFound } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/$categorySlug/")({
  loader: async ({ params }) => {
    const data = await getForumPosts({
      data: { categorySlug: params.categorySlug },
    })
    if (!data) throw notFound()
    return data
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { posts, selectedCategory, canBookmark } = Route.useLoaderData()

  return (
    <ForumListing
      posts={posts}
      selectedCategory={selectedCategory}
      canBookmark={canBookmark}
    />
  )
}
