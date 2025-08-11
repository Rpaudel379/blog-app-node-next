import React from "react";
import ErrorPage from "@common/components/error-page";
import CenterText from "@common/components/center-text";
import { BlogList } from "@modules/blog/components/home/blog-list";
import { ApiResponse, BlogDTO, SearchParams } from "@packages/dto";
import { parseSearchParams } from "@/common/utils/utils";

type Props = {
  searchParams: SearchParams;
  getBlogs: (searchParams: SearchParams) => Promise<ApiResponse<BlogDTO[]>>;
};

export const BlogPage = async ({ searchParams, getBlogs }: Props) => {
  const { page, limit } = searchParams || {};
  const currentPage = parseSearchParams(page, 1);
  const currentLimit = parseSearchParams(limit, 1);
  const { message, status, data } = await getBlogs(searchParams);

  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <div className="">
      {data?.length === 0 && (
        <CenterText>
          <p className="font-semibold text-xl md:text-2xl">
            Sorry! There are no blogs at the moment.
          </p>
        </CenterText>
      )}

      <div className="mx-auto max-w-5xl space-y-1">
        {data?.length && (
          <BlogList
            key={new Date().toString()}
            initialBlogs={data}
            currentPage={currentPage}
            currentLimit={currentLimit}
            getBlogs={getBlogs}
          />
        )}{" "}
      </div>
    </div>
  );
};
