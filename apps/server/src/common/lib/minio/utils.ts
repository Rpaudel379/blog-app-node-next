import { MINIO_BUCKET, MINIO_ENDPOINT } from "@/common/assets/constants";
import { minioClient } from "@/common/lib/minio";
import {
  CreateBucketCommand,
  DeleteObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3ServiceException,
} from "@aws-sdk/client-s3";

export const checkBucketExists = async (
  bucketName: string
): Promise<boolean> => {
  try {
    const checkBucketCommand = new HeadBucketCommand({
      Bucket: bucketName,
    });

    await minioClient.send(checkBucketCommand);
    return true;
  } catch (error: any) {
    if (error.name === "NotFound" || error.name === "NoSuchBucket") {
      return false;
    }
    console.log(error);
    throw Error(
      `Something went wrong with checkBucketExists(): ${(error as any).message}`
    );
  }
};

export const createBucket = async (bucketName: string) => {
  try {
    const command = new CreateBucketCommand({
      Bucket: bucketName,
    });

    await minioClient.send(command);
  } catch (error) {
    if (error instanceof S3ServiceException) {
      console.log("S3 error: ", error.message);
    }
    throw Error(
      `Something went wrong with createBucket(): ${(error as any).message}`
    );
  }
};

export const uploadObject = async (
  bucketName: string,
  key: string,
  body: Buffer
) => {
  try {
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
    });
    await minioClient.send(command);
  } catch (error) {
    if (error instanceof S3ServiceException) {
      console.log("S3 error: ", error.message);
    }
    throw Error(
      `Something went wrong with uploadFile(): ${(error as any).message}`
    );
  }
};

export const deleteObject = async (bucketName: string, key: string) => {
  try {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    });
    await minioClient.send(command);
  } catch (error) {
    if (error instanceof S3ServiceException) {
      console.log("S3 error: ", error.message);
    }
    throw Error(
      `Something went wrong with deleteFile(): ${(error as any).message}`
    );
  }
};

export const generateObjectKey = (filename: string) => {
  if (filename) {
    return Date.now() + "-" + filename;
  } else {
    return Date.now() + "-" + "nofilename";
  }
};

export const generateObjectUrl = (objectId: string) => {
  const slash = MINIO_ENDPOINT[MINIO_ENDPOINT.length - 1] === "/" ? "" : "/";

  return `${MINIO_ENDPOINT}${slash}${MINIO_BUCKET}/${objectId}`;
};
