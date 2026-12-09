import { ForumListing } from "#/features/forum/components/forum-listing"
import { getBookmarkedForumPosts } from "#/features/forum/server"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/issaugotos")({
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
      description="Temos, kurias išsaugojote vėliau perskaityti."
      canBookmark={true}
    />
  )
}
