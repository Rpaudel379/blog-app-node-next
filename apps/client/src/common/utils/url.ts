import type { Id, SearchParams } from "@packages/dto";

export const convertToQueryParams = (paramsObj: SearchParams): string => {
  const query = Object.entries(paramsObj)
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  return query;
};

export const joinPathWithQuery = (path: string, query: string) => {
  return `${path}?${query}`;
};

export const joinPathWithId = (path: string, id: Id) => {
  return `${path}/${id}`;
};
