import type { ApiResponse } from "@packages/dto";
import { appConfigs } from "@/common/configs/app-configs";
import type { CustomRequestInit } from "@common/types/common.types";

export const fetcher = async <T>(
  path: string,
  options: CustomRequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    // eslint-disable-next-line prefer-const
    let { method = "GET", body, headers, ...restOptions } = options;

    // Convert body to JSON unless it's FormData
    if (body && !(body instanceof FormData)) {
      headers = {
        ...headers,
        "Content-Type": "application/json",
      };
      // detect content type based on body type
      body = JSON.stringify(body); // 🔹 Convert to JSON string
    }

    const backendURL = appConfigs.BACKEND_ENDPOINT;
    const url = backendURL + path;

    const response = await fetch(url, {
      ...restOptions,
      method,
      body,
      headers: {
        ...headers,
        accept: "application/json",
      },
      cache: "no-store",
    });

    const data: ApiResponse<T> = await response.json();

    return data;
  } catch (error) {
    console.error("Fetch error: ", error);
    throw new Error("Oops, Something went wrong! Please try again");
  }
};
