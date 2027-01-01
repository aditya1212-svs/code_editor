import express from "express";
import { authRouter } from "./routes/auth.routes.js";
import {errorHandler} from "./middleware/error.middleware.js";
import { docRouter } from "./routes/document.routes.js";
import {createServer} from 'node:http';
import {Server} from "socket.io";
import cors from "cors";
import AppError from "./utils/appError.js";




const app = express();
app.use(cors());

const server = createServer(app);
const io = new Server(server,{
  cors:{
    origin: "*"
  }
});



app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "api is running",
  });
});



app.use("/api/v1/user", authRouter);
app.use("/api/v1",docRouter )
app.use(errorHandler);


export { app ,server,io};

