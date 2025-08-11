import { uploadImage } from "@/common/services/api/common/image";
import { createImageUpload } from "novel";
import { toast } from "sonner";

const onUpload = (file: File) => {
  const body = new FormData();
  body.append("image", file);

  const promise = uploadImage(body);

  return new Promise((resolve, reject) => {
    toast.promise(
      promise.then(async (res) => {
        // Successfully uploaded image
        if (res.status === "success") {
          console.log(res.data);
          resolve(res.data?.url);
        } else {
          const message = res.errors?.image?.[0];
          throw new Error(message);
        }
        // if (res.status === 200) {
        //   const { url } = (await res.json()) as { url: string };
        //   // preload the image
        //   const image = new Image();
        //   image.src = url;
        //   image.onload = () => {
        //     resolve(url);
        //   };
        //   // No blob store configured
        // } else if (res.status === 401) {
        //   resolve(file);
        //   throw new Error(
        //     "`BLOB_READ_WRITE_TOKEN` environment variable not found, reading image locally instead."
        //   );
        //   // Unknown error
        // } else {
        //   throw new Error("Error uploading image. Please try again.");
        // }
      }),
      {
        loading: "Uploading image...",
        success: "Image uploaded successfully.",
        error: (e) => {
          reject(e);
          return e.message;
        },
      }
    );
  });
};

export const uploadFn = createImageUpload({
  onUpload,
  validateFn: (file) => {
    if (!file.type.includes("image/")) {
      toast.error("File type not supported.");
      return false;
    }
    if (file.size / 1024 / 1024 > 20) {
      toast.error("File size too big (max 20MB).");
      return false;
    }
    return true;
  },
});
