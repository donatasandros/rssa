import { Button } from "#/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card"
import { Spinner } from "#/components/ui/spinner.tsx"
import { LoginForm } from "#/features/auth/components/login-form"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Link } from "@tanstack/react-router"
import * as React from "react"

export const Route = createFileRoute("/_auth/prisijungimas")({
  head: () =>
    seoMeta({
      title: "Prisijungimas",
      description: "Prisijunkite prie savo RSŠA forumo paskyros.",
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
          <LoginForm onSubmittingChange={setIsSubmitting} />
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            form="login-form"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting && <Spinner data-icon="inline-start" />}
            {isSubmitting ? "Prisijungiama..." : "Prisijungti"}
          </Button>
        </CardFooter>
      </Card>
      <div className="mt-4 text-center text-sm">
        <span className="text-muted-foreground">
          Dar neturite paskyros?{" "}
          <Link
            to="/registracija"
            className="text-primary font-medium hover:underline"
          >
            Užsiregistruokite
          </Link>
        </span>
      </div>
    </React.Fragment>
  )
}
