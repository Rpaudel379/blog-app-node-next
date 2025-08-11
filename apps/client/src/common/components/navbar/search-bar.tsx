"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { Input } from "@common/components/ui/input";
import { Search } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import AutoCompleteSearch from "../auto-complete-search";
import { Button } from "../ui/button";

type Props = {};

export const SearchBar = ({}: Props) => {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");

  const pathname = usePathname();
  const { push } = useRouter();

  const handleSearch = useDebouncedCallback((text: string) => {
    setQuery(text);
  }, 400);

  const getParams = (text: string) => {
    const params = new URLSearchParams(searchParams);
    if (text) {
      text = text.trim();
      params.set("q", text);
    } else {
      params.delete("q");
    }
    return params.toString();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (e.currentTarget.q.value.length || query.length) {
      push(`/search?${getParams(e.currentTarget.q.value)}`);
      setQuery("");
    }
  };

  useEffect(() => {
    setQuery("");
  }, [pathname]);

  return (
    <div className="">
      <form
        onSubmit={handleSubmit}
        className="relative flex flex-1 flex-shrink-0 w-2/3 mx-auto"
      >
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <Input
          name="q"
          className="peer block w-full rounded-md border border-gray-200 md:text-lg py-5 pl-5 outline-2 placeholder:text-gray-500"
          placeholder={"Search..."}
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
          defaultValue={searchParams.get("q")?.toString() || ""}
          key={pathname}
        />

        <Button
          type="submit"
          className="absolute right-0 top-1/2 -translate-y-1/2 h-full"
        >
          Search
        </Button>
      </form>
      <div className="absolute left-0 w-full mt-3">
        <AutoCompleteSearch
          text={query}
          key={pathname + new Date().toISOString()}
        />
      </div>
    </div>
  );
};

export const SearchBarMobile = () => {
  return (
    <div className="flex space-x-2 bg-muted hover:bg-gray-300 cursor-pointer transition-colors py-2 px-4 rounded-lg items-center">
      <Search />
      <p>Search...</p>
    </div>
  );
};
