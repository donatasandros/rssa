import { Button } from "#/components/ui/button.tsx"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card.tsx"
import { Spinner } from "#/components/ui/spinner.tsx"
import { RegisterForm } from "#/features/auth/components/register-form.tsx"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Link } from "@tanstack/react-router"
import * as React from "react"

export const Route = createFileRoute("/_auth/registracija")({
  head: () =>
    seoMeta({
      title: "Registracija",
      description: "Susikurkite RSŠA forumo paskyrą.",
      noIndex: true,
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  return (
    <React.Fragment>
      <Card>
        <CardHeader className="gap-4 text-center">
          <img
            src="/logo.svg"
            alt="RSŠA Logotipas"
            className="mx-auto aspect-square size-12"
          />
          <div className="space-y-1">
            <CardTitle>Prisijungimas</CardTitle>
            <CardDescription>Prisijunkite prie savo paskyros</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <RegisterForm onSubmittingChange={setIsSubmitting} />
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            form="register-form"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting && <Spinner data-icon="inline-start" />}
            {isSubmitting ? "Registruojama..." : "Registruotis"}
          </Button>
        </CardFooter>
      </Card>
      <div className="mt-4 text-center text-sm">
        <span className="text-muted-foreground">
          Jau turite paskyrą?{" "}
          <Link
            to="/prisijungimas"
            className="text-primary font-medium hover:underline"
          >
            Prisijunkite
          </Link>
        </span>
      </div>
    </React.Fragment>
  )
}
