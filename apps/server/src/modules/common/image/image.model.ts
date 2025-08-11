import mongoose, { Document } from "mongoose";
import { ImageMetadataSchemaDTO } from "@image/image.dto";

export interface ImageMetadataEntity extends ImageMetadataSchemaDTO, Document {
  objectId: string;
  url: string;
}

const imageMetadataSchema = new mongoose.Schema<ImageMetadataEntity>(
  {
    originalname: {
      type: String,
      required: true,
    },
    encoding: {
      type: String,
      required: true,
    },
    mimetype: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    objectId: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const ImageMetadata = mongoose.model<ImageMetadataEntity>(
  "ImageMetadata",
  imageMetadataSchema
);

export default ImageMetadata;
