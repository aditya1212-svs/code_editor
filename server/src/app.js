import express from "express";
import { authRouter } from "./routes/auth.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "api is running",
  });
});

app.use("/api/v1/user", authRouter);

export { app };
