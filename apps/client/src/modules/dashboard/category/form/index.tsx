"use client";

import {
  createCategoryAction,
  updateCategoryAction,
} from "@/common/services/actions/blog/category";
import React, { useActionState, useEffect } from "react";
import { Input } from "@/common/components/ui/input";
import { Button } from "@/common/components/ui/button";
import { useForm } from "react-hook-form";
import {
  CategoryDTO,
  categorySchemaDTO,
  CategorySchemaDTO,
} from "@packages/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/common/components/ui/form";
import { toast } from "sonner";
import { categoryState } from "@/modules/dashboard/category/states/server-action-states";

type Props = {
  category: CategoryDTO | null;
  onSuccess?: () => void;
};

export const CategoryForm = ({ category, onSuccess }: Props) => {
  const values = category ? category : categoryState.values;

  const getActionFunction = () => {
    if (category) {
      return updateCategoryAction.bind(null, category.id);
    } else {
      return createCategoryAction;
    }
  };

  const [state, action, isPending] = useActionState(getActionFunction(), {
    ...categoryState,
    values,
  });

  const form = useForm<CategorySchemaDTO>({
    mode: "onBlur",
    resolver: zodResolver(categorySchemaDTO),
    values: state.values,
    errors: state.errors,
  });

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message, { id: "category_success_toast" });
      onSuccess?.();
    }
  }, [state, onSuccess]);

  return (
    <Form {...form}>
      <form action={action} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="category name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {category ? "Edit" : "Create"}
        </Button>
      </form>
    </Form>
  );
};
