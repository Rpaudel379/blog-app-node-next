"use client";

import { DataTable } from "@/common/components/data-table";
import { Button } from "@/common/components/ui/button";
import { deleteBlogAction } from "@/common/services/actions/blog/blog";
import { customActionPromise } from "@/common/utils/utils";
import { getBlogColumns } from "@/modules/dashboard/blogs/table/columns";
import { BlogDTO } from "@packages/dto";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

type Props = {
  blogs: BlogDTO[] | undefined;
};

export const Blogs = ({ blogs }: Props) => {
  const router = useRouter();

  const onEdit = async (id: string) => {
    router.push(`/blogs/${id}/edit`);
  };

  const onDelete = async (id: string) => {
    const deletePromise = deleteBlogAction(id);

    toast.promise(customActionPromise(deletePromise), {
      loading: "deleting...",
      success: () => {
        return "Blog deleted";
      },
      error: (error) => {
        if (error instanceof Error) {
          return error.message;
        }
        return String(error);
      },
    });
  };
  const onBlogDescriptionClick = (id: string) => {
    router.push(`/blogs/${id}`);
  };

  const columns = getBlogColumns({
    onEdit,
    onBlogDescriptionClick,
    onDelete,
  });
  return (
    <div>
      <div className="flex-col space-y-5 ">
        <Button>
          <Link href={"/blogs/create"}>Add Blog</Link>
        </Button>
        <DataTable
          containerClassName="w-full"
          data={blogs || []}
          columns={columns}
        />
      </div>
    </div>
  );
};
