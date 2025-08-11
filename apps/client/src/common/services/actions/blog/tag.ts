"use server";
import { ServerActionState } from "@/common/types/common.types";
import { type TagDTO, tagSchemaDTO, type TagSchemaDTO } from "@packages/dto";

import { ZodError } from "zod";
import { revalidatePath } from "next/cache";
import { createTag, deleteTag, updateTag } from "@common/services/api/blog/tag";

export const createTagAction = async (
  _prevState: ServerActionState<TagSchemaDTO | TagDTO>,
  formData: FormData
): Promise<ServerActionState<TagSchemaDTO | TagDTO>> => {
  try {
    const validatedFields = tagSchemaDTO.parse(Object.fromEntries(formData));

    const response = await createTag(validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }

    revalidatePath("/dashboard/tags");
    return {
      status: "success",
      message: response.message,
      data: response.data!,
      errors: null,
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    if (error.name === "ZodError") {
      const zodError = error as ZodError<TagSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty field cannot be uploaded",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "Tag validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while creating tag. Please try again",
      errors: {
        _: "Something went wrong while creating tag. Please try again",
      },
      data: null,
    };
  }
};

export const updateTagAction = async (
  id: string,
  _prevState: ServerActionState<TagSchemaDTO | TagDTO>,
  formData: FormData
): Promise<ServerActionState<TagSchemaDTO | TagDTO>> => {
  try {
    const validatedFields = tagSchemaDTO.parse(Object.fromEntries(formData));

    const response = await updateTag(id, validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }
    revalidatePath("/dashboard/tag");

    return {
      status: "success",
      message: response.message,
      data: response.data!,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<TagSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty field cannot be uploaded",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "tag validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while updating tag. Please try again",
      errors: {
        _: "Something went wrong while updating tag. Please try again",
      },
      data: null,
    };
  }
};

export const deleteTagAction = async (
  id: string
): Promise<ServerActionState<null>> => {
  try {
    const response = await deleteTag(id);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }
    revalidatePath("/dashboard/tag");

    return {
      status: "success",
      message: response.message,
      data: null,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<TagSchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty field cannot be deleted",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "tag validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while deleting tag. Please try again",
      errors: {
        _: "Something went wrong while deleting tag. Please try again",
      },
      data: null,
    };
  }
};
