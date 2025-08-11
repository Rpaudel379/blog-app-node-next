"use client";

import { DataTable } from "@/common/components/data-table";
import { Button } from "@/common/components/ui/button";
import { CategoryDTO } from "@packages/dto";
import React, { useState } from "react";
import { getCategoryColumns } from "@modules/dashboard/category/table/columns";
import { Modal } from "@/common/components/Dialog";
import { CategoryForm } from "../form";
import { toast } from "sonner";
import { deleteCategoryAction } from "@/common/services/actions/blog/category";
import { customActionPromise } from "@/common/utils/utils";

type Props = {
  categories: CategoryDTO[] | undefined;
};

export const Category = ({ categories }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [category, setCategory] = useState<CategoryDTO | null>(null);
  const onEdit = async (category: CategoryDTO) => {
    setCategory(category);
    setOpenModal(true);
  };

  const onDelete = async (id: string) => {
    const deletePromise = deleteCategoryAction(id);

    toast.promise(customActionPromise(deletePromise), {
      loading: "deleting...",
      success: () => {
        return "Category deleted";
      },
      error: (error) => {
        if (error instanceof Error) {
          return error.message;
        }
        return String(error);
      },
    });
  };

  const columns = getCategoryColumns({ onEdit, onDelete });
  return (
    <div>
      <div className="space-y-5 flex-col">
        <Button type="button" onClick={() => setOpenModal(true)}>
          Add Category
        </Button>
        <DataTable data={categories || []} columns={columns} />
      </div>

      <Modal
        open={openModal}
        onOpenChange={setOpenModal}
        title={category ? "Update Category" : "Create new Category"}
        content={
          <CategoryForm
            category={category}
            onSuccess={() => {
              setCategory(null);
              setOpenModal(false);
            }}
          />
        }
      />
    </div>
  );
};
