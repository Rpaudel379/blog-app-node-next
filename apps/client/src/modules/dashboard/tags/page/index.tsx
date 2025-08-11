"use client";

import { DataTable } from "@/common/components/data-table";
import { Button } from "@/common/components/ui/button";
import { TagDTO } from "@packages/dto";
import React, { useState } from "react";
import { Modal } from "@/common/components/Dialog";
import { toast } from "sonner";
import { customActionPromise } from "@/common/utils/utils";
import { deleteTagAction } from "@/common/services/actions/blog/tag";
import { getTagColumns } from "@modules/dashboard/tags/table/columns";
import { TagForm } from "@/modules/dashboard/tags/form";

type Props = {
  tags: TagDTO[] | undefined;
};

export const Tags = ({ tags }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [tag, setTag] = useState<TagDTO | null>(null);
  const onEdit = async (tag: TagDTO) => {
    setTag(tag);
    setOpenModal(true);
  };

  const onDelete = async (id: string) => {
    const deletePromise = deleteTagAction(id);

    toast.promise(customActionPromise(deletePromise), {
      loading: "deleting...",
      success: () => {
        return "Tag deleted";
      },
      error: (error) => {
        if (error instanceof Error) {
          return error.message;
        }
        return String(error);
      },
    });
  };

  const columns = getTagColumns({ onEdit, onDelete });

  return (
    <div>
      <div className="space-y-5 flex-col">
        <Button type="button" onClick={() => setOpenModal(true)}>
          Add Tag
        </Button>
        <DataTable data={tags || []} columns={columns} />
      </div>

      <Modal
        open={openModal}
        onOpenChange={setOpenModal}
        title={tag ? "Update Tag" : "Create new tag"}
        content={
          <TagForm
            tag={tag}
            onSuccess={() => {
              setTag(null);
              setOpenModal(false);
            }}
          />
        }
      />
    </div>
  );
};
