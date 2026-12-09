import { ProfilePage } from "#/features/profiles/components/profile-page"
import { getUserProfile } from "#/features/profiles/server"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, notFound } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/profilis/$slug")({
  loader: async ({ params }) => {
    const profile = await getUserProfile({ data: params })

    if (!profile) {
      throw notFound()
    }

    return profile
  },
  head: ({ loaderData }) =>
    seoMeta({
      title: loaderData?.user.name ?? "Profilis",
      description: loaderData
        ? `${loaderData.user.name} – RSŠA forumo narys. Paskelbtos temos ir profilio informacija.`
        : "RSŠA forumo profilis.",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const profile = Route.useLoaderData()

  return <ProfilePage profile={profile} />
}
