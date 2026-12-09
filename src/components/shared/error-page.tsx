import { Button } from "#/components/ui/button"
import { Link } from "@tanstack/react-router"
import { Badge } from "../ui/badge"

type ErrorPageProps = {
  statusCode: number
  title: string
  description: string
  error?: unknown
  onRetry?: () => void
}

export function ErrorPage({
  statusCode,
  title,
  description,
  onRetry,
}: ErrorPageProps) {
  return (
    <div className="bg-background flex min-h-dvh flex-col">
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="flex flex-col items-center text-center">
          <Badge className="mb-4 h-auto px-3 text-sm">
            {statusCode} - klaida
          </Badge>

          <h1 className="mb-4 max-w-3xl text-4xl font-semibold text-zinc-900 sm:text-5xl md:mb-6 lg:text-6xl">
            {title}
          </h1>
          <p className="mb-4 text-lg text-zinc-600 md:mb-8">{description}</p>
          <div className="flex w-full flex-col-reverse justify-center gap-y-2 min-[350px]:flex-row min-[350px]:gap-x-4 min-[350px]:gap-y-0">
            <Button size="lg" variant="outline" onClick={onRetry}>
              Bandyti dar kartą
            </Button>
            <Button size="lg" nativeButton={false} render={<Link to="/" />}>
              Pradinis puslapis
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
