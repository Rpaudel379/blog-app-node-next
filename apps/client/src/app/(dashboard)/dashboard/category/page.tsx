export const dynamic = "force-dynamic";

import ErrorPage from "@/common/components/error-page";
import { fetchCategories } from "@/common/services/api/blog/category";
import { Category } from "@/modules/dashboard/category/page";
import React from "react";

const CategoryPage = async () => {
  const { message, status, data: categories } = await fetchCategories({});

  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl text-center">Category</h1>

      <Category categories={categories} />
    </div>
  );
};

export default CategoryPage;
