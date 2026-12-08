import { Link } from "@tanstack/react-router"
import { AuthButtons } from "#/components/shared/auth-buttons"

export function Navbar() {
  return (
    <section className="w-full py-4">
      <div className="container mx-auto px-8">
        <nav className="flex items-center justify-between">
          <Link to="/forumas" className="flex items-center gap-2">
            <img src="/logo.svg" className="size-14" alt="RSŠA Logotipas" />
            <span className="max-w-48 text-base font-bold tracking-tighter max-lg:hidden">
              Respublikinė sportinio šaudymo asociacija
            </span>
          </Link>
          <AuthButtons />
        </nav>
      </div>
    </section>
  )
}
