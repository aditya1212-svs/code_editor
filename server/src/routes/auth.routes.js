import { Router } from "express";
import { validate } from "../middleware/validate.middleware.js";
import { registerSchema, loginSchema } from "../schema/validate.schema.js";
import {registerController, loginUserController} from "../controller/user.controller.js";


const authRouter = Router();

authRouter
  .route("/register")
  .post(validate(registerSchema),registerController);

  authRouter
    .route("/login")
    .post(validate(loginSchema), loginUserController);

 
export { authRouter };
