export const dynamic = "force-dynamic";

import ErrorPage from "@/common/components/error-page";
import { fetchTags } from "@/common/services/api/blog/tag";
import { Tags } from "@/modules/dashboard/tags/page";
import React from "react";

const TagPage = async () => {
  const { message, status, data: tags } = await fetchTags({});

  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl text-center">Tags</h1>

      <Tags tags={tags} />
    </div>
  );
};

export default TagPage;
