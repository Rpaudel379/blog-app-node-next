"use client";
import { ApiResponse, BlogDTO, SearchParams } from "@packages/dto";
import { useCallback, useEffect, useState } from "react";
import BlogCard from "@modules/blog/components/home/blog-card";

import { useInView } from "react-intersection-observer";

type BlogListProps = {
  initialBlogs: BlogDTO[];
  currentPage: number;
  currentLimit: number;
  getBlogs: (searchParams: SearchParams) => Promise<ApiResponse<BlogDTO[]>>;
};

export const BlogList = ({
  initialBlogs,
  currentPage,
  getBlogs,
}: BlogListProps) => {
  const [blogs, setBlogs] = useState<BlogDTO[]>(initialBlogs);
  const [hasMoreBlogs, setHasMoreBlogs] = useState(true);
  const [page, setPage] = useState(currentPage);
  const [scrollTrigger, isInView] = useInView();

  const loadMoreBlogs = useCallback(async () => {
    const nextPage = page + 1;
    try {
      const { data, pagination } = await getBlogs({
        page: nextPage.toString(),
      });

      if (data?.length) {
        setBlogs((prevBlogs) => [...(prevBlogs ?? []), ...data]);

        setPage(nextPage);

        // check if its the last page
        if (pagination && pagination.totalPages <= page) {
          setHasMoreBlogs(false);
        }
      } else {
        // if no data returned, we have reached the end
        setHasMoreBlogs(false);
      }
    } catch (error) {
      console.error("Error loading more blogs:", error);
    }
  }, [page, getBlogs]);

  useEffect(() => {
    if (isInView && hasMoreBlogs) {
      loadMoreBlogs();
    }
  }, [isInView, hasMoreBlogs, loadMoreBlogs]);

  return (
    <>
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          id={blog.id}
          title={blog.title}
          excerpt={blog.excerpt}
          category={blog.category}
          primaryImage={blog.primaryImage}
          updatedAt={blog.updatedAt}
          tags={blog.tags}
        />
      ))}

      <div className="...">
        {(hasMoreBlogs && (
          <div
            className="mx-auto text-center text-2xl font-medium tracking-wider"
            ref={scrollTrigger}
          >
            Loading...
          </div>
        )) || (
          <p className="mx-auto text-center text-2xl font-medium tracking-wider">
            No more Blogs to load
          </p>
        )}
      </div>
    </>
  );
};
