import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_auth/registracija")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/registracija"!</div>
}
