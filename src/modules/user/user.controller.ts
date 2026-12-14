import { Router } from "express";
import { Validation } from "../../common/middleware/validtion";
import UserService from "./user.service";

const userRouter = Router();


userRouter.get("/signin",UserService.signIn);

export default userRouter;
