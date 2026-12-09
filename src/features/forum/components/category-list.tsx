import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "#/components/ui/navigation-menu"
import { ScrollArea } from "#/components/ui/scroll-area"
import { Link, useLoaderData, useLocation } from "@tanstack/react-router"

export function CategoryList() {
  const categories = useLoaderData({ from: "/_forum" })
  const location = useLocation()

  return (
    <NavigationMenu className="w-full max-w-full justify-start">
      <ScrollArea className="w-full max-md:pb-2.5 md:h-[80vh]">
        <NavigationMenuList className="flex w-max min-w-full flex-row items-center justify-start gap-1 md:w-full md:flex-col md:items-stretch md:pr-2 md:pb-1">
          <NavigationMenuItem className="shrink-0 md:w-full">
            <NavigationMenuLink
              render={<Link to="/forumas" />}
              className={navigationMenuTriggerStyle({
                className: `h-auto min-h-9 w-full justify-start text-left ${
                  location.pathname === "/forumas" ? "bg-muted" : ""
                }`,
              })}
            >
              Visos temos
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem className="shrink-0 md:w-full">
            <NavigationMenuLink
              render={<Link to="/forumas/issaugotos" />}
              className={navigationMenuTriggerStyle({
                className: `h-auto min-h-9 w-full justify-start text-left ${
                  location.pathname === "/forumas/issaugotos" ? "bg-muted" : ""
                }`,
              })}
            >
              Išsaugotos temos
            </NavigationMenuLink>
          </NavigationMenuItem>
          {categories.map((category) => (
            <NavigationMenuItem
              key={category.slug}
              className="shrink-0 md:w-full"
            >
              <NavigationMenuLink
                render={
                  <Link
                    to="/forumas/$categorySlug"
                    params={{ categorySlug: category.slug }}
                  />
                }
                className={navigationMenuTriggerStyle({
                  className: `h-auto min-h-9 w-full justify-start text-left whitespace-nowrap md:wrap-break-word md:whitespace-normal ${
                    location.pathname === `/forumas/${category.slug}`
                      ? "bg-muted"
                      : ""
                  }`,
                })}
              >
                {category.title}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </ScrollArea>
    </NavigationMenu>
  )
}
