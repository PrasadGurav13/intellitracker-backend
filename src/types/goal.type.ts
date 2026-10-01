import { GoalType } from "@prisma/client";

export type goalInput = {
    type: GoalType;
    targetValue: number;
    currentValue?: number;
    completed?: boolean;
    exerciseId?: number;
};
