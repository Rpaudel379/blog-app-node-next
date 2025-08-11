import React from "react";
import Dropdown from "@components/Dropdown";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@components/ui/dropdown-menu";
import { Button } from "@components/ui/button";
import Link from "next/link";

type Props = {};

const DesktopMenu = (props: Props) => {
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return (
      <Dropdown
        triggerButton={
          <Avatar className="size-10">
            <AvatarFallback>
              {" "}
              <span className="sr-only">Guest user</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </AvatarFallback>
          </Avatar>
        }
        label={"Account"}
        content={
          <DropdownMenuGroup>
            <div className="flex flex-col gap-3">
              <Button asChild variant="outline">
                <Link href={"/login"}>Login</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Signup</Link>
              </Button>
            </div>
          </DropdownMenuGroup>
        }
      />
    );
  }

  return (
    <Dropdown
      triggerButton={
        <Avatar className="size-10">
          <AvatarImage src="https://github.com/shadcn.png" alt="@avatar" />
          <AvatarFallback>Avatar</AvatarFallback>
        </Avatar>
      }
      label={
        <div className="flex flex-col space-y-1">
          <p className="text-sm font-medium leading-none">John Doe</p>
          <p className="text-xs leading-none text-muted-foreground">
            john.doe@example.com
          </p>
        </div>
      }
      content={
        <>
          {" "}
          <DropdownMenuGroup className="cursor-pointer font-medium">
            <DropdownMenuItem>
              <Link href={"/#"}>Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={"/dashboard"}>Dashboard</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={"/blogs/create"}>New Blog</Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Button type="button" variant={"destructive"} className="w-full">
              Logout
            </Button>
          </DropdownMenuItem>
        </>
      }
    />
  );
};

export default DesktopMenu;
