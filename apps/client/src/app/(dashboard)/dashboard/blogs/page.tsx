export const dynamic = "force-dynamic";

import ErrorPage from "@/common/components/error-page";
import { fetchBlogs } from "@/common/services/api/blog/blog";
import { Blogs } from "@/modules/dashboard/blogs/page";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Blogs Dashboard",
  description: "Dashboard Page",
};

const BlogDashboardPage = async () => {
  const { message, status, data: blogs } = await fetchBlogs({ limit: "10" });
  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl text-center">Blogs</h1>

      <Blogs blogs={blogs} />
    </div>
  );
};

export default BlogDashboardPage;
