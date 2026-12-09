import { ForumListing } from "#/features/forum/components/forum-listing"
import { getBookmarkedForumPosts } from "#/features/forum/server"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/issaugotos")({
  head: () =>
    seoMeta({
      title: "Išsaugotos temos",
      description: "Jūsų išsaugotos RSŠA forumo temos.",
      noIndex: true,
    }),
  loader: async () => {
    const data = await getBookmarkedForumPosts()

    if (!data) {
      throw redirect({ to: "/prisijungimas" })
    }

    return data
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { posts } = Route.useLoaderData()

  return (
    <ForumListing
      posts={posts}
      selectedCategory={null}
      title="Išsaugotos temos"
      description="Jūsų išsaugotos temos"
      canBookmark={true}
    />
  )
}
