import { Button } from "#/components/ui/button"
import { PageHeader } from "#/features/admin/components/page-header"
import { StatCard } from "#/features/admin/components/stat-card"
import { getAdminDashboard } from "#/features/admin/server"
import { relativeDate } from "#/lib/date"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/_admin/valdymas/")({
  head: () =>
    seoMeta({
      title: "Valdymas",
      description: "RSŠA administravimo apžvalga.",
      noIndex: true,
    }),
  loader: () => getAdminDashboard(),
  component: RouteComponent,
})

function RouteComponent() {
  const { stats, recentContacts, recentPosts } = Route.useLoaderData()

  const statCards = [
    {
      label: "Nariai",
      value: stats.users,
    },
    {
      label: "Temos",
      value: stats.posts,
    },
    {
      label: "Kategorijos",
      value: stats.categories,
    },
    {
      label: "Komentarai",
      value: stats.comments,
    },
    {
      label: "Nuotraukos",
      value: stats.images,
    },
    {
      label: "Kontaktai",
      value: stats.contacts,
      badge:
        stats.unreadContacts > 0
          ? `${stats.unreadContacts} neskaityti`
          : undefined,
    },
  ]

  return (
    <div className="@container/main space-y-6">
      <PageHeader
        title="Apžvalga"
        description="Bendri svetainės duomenys ir naujausia veikla."
      />
      <div className="grid gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        {statCards.map((card) => {
          return (
            <StatCard
              key={card.label}
              label={card.label}
              value={card.value}
              badge={card.badge}
            />
          )
        })}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="bg-background overflow-hidden rounded-xl border">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h2 className="font-medium">Naujausi kontaktai</h2>
            <Button
              variant="link"
              nativeButton={false}
              render={<Link to="/valdymas/kontaktai" />}
              className="h-fit p-0"
            >
              Visi
            </Button>
          </div>
          {recentContacts.length === 0 ? (
            <p className="text-muted-foreground p-4 text-sm">
              Kol kas pranešimų nėra.
            </p>
          ) : (
            <div className="divide-y">
              {recentContacts.map((contact) => (
                <Link
                  key={contact.id}
                  to="/valdymas/kontaktai"
                  className="hover:bg-muted/40 flex gap-3 px-4 py-3 transition-colors"
                >
                  <span
                    className={
                      contact.read
                        ? "bg-muted mt-1.5 size-2 rounded-full"
                        : "bg-primary mt-1.5 size-2 rounded-full"
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium">
                        {contact.forename} {contact.surname}
                      </p>
                      <span className="text-muted-foreground shrink-0 text-xs">
                        {relativeDate(contact.createdAt)}
                      </span>
                    </div>
                    <p className="text-muted-foreground truncate text-sm">
                      {contact.message}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
        <section className="bg-background overflow-hidden rounded-xl border">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h2 className="font-medium">Naujausios temos</h2>
          </div>
          {recentPosts.length === 0 ? (
            <p className="text-muted-foreground p-4 text-sm">
              Kol kas temų nėra.
            </p>
          ) : (
            <div className="divide-y">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  to="/forumas/$categorySlug/$postSlug"
                  params={{
                    categorySlug: post.categorySlug,
                    postSlug: post.slug,
                  }}
                  className="hover:bg-muted/40 block px-4 py-3 transition-colors"
                >
                  <p className="truncate text-sm font-medium">{post.title}</p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {post.categoryTitle} · {post.authorName} ·{" "}
                    {relativeDate(post.createdAt)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
