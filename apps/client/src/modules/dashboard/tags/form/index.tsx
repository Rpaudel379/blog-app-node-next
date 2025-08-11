"use client";

import React, { useActionState, useEffect } from "react";
import { Input } from "@/common/components/ui/input";
import { Button } from "@/common/components/ui/button";
import { useForm } from "react-hook-form";
import { type TagDTO, tagSchemaDTO, type TagSchemaDTO } from "@packages/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/common/components/ui/form";
import { toast } from "sonner";
import { tagState } from "@/modules/dashboard/tags/states/server-action-states";
import {
  createTagAction,
  updateTagAction,
} from "@/common/services/actions/blog/tag";

type Props = {
  tag: TagDTO | null;
  onSuccess?: () => void;
};

export const TagForm = ({ tag, onSuccess }: Props) => {
  const values = tag ? tag : tagState.values;

  const getActionFunction = () => {
    if (tag) {
      return updateTagAction.bind(null, tag.id);
    } else {
      return createTagAction;
    }
  };

  const [state, action, isPending] = useActionState(getActionFunction(), {
    ...tagState,
    values,
  });

  const form = useForm<TagSchemaDTO>({
    mode: "onBlur",
    resolver: zodResolver(tagSchemaDTO),
    values: state.values,
    errors: state.errors,
  });

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message, { id: "tag_success_toast" });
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
                <Input placeholder="tag name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {tag ? "Edit" : "Create"}
        </Button>
      </form>
    </Form>
  );
};
