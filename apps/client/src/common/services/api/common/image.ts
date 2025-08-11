"use server";

import { API_PATHS } from "@/common/constants/api-paths";
import type { CustomRequestInit } from "@/common/types/common.types";
import { fetcher } from "@/common/utils/fetcher";
import {
  convertToQueryParams,
  joinPathWithId,
  joinPathWithQuery,
} from "@/common/utils/url";
import type { Id, ImageMetadataDTO, SearchParams } from "@packages/dto";

const path: string = API_PATHS.IMAGE;

export const uploadImage = async (formdata: FormData) => {
  const options: CustomRequestInit = {
    body: formdata,
    method: "POST",
  };
  const image = await fetcher<ImageMetadataDTO>(path, options);
  return image;
};

// paginates by default
export const fetchImages = async (searchParams: SearchParams) => {
  const query = convertToQueryParams(searchParams);
  const pathWithQuery = joinPathWithQuery(path, query);
  const images = await fetcher<ImageMetadataDTO[]>(pathWithQuery);

  return images;
};

export const fetchImageById = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const image = fetcher<ImageMetadataDTO>(pathWithId);

  return image;
};

export const deleteImage = async (id: Id) => {
  const pathWithId = joinPathWithId(path, id);
  const options: CustomRequestInit = {
    method: "DELETE",
  };

  const blog = await fetcher<ImageMetadataDTO>(pathWithId, options);
  return blog;
};
