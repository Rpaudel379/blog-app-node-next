import {
  MINIO_ACCESS_KEY,
  MINIO_BUCKET,
  MINIO_ENDPOINT,
  MINIO_REGION,
  MINIO_SECRET_KEY,
} from "@/common/assets/constants";
import { checkBucketExists, createBucket } from "@/common/lib/minio/utils";
import { S3Client } from "@aws-sdk/client-s3";

export const minioClient = new S3Client({
  endpoint: MINIO_ENDPOINT,
  credentials: {
    accessKeyId: MINIO_ACCESS_KEY,
    secretAccessKey: MINIO_SECRET_KEY,
  },
  region: MINIO_REGION,
  forcePathStyle: true,
});

export const initMinio = async () => {
  const bucketExists = await checkBucketExists(MINIO_BUCKET);
  if (!bucketExists) {
    createBucket(MINIO_BUCKET);
  }
};
