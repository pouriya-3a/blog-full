console.log("object");

import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";
import morgan from "morgan";
import { catchError, HandleERROR } from "vanta-api";

// Import Swagger setup
import setupSwagger from "./SwaggerSetup.js";

// routes
import {
  authRouter,
  categoryRouter,
  commentRouter,
  postRouter,
  uploadRouter,
  userRouter,
} from "./Routes/Routes.js";
import isAdmin from "./MiddleWare/isAdmin.js";
import handleValidationErrors from "./Validation/HandleErrorVn.js";

const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

// normalization settings
const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use(express.static("Public"));

// Setup Swagger documentation
setupSwagger(app);

// Routes
app.use("/api/categories", categoryRouter);
app.use("/api/comments", commentRouter);
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/uploads", isAdmin, uploadRouter);
app.use(handleValidationErrors)
app.use((req, res, next) => {
  return new HandleERROR("not found", 404);
});

app.use(catchError);

export default app;