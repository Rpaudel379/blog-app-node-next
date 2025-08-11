export type AppConfigs = {
  BACKEND_ENDPOINT: string;
};

export type CustomRequestInit = Omit<RequestInit, "body"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: Record<string, any> | FormData | string;
};

export type URL = string;
export type SRC = string;

export type ServerActionState<T> = {
  status: "success" | "failed" | "null";
  message: string;
  values?: string | Record<string, string | string[] | Date>;
  data: T | null;
  errors: Record<string, string | string[]> | null;
};
