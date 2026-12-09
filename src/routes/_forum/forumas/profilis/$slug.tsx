import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import { Card, CardContent } from "#/components/ui/card"
import { toast } from "#/components/ui/toast"
import { ProfileEditDialog } from "#/features/profiles/components/profile-edit-dialog"
import { getUserProfile } from "#/features/profiles/server"
import { formatDate, relativeDate } from "#/lib/date"
import { seoMeta, SITE_URL } from "#/lib/seo"
import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { CopyIcon } from "lucide-react"
import * as React from "react"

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

  const profilePath = `/forumas/profilis/${profile.user.slug}`
  const [profileUrl, setProfileUrl] = React.useState(
    `${SITE_URL}${profilePath}`,
  )

  React.useEffect(() => {
    setProfileUrl(`${window.location.origin}${profilePath}`)
  }, [profilePath])

  async function copyProfileLink() {
    try {
      await navigator.clipboard.writeText(profileUrl)
      toast.add({
        type: "success",
        title: "Profilio nuoroda nukopijuota",
      })
    } catch {
      toast.add({
        type: "error",
        title: "Nepavyko nukopijuoti profilio nuorodos",
      })
    }
  }

  return (
    <div className="mx-auto">
      <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar className="size-20">
            <AvatarImage
              src={profile.user.image ?? undefined}
              alt={profile.user.name}
            />
            <AvatarFallback className="text-2xl">
              {profile.user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-1">
            <h1 className="text-3xl font-semibold">{profile.user.name}</h1>
            <p className="text-muted-foreground">
              {profile.user.role === "ADMIN" ? "Administratorius" : "Narys"}
            </p>
          </div>
        </div>
        {profile.isOwnProfile && (
          <ProfileEditDialog
            name={profile.user.name}
            image={profile.user.image}
          />
        )}
      </header>
      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_360px]">
        <section className="min-w-0">
          <div className="mb-4 flex items-center gap-2">
            <h2 className="text-xl font-semibold">Paskelbtos temos</h2>
            <Badge variant="secondary">{profile.postCount}</Badge>
          </div>
          <div className="space-y-3">
            {profile.posts.map((post) => (
              <Card key={post.id} size="sm">
                <CardContent>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <Link
                      to="/forumas/$categorySlug/$postSlug"
                      params={{
                        categorySlug: post.category.slug,
                        postSlug: post.slug,
                      }}
                      className="truncate font-medium hover:underline"
                    >
                      {post.title}
                    </Link>
                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        to="/forumas/$categorySlug"
                        params={{ categorySlug: post.category.slug }}
                      >
                        <Badge variant="secondary">{post.category.title}</Badge>
                      </Link>
                      <span className="text-muted-foreground text-xs whitespace-nowrap">
                        {relativeDate(post.createdAt)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        <aside className="min-w-0">
          <Card className="min-w-0">
            <CardContent className="min-w-0 space-y-5">
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm">Prisijungė</p>
                <p className="font-medium">
                  {formatDate(profile.user.createdAt)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm">Paskelbė temų</p>
                <p className="font-medium">{profile.postCount}</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm">
                  Parašė komentarų
                </p>
                <p className="font-medium">{profile.commentCount}</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm">
                  Profilio nuoroda
                </p>
                <div className="mt-1 flex min-w-0 items-center gap-2">
                  <p
                    className="min-w-0 flex-1 truncate text-sm"
                    title={profileUrl}
                  >
                    {profileUrl}
                  </p>
                  <Button
                    size="icon-sm"
                    variant="outline"
                    onClick={copyProfileLink}
                    aria-label="Kopijuoti profilio nuorodą"
                    className="shrink-0"
                  >
                    <CopyIcon />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}
