import React, { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@components/ui/sheet";
import { Button } from "@components/ui/button";
import { MenuIcon } from "lucide-react";

type Props = {
  title?: string | ReactNode;
  description?: string;
  footer?: ReactNode;
  content: ReactNode;
};

const Sheets = ({ title, description, footer, content }: Props) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={"outline"} size={"icon"}>
          <MenuIcon className="size-4" />
        </Button>
      </SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>

        {content}
        <SheetFooter>{footer}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default Sheets;
