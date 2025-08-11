"use client";

import { uploadImageAction } from "@common/services/actions/common/image";
import { ImageMetadataDTO } from "@packages/dto";
import { useState } from "react";
import { toast } from "sonner";
import { customActionPromise } from "../utils/utils";

type UploadOptions = {
  onStart?: () => void;
  onSuccess?: (data: ImageMetadataDTO) => void;
  onError?: (error: Error | unknown) => void;
  useToast?: boolean;
  loadingMessage?: string;
  successMessage?: string;
  getErrorMessage?: (error: unknown) => string;
};

export const useImageUpload = (defaultOptions?: UploadOptions) => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    if (!file) return;

    const {
      onStart,
      onSuccess,
      onError,
      useToast = true,
      loadingMessage = "Uploading...",
      successMessage = "Image Uploaded",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      getErrorMessage = (error: any) => {
        if (error instanceof Error) {
          return error.message;
        }
        return String(error);
      },
    } = { ...defaultOptions };

    try {
      setUploading(true);
      if (onStart) onStart();

      const uploadPromise = uploadImageAction(file);

      if (useToast) {
        toast.promise(customActionPromise(uploadPromise), {
          loading: loadingMessage,
          success: (data) => {
            if (onSuccess) onSuccess(data!);
            return successMessage;
          },
          error: (error) => {
            if (onError) onError(error);
            return getErrorMessage(error);
          },
          finally: () => setUploading(false),
        });
      } else {
        const data = await uploadPromise;
        if (data.status === "success") {
          if (onSuccess) onSuccess(data.data!);
        } else {
          if (onError) onError(data.message);
        }
      }
    } catch (error) {
      setUploading(false);
      if (onError) onError(error);
      if (useToast) {
        toast.error(getErrorMessage(error));
      }
    }
  };

  return {
    handleUpload,
    uploading,
  };
};
