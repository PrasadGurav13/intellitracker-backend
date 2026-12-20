import { User } from "@prisma/client";
import { prisma } from "~/utils/prisma.util";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import { generatePasswordResetToken, verifyPasswordResetToken } from "~/utils/jwt.util";

export const createUser = async (data: User) => {

    const userAlreadyExist = await prisma.user.findUnique({
        where:{
            email: data.email,
            isDeleted: false
        }
    })

    if (userAlreadyExist) {
        throw new Error("user already exist")
    }

    const hashedPassword = bcrypt.hashSync(data.password, 10);

    return await prisma.user.create({
        data: { ...data, lastName: data.lastName ?? "", password: hashedPassword },
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            mobileNo: true,
        }
    })
}

export const validateUser = async (email: string, pass: string) => {
    const usermail = email.trim().toLowerCase();
    
    const userData = await prisma.user.findFirst({
        where: { 
            email: usermail,
            isDeleted: false,
        }
    });
    
    if (!userData) {
        throw new Error("user not found")
    }
    
    const isPasswordValid = bcrypt.compareSync(pass, userData.password);
    if (!isPasswordValid) throw new Error('invalid Credentials')

    const { password, ...userWithoutPassword} = userData;
    return userWithoutPassword;
}

export const requestPasswordReset = async (email: string) => {
    const usermail = email.trim().toLowerCase();

    const user = await prisma.user.findFirst({
        where: {
            email: usermail,
            isDeleted: false,
        }
    });

    if (!user) {
        return null;
    }

    const resetToken = generatePasswordResetToken(user.id, user.email, user.password);
    return { resetToken };
}

export const resetPassword = async (token: string, newPassword: string) => {
    const unverified = jwt.decode(token);
    if (!unverified || typeof unverified === 'string' || typeof unverified.id !== 'number' || unverified.purpose !== 'password-reset') {
        const error: any = new Error('Invalid or expired reset token');
        error.statusCode = 400;
        throw error;
    }

    const user = await prisma.user.findFirst({
        where: {
            id: unverified.id,
            isDeleted: false,
        }
    });

    if (!user) {
        const error: any = new Error('Invalid or expired reset token');
        error.statusCode = 400;
        throw error;
    }

    try {
        verifyPasswordResetToken(token, user.password);
    } catch {
        const error: any = new Error('Invalid or expired reset token');
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);

    await prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword },
    });
}
