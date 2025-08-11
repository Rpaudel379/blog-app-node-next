import { connectDB } from "@/common/lib/db";
import fs from "fs";
import { loader } from "@/loader";
import { initMinio } from "@/common/lib/minio";

(async () => {
  process.on("exit", (code: number) => {
    console.log("process exited with code:", code);
  });

  process.on("uncaughtException", (error: Error) => {
    console.log("uncaughtException :=>", error);
    process.exit(1);
  });

  try {
    await connectDB();
    initMinio();

    loader();
  } catch (error) {
    console.error(`Error starting server: `, error);
    process.exit(1);
  }
})();
