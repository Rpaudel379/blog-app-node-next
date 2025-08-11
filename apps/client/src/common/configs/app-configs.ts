import type { AppConfigs } from "@common/types/common.types";

export const appConfigs: AppConfigs = {
  BACKEND_ENDPOINT: process.env.BACKEND_ENDPOINT || "",
};
