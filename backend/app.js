import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";

dotenv.config({ quiet: true });

const app = express();
const allowedOrigins = new Set([
  "http://localhost:5173",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/api/students", studentRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "ok" });
});

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Student Management API" });
});

app.use(errorHandler);

export default app;
