import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use("/api/students", studentRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

app.use(errorHandler);

export default app;
