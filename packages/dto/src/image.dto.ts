import { z } from "zod";
import { IdSchema } from "./common.dto";

// this will come from multer middleware
export const imageMetadataSchemaDTO = z.object(
  {
    originalname: z.string(),
    encoding: z.string(),
    mimetype: z.string(),
    // path: z.string(),
    size: z.number(),
  },

  {
    required_error: "Atleast one image is required",
  }
);
export const imageMetadataDTO = imageMetadataSchemaDTO
  .merge(
    z.object({
      id: IdSchema,
      createdAt: z.date(),
      updatedAt: z.date(),
      url: z.string(),
    })
  )
  .omit({
    encoding: true,
    mimetype: true,
    size: true,
  });

export type ImageMetadataSchemaDTO = z.infer<typeof imageMetadataSchemaDTO>;
export type ImageMetadataDTO = z.infer<typeof imageMetadataDTO>;

// export const imagesMetadataSchemaDTO = z
//   .array(imageMetadataSchemaDTO, {
//     required_error: "this field is requird"
//   })
//   .nonempty("atleast one image field is required");

// export const imagesMetadataDTO = z.array(imageMetadataDTO).default([]);

// export type ImagesMetadataSchemaDTO = z.infer<typeof imagesMetadataSchemaDTO>;
// export type ImagesMetadataDTO = z.infer<typeof imagesMetadataDTO>;
