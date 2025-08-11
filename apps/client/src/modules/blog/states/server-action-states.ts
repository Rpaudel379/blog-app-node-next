import { ServerActionState } from "@/common/types/common.types";
import type { BlogSchemaDTO } from "@packages/dto";

export const blogState: ServerActionState<BlogSchemaDTO> = {
  errors: {},
  values: {
    title: "",
    description: "",
    excerpt: "",
    category: "67b35e498a2d47c657880399",
    tags: [],
    primaryImage: "67b35e498a2d47c657880399",
    images: [],
  },
};
