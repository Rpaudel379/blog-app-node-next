import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ServerActionState } from "../types/common.types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function customPromise<T>(
  promise: Promise<T>
): Promise<T | Error> {
  try {
    return await promise;
  } catch (error) {
    throw error;
  }
}

export async function customActionPromise<T>(
  promise: Promise<ServerActionState<T>>
): Promise<T | null> {
  try {
    const { status, data, message } = await promise;
    if (status !== "success") throw message;
    return data;
  } catch (error) {
    throw error;
  }
}

export const parseSearchParams = (
  value: string | string[] | undefined,
  defaultValue: number
): number => {
  if (Array.isArray(value)) value = value[0];
  const parsed = parseInt(value ?? "", 10);
  return isNaN(parsed) ? defaultValue : parsed;
};
