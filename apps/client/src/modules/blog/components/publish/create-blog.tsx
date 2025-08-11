"use client";

import { Modal } from "@/common/components/Dialog";
import { Editor } from "@/common/components/editor";
import { Button } from "@/common/components/ui/button";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@components/ui/form";

import { CreateDialogForm } from "./create-dialog-form";
import { blogSchemaDTO, BlogSchemaDTO } from "@packages/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { JSONContent } from "novel";
import { createBlogAction } from "@/common/services/actions/blog/blog";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Props = {};

const CreateBlog = (props: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const router = useRouter();

  const form = useForm<BlogSchemaDTO>({
    resolver: zodResolver(blogSchemaDTO),
    defaultValues: {
      title: "",
      category: "67b35e498a2d47c657880399",
      tags: [],
      excerpt: "",
      description: "",
      primaryImage: "67cdc0b14979af6762b860bb",
      images: [],
    },
  });

  const handleEditor = () => {
    if (isEditorEmpty()) {
      return;
    }
    form.clearErrors("description");
    const editorContent = JSON.parse(form.getValues("description"));

    const title = getTextFromEditor(editorContent, 0) ?? "";
    const subTitle = getTextFromEditor(editorContent, 1) ?? "";

    form.setValue("title", title);
    form.setValue("excerpt", subTitle);
  };

  const getTextFromEditor = (
    editorContent: JSONContent,
    line: number
  ): string | undefined => {
    const content = editorContent.content?.[line]?.content;
    const text = content?.map((item) => item.text).join("");
    return text;
  };

  const isEditorEmpty = () => {
    try {
      const editorContent = form.getValues("description");
      if (!editorContent) {
        return true;
      }

      const jsonContent = JSON.parse(editorContent);
      const a = getTextFromEditor(jsonContent, 0);
      if (!a) return true;

      return false;
    } catch {
      return true;
    }
  };

  useEffect(() => {
    const descriptionError = form.formState.errors.description;
    if (descriptionError) {
      toast.error(descriptionError.message);
    }
  }, [form.formState.errors.description]);

  const onSubmit = async (data: BlogSchemaDTO) => {
    const blogAction = await createBlogAction(data);
    // console.log(blogAction);
    if (blogAction.status === "success") {
      toast.message(blogAction.message, {
        description: "Redirecting to Home Page",
      });
      form.reset();
      setTimeout(() => {
        toast.dismiss();
        router.push("/");
      }, 2000);
    } else if (blogAction.status === "failed") {
      toast.error(blogAction.message);
      if (blogAction.errors) {
        Object.entries(blogAction.errors).forEach(([field, message]) => {
          form.setError(field as never, {
            message: message[0],
            type: "manual",
          });
        });
      }
    }
  };

  return (
    <div className="mt-10 mx-auto w-full lg:w-3/4 ">
      {/* {form.formState.errors && (
        <p className="text-xl text-red-500">
          {JSON.stringify(form.formState.errors, null, 2)}
        </p>
      )} */}
      <Form {...form}>
        <div className="w-full flex justify-end">
          <Button
            className=""
            onClick={() => {
              handleEditor();
              setOpenModal(true);
            }}
          >
            Publish
          </Button>
        </div>
        <form id="blogForm" onSubmit={form.handleSubmit(onSubmit)}>
          {/* <Button type="submit">Submit</Button> */}
          <Modal
            open={openModal}
            onOpenChange={setOpenModal}
            containerClassName="h-full w-screen max-w-none sm:max-w-none overflow-y-scroll"
            content={
              <CreateDialogForm
                submitButton={
                  <Button type="submit" form="blogForm">
                    Publish now
                  </Button>
                }
              />
            }
            // title="Creating new blog"
            // description="be sure to fill each details correctly"
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormMessage />
                <FormControl>
                  <Editor onChange={field.onChange} editable />
                </FormControl>
              </FormItem>
            )}
          />
        </form>
      </Form>
    </div>
  );
};

export default CreateBlog;
