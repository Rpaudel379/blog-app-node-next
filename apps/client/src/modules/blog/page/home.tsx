import React from "react";
import { fetchBlogs } from "common/services/api/blog/blog";
import ErrorPage from "@common/components/error-page";
import CenterText from "@common/components/center-text";
import { BlogList } from "@modules/blog/components/home/blog-list";
import { SearchParams } from "@packages/dto";
import { parseSearchParams } from "@/common/utils/utils";

type Props = {
  searchParams: SearchParams;
};

const HomePage = async ({ searchParams }: Props) => {
  const { page, limit } = searchParams || {};
  const currentPage = parseSearchParams(page, 1);
  const currentLimit = parseSearchParams(limit, 1);
  const { message, status, data } = await fetchBlogs(searchParams);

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
            initialBlogs={data}
            currentPage={currentPage}
            currentLimit={currentLimit}
          />
        )}{" "}
      </div>
    </div>
  );
};

export default HomePage;
