"use server";

import { ServerActionState } from "@/common/types/common.types";
import { BlogDTO, blogSchemaDTO, BlogSchemaDTO } from "@packages/dto";
import { ZodError } from "zod";
import {
  createBlog,
  deleteBlog,
  updateBlog,
} from "@common/services/api/blog/blog";
import { revalidatePath } from "next/cache";

export const createBlogAction = async (
  data: BlogSchemaDTO
): Promise<ServerActionState<BlogSchemaDTO | BlogDTO>> => {
  try {
    const validatedFields = blogSchemaDTO.parse(data);

    const response = await createBlog(validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }

    return {
      status: "success",
      message: response.message,
      data: response.data!,
      errors: null,
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<BlogSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Blog cannot be uploaded",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "Blog validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while creating blog. Please try again",
      errors: {
        _: "Something went wrong while creating blog. Please try again",
      },
      data: null,
    };
  }
};

export const updateBlogAction = async (
  data: BlogSchemaDTO,
  id: string
): Promise<ServerActionState<BlogSchemaDTO | BlogDTO>> => {
  try {
    const validatedFields = blogSchemaDTO.parse(data);

    const response = await updateBlog(id, validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }

    return {
      status: "success",
      message: response.message,
      data: response.data!,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<BlogSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Blog cannot be uploaded",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "Blog validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while creating blog. Please try again",
      errors: {
        _: "Something went wrong while creating blog. Please try again",
      },
      data: null,
    };
  }
};

export const deleteBlogAction = async (
  id: string
): Promise<ServerActionState<null>> => {
  try {
    const response = await deleteBlog(id);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }

    revalidatePath("/dashboard/blogs");
    return {
      status: "success",
      message: response.message,
      data: null,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<BlogSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Blog cannot be deleted",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "Blog validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while deleting blog. Please try again",
      errors: {
        _: "Something went wrong while deleting blog. Please try again",
      },
      data: null,
    };
  }
};
