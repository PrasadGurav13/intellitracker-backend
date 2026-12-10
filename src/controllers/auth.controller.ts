import {prisma} from '../utils/prisma.util'
import bcrypt from 'bcrypt'
import {NextFunction, Request, Response} from 'express'
import { createUser, requestPasswordReset, resetPassword, validateUser } from '~/services/auth.service';
import { catchAsync } from '~/utils/catchAsync.util';
import { generateToken } from '~/utils/jwt.util';

export const signupController = catchAsync(async ( req: Request, res: Response, next: NextFunction ) => {
    const email = req.body.email.trim().toLowerCase();

    const userData = await createUser({...req.body, email})
    const token = await generateToken(userData, '30d');

    return res.status(201).json({
        token,
        userData
    })
});

export const loginController = catchAsync(async (req: Request, res: Response) =>{
    const { email, password } = req.body;
    const usermail = email.trim().toLowerCase();

    const userData = await validateUser(usermail, password);
    const token = await generateToken(userData, '30d');

    return res.json({
        token,
        userData
    });
});

export const forgotPasswordController = catchAsync(async (req: Request, res: Response) => {
    const { email } = req.body;
    const result = await requestPasswordReset(email);

    // TODO: Send reset instructions via email provider when configured
    return res.json({
        message: "If an account with that email exists, password reset instructions have been sent.",
        ...(process.env.NODE_ENV !== "production" && result ? { resetToken: result.resetToken } : {}),
    });
});

export const resetPasswordController = catchAsync(async (req: Request, res: Response) => {
    const { token, newPassword } = req.body;
    await resetPassword(token, newPassword);

    return res.json({
        message: "Password has been reset successfully.",
    });
});