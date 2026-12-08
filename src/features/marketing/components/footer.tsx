import { Link } from "@tanstack/react-router"
import { menu } from "./nav"
import type { MenuItem } from "./nav"

export function Footer() {
  return (
    <section className="w-full pb-6 sm:pb-8 md:pb-16">
      <div className="container mx-auto px-8">
        <footer className="flex items-center justify-between gap-6">
          <span className="text-muted-foreground text-sm font-medium">
            © 2026 RSŠA
          </span>
          <nav className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium lg:justify-center">
            {menu.map(renderMenuItem)}
          </nav>
        </footer>
      </div>
    </section>
  )
}

function renderMenuItem(item: MenuItem) {
  return (
    <Link key={item.url} to={item.url} className="hover:text-primary">
      {item.title}
    </Link>
  )
}
