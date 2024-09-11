"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, UserRound } from "lucide-react";
import { LogIn, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "@/app/(main)/SessionProvider";
import LogoutButton from "./LogoutButton";
import { cn } from "@/lib/utils";

interface UserButtonProps {
  className?: string;
}

const UserButton = ({ className }: UserButtonProps) => {
  const { user, session } = useSession();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn("rounded-full", className)}>
        <Avatar>
          <AvatarImage src={user.avatarUrl || ""} className="object-cover" />
          <AvatarFallback className="">
            <UserRound size={24} className="text-primary" />
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="" align="start">
        {user && session ? (
          <>
            <DropdownMenuItem className="py-0">
              <DropdownMenuLabel>
                Logged in as @{user.username}
              </DropdownMenuLabel>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <Link href={`/users/${user.username}`}>
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
            </Link>
            <Link href={`/settings/${user.username}`}>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <LogoutButton>
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </LogoutButton>
          </>
        ) : (
          <Link href="/login">
            <DropdownMenuItem>
              <LogIn className="mr-2 h-4 w-4" />
              Log in
            </DropdownMenuItem>
          </Link>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserButton;
