import { API_PATHS } from "@/common/constants/api-paths";
import type { CustomRequestInit } from "@/common/types/common.types";
import { fetcher } from "@/common/utils/fetcher";
import {
  convertToQueryParams,
  joinPathWithId,
  joinPathWithQuery,
} from "@/common/utils/url";
import type {
  CategoryDTO,
  CategorySchemaDTO,
  Id,
  SearchParams,
} from "@packages/dto";

const path: string = API_PATHS.BLOG.CATEGORY;

export const createCategory = async (categorySchema: CategorySchemaDTO) => {
  const options: CustomRequestInit = {
    body: categorySchema,
    method: "POST",
  };

  const blog = await fetcher<CategoryDTO>(path, options);
  return blog;
};

// paginates by default
export const fetchCategories = async (searchParams: SearchParams) => {
  const query = convertToQueryParams(searchParams);
  const pathWithQuery = joinPathWithQuery(path, query);
  const categories = await fetcher<CategoryDTO[]>(pathWithQuery);

  return categories;
};

export const fetchCategoryById = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const category = await fetcher<CategoryDTO>(pathWithId);
  return category;
};

export const updateCategory = async (
  id: Id,
  categorySchema: CategorySchemaDTO
) => {
  const pathWithId = joinPathWithId(path, id);
  const options: CustomRequestInit = {
    body: categorySchema,
    method: "PATCH",
  };

  const category = await fetcher<CategoryDTO>(pathWithId, options);
  return category;
};

export const deleteCategory = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const options: CustomRequestInit = {
    method: "DELETE",
  };

  const category = await fetcher<CategoryDTO>(pathWithId, options);
  return category;
};
