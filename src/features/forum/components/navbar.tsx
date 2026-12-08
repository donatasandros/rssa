import { Link } from "@tanstack/react-router"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "#/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "#/components/ui/sheet"
import { MenuIcon } from "lucide-react"
import { Button } from "#/components/ui/button"
import { AuthButtons } from "#/components/shared/auth-buttons"

type MenuItem = {
  title: string
  url: string
}

const menu: MenuItem[] = [
  {
    title: "Taisyklės",
    url: "/taisykles",
  },
  {
    title: "Forumas",
    url: "/forumas",
  },
  {
    title: "Nuotraukos",
    url: "/nuotraukos",
  },
  {
    title: "Kontaktai",
    url: "/kontaktai",
  },
]

export function Navbar() {
  return (
    <section className="w-full py-4">
      <div className="container mx-auto px-8">
        <nav className="hidden items-center justify-between lg:flex">
          <Link to="/forumas" className="flex items-center gap-2">
            <img src="/logo.svg" className="size-14" alt="RSŠA Logotipas" />
            <span className="max-w-48 text-base font-bold tracking-tighter">
              Respublikinė sportinio šaudymo asociacija
            </span>
          </Link>
          {/* <NavigationMenu>
            <NavigationMenuList>{menu.map(renderMenuItem)}</NavigationMenuList>
          </NavigationMenu>*/}
          <AuthButtons />
        </nav>
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img src="/logo.svg" className="size-14" alt="RSŠA Logotipas" />
            </Link>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="icon" />}>
                <MenuIcon />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    <Link to="/">
                      <img
                        src="/logo.svg"
                        className="size-14"
                        alt="RSŠA Logotipas"
                      />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-4 pt-0">
                  <div className="flex w-full flex-col gap-4">
                    {menu.map(renderMobileMenuItem)}
                  </div>
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      nativeButton={false}
                      render={<Link to="/forumas" />}
                    >
                      Prisijungti
                    </Button>
                    <Button
                      size="lg"
                      nativeButton={false}
                      render={<Link to="/forumas" />}
                    >
                      Užsiregistruoti
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  )
}

function renderMenuItem(item: MenuItem) {
  return (
    <NavigationMenuItem key={item.url}>
      <NavigationMenuLink
        render={<Link to={item.url} />}
        className={navigationMenuTriggerStyle()}
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

function renderMobileMenuItem(item: MenuItem) {
  return (
    <Link to={item.url} className="text-md font-semibold" key={item.url}>
      {item.title}
    </Link>
  )
}
