import jwt from "jsonwebtoken";

export const generateToken = async (payload: any, expiry: '30d') => {

    const secret = process.env['JWT_SECRET']
    const accessToken = jwt.sign(payload, secret, { expiresIn: expiry});
    return {
        accessToken
    };
}

export const verifyToken = async ( token: string) : Promise<any> => {

    const secret = process.env['JWT_SECRET']
    try {    
        const decodedToken = jwt.verify( token , secret, {complete: true, ignoreExpiration: false});
        return decodedToken;
    } catch(error) {
        console.error(error);
        throw error
    }
}

export const generatePasswordResetToken = (userId: number, email: string, passwordHash: string): string => {
    const baseSecret = process.env['JWT_SECRET'];
    if (!baseSecret) {
        throw new Error('JWT_SECRET is not configured');
    }
    return jwt.sign(
        { id: userId, email, purpose: 'password-reset' },
        `${baseSecret}${passwordHash}`,
        { expiresIn: '15m' }
    );
}

export const verifyPasswordResetToken = (token: string, passwordHash: string): jwt.JwtPayload => {
    const baseSecret = process.env['JWT_SECRET'];
    if (!baseSecret) {
        throw new Error('JWT_SECRET is not configured');
    }
    const decoded = jwt.verify(token, `${baseSecret}${passwordHash}`);
    if (typeof decoded === 'string' || decoded.purpose !== 'password-reset') {
        throw new Error('Invalid reset token');
    }
    return decoded;
}