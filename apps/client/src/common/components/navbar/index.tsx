import type { SRC, URL } from "@common/types/common.types";
import Image from "next/image";
import Link from "next/link";
import DesktopMenu from "@components/navbar/desktop-menu";
import MobileMenu from "@components/navbar/mobile-menu";
import { DarkModeToggle } from "@components/dark-mode-toggle";
import { SearchBar } from "./search-bar";
import { Suspense } from "react";

interface NavbarProps {
  logo: {
    url: URL;
    src: SRC;
    alt: string;
    title: string;
  };
}

const navbarProps: NavbarProps = {
  logo: {
    url: "/#",
    src: "https://www.shadcnblocks.com/images/block/block-1.svg",
    alt: "BlogApp",
    title: "BlogApp",
  },
};

const Navbar = () => {
  const { logo } = navbarProps;

  return (
    <nav className="sticky top-0 p-3 bg-white z-50">
      <div className="flex justify-between items-center">
        <div>
          <Link href={logo.url} className="flex items-center gap-2">
            <Image alt={logo.alt} src={logo.src} width={"30"} height={"30"} />
            <span className="font-medium text-2xl">{logo.title}</span>
          </Link>
        </div>

        <div className="hidden md:block grow justify-self-end">
          {" "}
          <Suspense
            fallback={<p className="text-center">loading searchbar...</p>}
          >
            <SearchBar />
          </Suspense>
        </div>

        <div className="flex space-x-4">
          {/* dark mode toggle */}
          <DarkModeToggle />

          {/* mobile  */}
          <div className="block md:hidden">
            <MobileMenu logo={logo} />
          </div>

          {/* desktop */}
          <div className="hidden md:block">
            <DesktopMenu />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
