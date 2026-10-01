import { Goal } from "@prisma/client";
import { goalInput } from "~/types/goal.type";
import { prisma } from "~/utils/prisma.util"

export const createUserGoal = async (userId: number, goalData: goalInput) => {

    if (!userId) {
        throw new Error("User ID is required");
    }

    const createdGoal = await prisma.goal.create({
        data: {
            userId,
            type: goalData.type,
            targetValue: goalData.targetValue,
            currentValue: goalData.currentValue ?? 0,
            completed: goalData.completed ?? false,
            exerciseId: goalData.exerciseId
        },
    });

    return createdGoal;
}

export const updateUserGoal = async (
    userId: number,
    goalId: number,
    goalData: goalInput
) => {
    if (!userId) {
        throw new Error("User ID is required");
    }

    const existingGoal = await prisma.goal.findFirst({
        where: { id: goalId, userId, isDeleted: false },
    });

    if (!existingGoal) {
        throw new Error("Goal not found");
    }

    const updatedGoal = await prisma.goal.update({
        where: { id: goalId },
        data: {
            type: goalData.type,
            targetValue: goalData.targetValue,
            currentValue: goalData.currentValue ?? 0,
            completed: goalData.completed ?? false,
            exerciseId: goalData.exerciseId
        }
    });

    return updatedGoal;
};

