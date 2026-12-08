import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_site/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="">Hello "/_site/"!</div>
}
