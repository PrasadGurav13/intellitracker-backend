import { Router } from "express";
import { forgotPasswordController, loginController, resetPasswordController, signupController } from "~/controllers";
import { forgotPasswordValidator, loginValidator, resetPasswordValidator, signupValidator } from "~/middleware";
import { validateData } from "~/middleware/validation.middleware";


const authRouter = Router();

authRouter.post("/login", validateData(loginValidator), loginController);

authRouter.post("/signup", validateData(signupValidator), signupController);

authRouter.post("/forgot-password", validateData(forgotPasswordValidator), forgotPasswordController);

authRouter.post("/reset-password", validateData(resetPasswordValidator), resetPasswordController);

export default authRouter;