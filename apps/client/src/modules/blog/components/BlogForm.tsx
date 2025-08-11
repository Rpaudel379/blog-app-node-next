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

import { CreateDialogForm } from "@modules/blog/components/publish/create-dialog-form";
import { BlogDTO, blogSchemaDTO, BlogSchemaDTO, Id } from "@packages/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { JSONContent } from "novel";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ServerActionState } from "@/common/types/common.types";
import { customActionPromise } from "@/common/utils/utils";
import { uploadImageAction } from "@/common/services/actions/common/image";
import { useImageUpload } from "@/common/hooks/useImageUpload";

type Props = {
  onSubmit(
    data: BlogSchemaDTO,
    id?: Id
  ): Promise<ServerActionState<BlogSchemaDTO | BlogDTO>>;
  blog?: BlogDTO;
  submitText: string;
};

export const BlogForm = ({ onSubmit, blog, submitText }: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<BlogSchemaDTO>({
    resolver: zodResolver(blogSchemaDTO),
    defaultValues: blog
      ? {
          title: blog.title,
          category: blog.category?.id,
          tags: blog.tags?.map((tag) => tag.id),
          excerpt: blog.excerpt,
          description: blog.description,
          primaryImage: blog.primaryImage?.id,
          images: [],
        }
      : {
          title: "",
          category: "67ebf68bdbd901a7b9dd25bd",
          tags: [],
          excerpt: "",
          description: "",
          primaryImage: "",
          images: [],
        },
  });

  const resetImage = () => {
    setImageUrl(null);
    form.setValue("primaryImage", "");
  };

  const { handleUpload } = useImageUpload({
    useToast: true,
    onSuccess: (data) => {
      setImageUrl(data.url);
      form.setValue("primaryImage", data.id);
    },
    onError: (error) =>
      form.setError("primaryImage", {
        message: String(error),
      }),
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

  const handleSubmit = async (data: BlogSchemaDTO) => {
    let blogAction: ServerActionState<BlogSchemaDTO | BlogDTO>;

    if (blog?.id) {
      blogAction = await onSubmit(data, blog.id);
    } else {
      blogAction = await onSubmit(data);
    }

    if (blogAction.status === "success") {
      toast.message(blogAction.message, {
        description: "Redirecting to Home Page",
      });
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
            {submitText}
          </Button>
        </div>
        <form id="blogForm" onSubmit={form.handleSubmit(handleSubmit)}>
          {/* <Button type="submit">Submit</Button> */}
          <Modal
            open={openModal}
            onOpenChange={setOpenModal}
            containerClassName="h-full w-screen max-w-none sm:max-w-none overflow-y-scroll"
            content={
              <CreateDialogForm
                submitButton={
                  <Button type="submit" form="blogForm">
                    {submitText}
                  </Button>
                }
                handleImageUpload={handleUpload}
                imageUrl={imageUrl}
                onImageReset={resetImage}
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
                  <Editor
                    onChange={field.onChange}
                    editable
                    initialContent={blog?.description}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </form>
      </Form>
    </div>
  );
};
