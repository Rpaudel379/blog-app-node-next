import { ServerActionState } from "@/common/types/common.types";
import type { TagSchemaDTO } from "@packages/dto";

export const tagState: ServerActionState<TagSchemaDTO> = {
  status: "null",
  message: "",
  values: {
    name: "",
  },
  errors: {},
  data: null,
};
