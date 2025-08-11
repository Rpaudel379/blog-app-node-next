import Sheets from "@components/Sheets";
import Image from "next/image";
import Link from "next/link";
import type { SRC, URL } from "@common/types/common.types";
import { Button } from "@components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";
import { SearchBarMobile } from "./search-bar";

type Props = {
  logo: {
    url: URL;
    src: SRC;
    alt: string;
    title: string;
  };
};

const MobileMenu = ({ logo }: Props) => {
  const isAuthenticated = true;

  let content;
  if (!isAuthenticated) {
    content = (
      <div className="p-6 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <Button asChild variant="outline">
            <Link href={"/login"}>Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Signup</Link>
          </Button>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="p-6 flex flex-col gap-6">
        <div className="flex space-x-5 items-center ">
          <Avatar className="size-14">
            <AvatarImage src="https://github.com/shadcn.png" alt="@avatar" />
            <AvatarFallback>Avatar</AvatarFallback>
          </Avatar>
          <div className="flex flex-col space-y-1 ">
            <p className="text-lg font-medium leading-none">John Doe</p>
            <p className="text-sm leading-none text-muted-foreground">
              john.doe@example.com
            </p>
          </div>
        </div>

        <hr />
        <ul className="flex flex-col gap-3 text-lg font-medium">
          <li>
            <Link href={"/search"}>
              <SearchBarMobile />
            </Link>
          </li>
          <li className="">
            <Link href={"/#"} className="p-2 hover:bg-muted flex rounded-lg">
              Profile
            </Link>
          </li>
          <li>
            <Link href={"/#"} className="p-2 hover:bg-muted flex rounded-lg">
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href={"/blogs/create"}
              className="p-2 hover:bg-muted flex rounded-lg"
            >
              New Blog
            </Link>
          </li>
        </ul>
        <hr />
        <Button type="button" variant={"destructive"}>
          Logout
        </Button>
      </div>
    );
  }

  return (
    <Sheets
      title={
        <Link href={logo.url} className="flex items-center gap-2">
          <Image alt={logo.alt} src={logo.src} width={"30"} height={"30"} />
          <span className="font-medium text-2xl">{logo.title}</span>
        </Link>
      }
      content={content}
    />
  );
};

export default MobileMenu;
