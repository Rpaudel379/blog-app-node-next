import React, { ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import { Button } from "@components/ui/button";

import { MenuIcon } from "lucide-react";

type Props = {
  triggerButton?: ReactNode;
  label?: string | ReactNode;
  content: ReactNode;
};

const Dropdown = ({ triggerButton, label, content }: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"ghost"} size={"icon"} className="rounded-full">
          {triggerButton || <MenuIcon className="size-4" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className={""}>{label}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {content}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Dropdown;
