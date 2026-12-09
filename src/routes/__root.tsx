import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"
import type { ErrorComponentProps } from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"
import appCss from "../styles.css?url"
import { Toaster } from "#/components/ui/toast"
import { ErrorPage } from "#/components/shared/error-page"
import { seoMeta } from "#/lib/seo"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      ...seoMeta().meta,
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "any",
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
  errorComponent: RootErrorPage,
})

function NotFoundPage() {
  return (
    <ErrorPage
      statusCode={404}
      title="Puslapis nerastas"
      description="Ieškomas puslapis neegzistuoja arba buvo perkeltas."
    />
  )
}

function RootErrorPage({ error, reset }: ErrorComponentProps) {
  return (
    <ErrorPage
      statusCode={500}
      title="Įvyko klaida"
      description="Pabandykite dar kartą vėliau arba susisiekite su mumis."
      error={error}
      onRetry={reset}
    />
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Toaster />
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
