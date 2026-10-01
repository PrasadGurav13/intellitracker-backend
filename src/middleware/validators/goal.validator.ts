import z from "zod";

export const goalValidator = z.object({
    type: z.enum(["lift_weight","workout_frequency", "body_weight"]).nonoptional(),
    exerciseId: z.number().optional(),
    targetValue: z.float32().nonoptional,
    currentValue: z.float32().nonoptional,
    completed: z.boolean().nonoptional(),
});