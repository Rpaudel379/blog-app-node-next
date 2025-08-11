import { API_PATHS } from "@common/constants/api-paths";
import type { CustomRequestInit } from "@common/types/common.types";
import { fetcher } from "@/common/utils/fetcher";
import {
  convertToQueryParams,
  joinPathWithId,
  joinPathWithQuery,
} from "@common/utils/url";
import type { TagDTO, TagSchemaDTO, SearchParams, Id } from "@packages/dto";

// create a new blog
const path: string = API_PATHS.BLOG.TAG;

export const createTag = async (tagSchema: TagSchemaDTO) => {
  const options: CustomRequestInit = {
    body: tagSchema,
    method: "POST",
  };

  const tag = await fetcher<TagDTO>(path, options);
  return tag;
};

// paginates by default
// fetches all items
export const fetchTags = async (searchParams: SearchParams) => {
  const query = convertToQueryParams(searchParams);
  const pathWithQuery = joinPathWithQuery(path, query);
  const tags = await fetcher<TagDTO[]>(pathWithQuery);

  return tags;
};

export const fetchTagById = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const tag = await fetcher<TagDTO>(pathWithId);
  return tag;
};

export const updateTag = async (id: Id, tagSchema: TagSchemaDTO) => {
  const pathWithId = joinPathWithId(path, id);
  const options: CustomRequestInit = {
    body: tagSchema,
    method: "PATCH",
  };

  const tag = await fetcher<TagDTO>(pathWithId, options);
  return tag;
};

export const deleteTag = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const options: CustomRequestInit = {
    method: "DELETE",
  };

  const tag = await fetcher<TagDTO>(pathWithId, options);
  return tag;
};
