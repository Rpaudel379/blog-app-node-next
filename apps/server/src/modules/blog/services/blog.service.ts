import {
  BlogDTO,
  BlogSchemaDTO,
  blogDTO,
  PaginatedDTO,
  Pagination,
  DTOMapper,
  SearchProps,
} from "@packages/dto";
import * as BlogRepository from "@blog/repositories/blog.repository";

import { AppError } from "@utils/errors";

export const createBlog = async (
  blogSchema: BlogSchemaDTO
): Promise<BlogDTO> => {
  // incoming body is validated in middleware with zod

  // call the repository
  const blogEntity = await BlogRepository.saveBlog(blogSchema);

  // validate outgoing object with DTO mapper
  const blog: BlogDTO = DTOMapper(blogDTO, blogEntity);

  return blog;
};

export const findAllBlogs = async (
  currentPage: number,
  pageLimit: number
): Promise<PaginatedDTO<BlogDTO[]>> => {
  const skip = (currentPage - 1) * pageLimit;

  const blogEntities = await BlogRepository.findAllBlogs(skip, pageLimit);

  // validating the outgoing objects
  const blogs: BlogDTO[] = blogEntities.data.map((blogEntity) =>
    DTOMapper(blogDTO, blogEntity)
  );

  const totalContent = blogEntities.totalContent;
  const totalPages = Math.ceil(totalContent / pageLimit);

  const pagination: Pagination = {
    currentPage,
    totalPages,
    totalContent,
  };
  return {
    data: blogs,
    pagination,
  };
};

export const searchBlogs = async ({
  query,
  options,
}: SearchProps): Promise<BlogDTO[]> => {
  if (!query) {
    throw new AppError("Search query `q` is required", 400, {
      _: ["Search query `q` is required"],
    });
  }
  const blogEntities = await BlogRepository.searchBlogs({ query, options });

  // validating the outgoing objects
  const blogs: BlogDTO[] = blogEntities.map((blogEntity) =>
    DTOMapper(blogDTO, blogEntity)
  );

  return blogs;
};

export const findBlogById = async (id: string): Promise<BlogDTO> => {
  const blogEntity = await BlogRepository.findBlogById(id);

  if (!blogEntity) {
    throw new AppError("not found", 404, {
      id: ["blog not found to display"],
    });
  }

  // validating the outgoing object
  const blog: BlogDTO = DTOMapper(blogDTO, blogEntity);

  return blog;
};

export const updateBlogById = async (
  id: string,
  blogSchema: BlogSchemaDTO
): Promise<BlogDTO> => {
  // incoming body is validated in middleware with zod

  const blogEntity = await BlogRepository.updateBlogById(id, blogSchema);

  if (!blogEntity) {
    throw new AppError("not found", 404, {
      id: ["blog not found to update"],
    });
  }

  // validating the outgoing object
  const blog: BlogDTO = DTOMapper(blogDTO, blogEntity);
  return blog;
};

export const deleteBlogById = async (id: string): Promise<BlogDTO> => {
  const blogEntity = await BlogRepository.deleteBlogById(id);
  if (!blogEntity) {
    throw new AppError("not found", 404, {
      id: ["blog not found to delete"],
    });
  }

  // validate outgoing object
  const blog: BlogDTO = DTOMapper(blogDTO, blogEntity);

  return blog;
};
