import { ServerActionState } from "@/common/types/common.types";
import { ImageMetadataDTO } from "@packages/dto";
import { uploadImage } from "@common/services/api/common/image";

export const uploadImageAction = async (
  file: File
): Promise<ServerActionState<ImageMetadataDTO>> => {
  try {
    const body = new FormData();
    body.append("image", file);
    const response = await uploadImage(body);

    if (response.status === "failed" || response.status === "error") {
      return {
        status: "failed",
        message: response.message,
        errors: response.errors || {},
        data: null,
      };
    }

    return {
      status: "success",
      message: "image uploaded",
      data: response.data!,
      errors: {},
    };
  } catch {
    return {
      status: "failed",
      message: "Something went wrong while uploading image. Please try again",
      errors: {
        _: "Something went wrong while uploading image. Please try again",
      },
      data: null,
    };
  }
};
