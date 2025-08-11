import express, { Request, Response } from "express";
import path from "path";
import cors from "cors";
import routes from "@/routes";
import {
  globalError,
  mongoError,
  mutlerError,
  zodError,
} from "@middlewares/errors";
import { FRONTEND_URL, PORT } from "@common/assets/constants";

export const expressApp = () => {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors({ origin: FRONTEND_URL }));

  // routes
  app.get("/health", (_: Request, res: Response) => {
    res.status(200).json("ok");
  });

  app.use("/api/v1", routes);

  // console.log(path.join(__dirname, "../", "./uploads"));
  app.use("/uploads", express.static(path.resolve("./uploads")));

  // middlewares
  app.use(mutlerError);
  app.use(zodError);
  app.use(mongoError);
  app.use(globalError);

  app.listen(PORT, () => {
    console.log(`server running on port ${PORT || 8080}`);
  });
};
