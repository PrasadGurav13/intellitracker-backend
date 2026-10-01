import { Router } from "express";
import { createGoals, getGoalById, getGoals, updateGoals } from "~/controllers";
import { authorizationMiddleware, } from "~/middleware";
import { validateData } from "~/middleware/validation.middleware";
import { goalValidator } from "~/middleware/validators/goal.validator";

const goalRouter = Router();

goalRouter.use(authorizationMiddleware);

goalRouter.get("/", getGoals );

goalRouter.post("/", validateData(goalValidator), createGoals );

goalRouter.get("/:id", getGoalById);

goalRouter.patch("/:id", validateData(goalValidator), updateGoals );

export default goalRouter;