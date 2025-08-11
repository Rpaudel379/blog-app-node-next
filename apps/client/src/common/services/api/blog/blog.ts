"use server";

import { API_PATHS } from "@common/constants/api-paths";
import type { CustomRequestInit } from "@common/types/common.types";
import { fetcher } from "@/common/utils/fetcher";
import {
  convertToQueryParams,
  joinPathWithId,
  joinPathWithQuery,
} from "@common/utils/url";
import type { BlogDTO, BlogSchemaDTO, SearchParams, Id } from "@packages/dto";

// create a new blog
const path: string = API_PATHS.BLOG.toString();

export const createBlog = async (blogSchema: BlogSchemaDTO) => {
  const options: CustomRequestInit = {
    body: blogSchema,
    method: "POST",
  };

  const blog = await fetcher<BlogDTO>(path, options);
  return blog;
};

// paginates by default
// fetches all items
export const fetchBlogs = async (searchParams: SearchParams) => {
  const query = convertToQueryParams(searchParams);
  const pathWithQuery = joinPathWithQuery(path, query);
  const blogs = await fetcher<BlogDTO[]>(pathWithQuery);

  return blogs;
};

export const searchBlogs = async (searchParams: SearchParams) => {
  const query = convertToQueryParams(searchParams);
  const pathWithQuery = joinPathWithQuery(path + "/search", query);
  const blogs = await fetcher<BlogDTO[]>(pathWithQuery);
  return blogs;
};

export const fetchBlogById = async (id: Id) => {
  const pathWithId = joinPathWithId(`${path}/blog`, id);

  const blog = await fetcher<BlogDTO>(pathWithId);
  return blog;
};

export const updateBlog = async (id: Id, blogSchema: BlogSchemaDTO) => {
  const pathWithId = joinPathWithId(`${path}/blog`, id);
  const options: CustomRequestInit = {
    body: blogSchema,
    method: "PATCH",
  };

  const blog = await fetcher<BlogDTO>(pathWithId, options);
  return blog;
};

export const deleteBlog = async (id: Id) => {
  const pathWithId = joinPathWithId(`${path}/blog`, id);
  const options: CustomRequestInit = {
    method: "DELETE",
  };

  const blog = await fetcher<BlogDTO>(pathWithId, options);
  return blog;
};
