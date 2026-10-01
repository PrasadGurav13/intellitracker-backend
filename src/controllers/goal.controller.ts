import { Response } from "express";
import { authRequest } from "~/middleware";
import { createUserGoal, updateUserGoal } from "~/services/goal.service";
import { createUserWorkout, updateUserWorkout } from "~/services/workout.service";
import { catchAsync } from "~/utils/catchAsync.util";
import { prisma } from "~/utils/prisma.util";

export const getGoals = catchAsync(async (req: authRequest, res: Response) => {
    const userId = req.user?.id;
    
    const goals = await prisma.goal.findMany({
        where: {
            userId: userId
        },
        include: {
            exercise: true,
        }
    });
    res.status(200).json({
        success: true,
        data: goals
    })
}) 

export const getGoalById = catchAsync(async (req: authRequest, res: Response) => {
    const { id } = req.params;
    
    const goal = await prisma.goal.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            exercise: true,
        }
    })

    res.status(200).json({
        success: true,
        data: goal
    })
}) 

export const createGoals = catchAsync(async (req: authRequest, res: Response) => {
    const userId = req.user?.id;
    const goalData = req.body;

    const createdGoal = await createUserGoal(userId!, goalData);

    res.status(201).json({
        success: true,
        data: createdGoal
    })
})

export const updateGoals = catchAsync(async (req: authRequest, res: Response) => {
    const userId = req.user?.id;
    const goalData = req.body;
    const { id } = req.params;

    const updatedGoal = await updateUserGoal(userId!, Number(id), goalData);

    res.status(200).json({
        success: true,
        data: updatedGoal
    })
})