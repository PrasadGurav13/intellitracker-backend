import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    const isPrismaError = typeof err?.name === "string" && err.name.startsWith("Prisma");
    const statusCode = err.statusCode || 500;
    const message = isPrismaError ? "Database request failed" : (err.message || "Internal Server Error");

    console.error("ERROR 💥:", err);

    res.status(statusCode).json({
        success: false,
        message: message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    })
}