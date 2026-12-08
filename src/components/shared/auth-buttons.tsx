import { authClient } from "#/lib/auth-client"
import { Link } from "@tanstack/react-router"
import { Button } from "../ui/button"
import { Skeleton } from "../ui/skeleton"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { LogOutIcon, SettingsIcon, UserIcon } from "lucide-react"

export function AuthButtons() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <div className="flex gap-2">
        <Skeleton className="h-8 w-22" />
        <Skeleton className="h-8 w-30" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          render={<Link to="/prisijungimas" />}
        >
          Prisijungti
        </Button>
        <Button
          size="lg"
          nativeButton={false}
          render={<Link to="/registracija" />}
        >
          Užsiregistruoti
        </Button>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-10 rounded-full"
          >
            <Avatar className="size-10">
              <AvatarImage
                src={session.user.image ?? undefined}
                alt={session.user.name}
              />
              <AvatarFallback>
                <span>{session.user.name[0]}</span>
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent className="min-w-36" align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link to="/" />}>
            <UserIcon />
            Mano profilis
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link to="/" />}>
            <SettingsIcon />
            Valdymas
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => authClient.signOut()}
          >
            <LogOutIcon />
            Atsijungti
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
