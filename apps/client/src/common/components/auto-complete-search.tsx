"use client";

import React, { useEffect, useRef, useState } from "react";
import { searchBlogs } from "../services/api/blog/blog";
import { BlogDTO } from "@packages/dto";
import Link from "next/link";
import { formatDate } from "../utils/date-formatter";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

type Props = {
  text: string;
  hide: boolean;
};

const AutoCompleteSearch = ({ text }: Props) => {
  const [results, setResults] = useState<BlogDTO[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);

  const pathname = usePathname();

  const dropdownRef = useRef<HTMLDivElement>(null);

  const search = async (text: string) => {
    try {
      setLoading(true);
      const { data } = await searchBlogs({ q: text });
      if (data) {
        setResults([...data]);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Error searching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (text.length) {
      openResults();
      search(text);
    }
  }, [text]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        closeResults();
      }
    };

    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeResults();
      }
    };

    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscKey);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, []);

  const closeResults = () => {
    setShowResults(false);
  };

  const openResults = () => {
    setShowResults(true);
  };

  if (pathname === "/search") {
    return "";
  }

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "w-2/3 xl:w-1/2 mx-auto rounded-lg shadow-2xl bg-white in-dark:bg-black",
        `${showResults && "ring-1"}`
      )}
    >
      {showResults && (
        <>
          {results?.map((blog) => (
            <Link
              href={`/blogs/${blog.id}`}
              key={blog.id}
              className=" flex px-5 flex-col space-y-2 hover:bg-secondary p-3 rounded-lg"
            >
              <p className="font-bold">{blog.title}</p>
              <p>{formatDate(blog.updatedAt)}</p>
            </Link>
          ))}{" "}
        </>
      )}
      {showResults && results && !loading && results.length === 0 && (
        <div>
          <p className="text-red-500 text-center font-semibold">
            No Results found.
          </p>
        </div>
      )}
      {loading && (
        <p className="text-center font-semibold">Loading Results...</p>
      )}
    </div>
  );
};

export default AutoCompleteSearch;
