import ErrorPage from "@/common/components/error-page";
import { updateBlogAction } from "@/common/services/actions/blog/blog";
import { fetchBlogById } from "@/common/services/api/blog/blog";
import { BlogForm } from "@/modules/blog/components/BlogForm";
import { notFound } from "next/navigation";
import React from "react";

const BlogEditPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const { status, data, message, statusCode } = await fetchBlogById(id);

  if (status !== "success" && statusCode == 404) return notFound();

  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <BlogForm blog={data} onSubmit={updateBlogAction} submitText={"Update"} />
  );
};

export default BlogEditPage;
