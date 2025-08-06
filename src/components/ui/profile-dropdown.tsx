import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Link } from "react-router-dom";

export function ProfileDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-10 w-10 rounded-full p-0 transition hover:scale-105"
        >
          <Avatar className="h-10 w-10 rounded-full overflow-hidden">
            <AvatarImage src="/avatars/01.png" alt="@shadcn" />
            <AvatarFallback className="bg-slate-100 border text-sm font-semibold">
              SN
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-60 p-2 rounded-xl shadow-xl" align="end" forceMount>
        <DropdownMenuLabel className="font-normal px-2 pb-1">
          <div className="flex flex-col space-y-0.5">
            <p className="text-sm font-medium leading-none">satnaing</p>
            <p className="text-xs text-muted-foreground">satnaingdev@gmail.com</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <Link to="/profile">
            <DropdownMenuItem className="cursor-pointer rounded-md hover:bg-accent hover:text-accent-foreground">
              Profile
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <Link to="/login">
          <DropdownMenuItem className="cursor-pointer rounded-md hover:bg-destructive/90 hover:text-white">
            Log out
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
