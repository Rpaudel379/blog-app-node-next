"use server";
import { ServerActionState } from "@/common/types/common.types";
import {
  categorySchemaDTO,
  type CategoryDTO,
  type CategorySchemaDTO,
} from "@packages/dto";

import { ZodError } from "zod";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@common/services/api/blog/category";
import { revalidatePath } from "next/cache";

export const createCategoryAction = async (
  _prevState: ServerActionState<CategorySchemaDTO | CategoryDTO>,
  formData: FormData
): Promise<ServerActionState<CategorySchemaDTO | CategoryDTO>> => {
  try {
    const validatedFields = categorySchemaDTO.parse(
      Object.fromEntries(formData)
    );

    const response = await createCategory(validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }

    revalidatePath("/dashboard/category");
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
      const zodError = error as ZodError<CategorySchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Category cannot be uploaded",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "Category validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while creating category. Please try again",
      errors: {
        _: "Something went wrong while creating category. Please try again",
      },
      data: null,
    };
  }
};

export const updateCategoryAction = async (
  id: string,
  _prevState: ServerActionState<CategorySchemaDTO | CategoryDTO>,
  formData: FormData
): Promise<ServerActionState<CategorySchemaDTO | CategoryDTO>> => {
  try {
    const validatedFields = categorySchemaDTO.parse(
      Object.fromEntries(formData)
    );

    const response = await updateCategory(id, validatedFields);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }
    revalidatePath("/dashboard/category");

    return {
      status: "success",
      message: response.message,
      data: response.data!,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<CategorySchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Category cannot be updating",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "category validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while updating category. Please try again",
      errors: {
        _: "Something went wrong while updating category. Please try again",
      },
      data: null,
    };
  }
};

export const deleteCategoryAction = async (
  id: string
): Promise<ServerActionState<null>> => {
  try {
    const response = await deleteCategory(id);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors!,
        data: null,
      };
    }
    revalidatePath("/dashboard/category");

    return {
      status: "success",
      message: response.message,
      data: null,
      errors: null,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.name === "ZodError") {
      const zodError = error as ZodError<CategorySchemaDTO>;
      const errorRoot = zodError.flatten();
      if (errorRoot.formErrors?.includes("Expected object, received null")) {
        return {
          status: "failed",
          message: "Empty Category cannot be deleted",
          errors: {
            _: "Form is empty.",
          },
          data: null,
        };
      }
      return {
        status: "failed",
        message: "category validation failed. Please try again.",
        errors: errorRoot.fieldErrors,
        data: null,
      };
    }
    return {
      status: "failed",
      message: "Something went wrong while deleting category. Please try again",
      errors: {
        _: "Something went wrong while deleting category. Please try again",
      },
      data: null,
    };
  }
};
