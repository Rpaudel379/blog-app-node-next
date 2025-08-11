"use client";

import { Button } from "@common/components/ui/button";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";
import { BlogDTO } from "@packages/dto";
import { renderTitle } from "@/modules/blog/utils/blog";
import { RowActions_Blog } from "@/modules/dashboard/blogs/table/row-actions";

const columnHelper = createColumnHelper<BlogDTO>();

type ColumnProps = {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onBlogDescriptionClick: (id: string) => void;
};

export const getBlogColumns = ({
  onEdit,
  onDelete,
  onBlogDescriptionClick,
}: ColumnProps) => {
  return [
    columnHelper.accessor("title", {
      header: () => <b>Title</b>,
      cell: (info) => (
        <p className="text-left pl-2">{renderTitle(info.getValue())}</p>
      ),
    }),

    columnHelper.accessor("category", {
      header: () => <b>Category</b>,
      cell: (info) => info.getValue()?.name,
    }),

    columnHelper.accessor("tags", {
      header: () => <b>Tags</b>,
      cell: (info) => (
        <span>
          {info
            .getValue()
            ?.map((el) => el.name)
            .join(", ")}
        </span>
      ),
    }),

    columnHelper.accessor("primaryImage", {
      header: () => <b>Primary Image</b>,
      cell: (info) => (
        <div>
          <Image
            src={info.getValue()?.url || ""}
            width={100}
            height={100}
            alt="primary Image"
            className="w-full aspect-video object-cover rounded-t-lg"
          />
        </div>
      ),
    }),

    columnHelper.accessor("description", {
      header: () => <b>Description</b>,
      cell: (info) => (
        <Button
          variant={"outline"}
          size={"sm"}
          onClick={() => onBlogDescriptionClick(info.row.original.id)}
        >
          click to see
        </Button>
      ),
    }),

    columnHelper.display({
      id: "actions",
      cell: (props) => {
        const blog = props.row.original;
        return (
          <RowActions_Blog row={blog} onDelete={onDelete} onEdit={onEdit} />
        );
      },
    }),
  ] as ColumnDef<BlogDTO>[];
};
