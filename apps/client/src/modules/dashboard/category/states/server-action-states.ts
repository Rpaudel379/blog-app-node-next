import { ServerActionState } from "@/common/types/common.types";
import type { CategorySchemaDTO } from "@packages/dto";

export const categoryState: ServerActionState<CategorySchemaDTO> = {
  status: "null",
  message: "",
  values: {
    name: "",
  },
  errors: {},
  data: null,
};
