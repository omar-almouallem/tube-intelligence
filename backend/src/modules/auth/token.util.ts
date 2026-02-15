import jwt from 'jsonwebtoken';

export function generateAppToken(payload: any) {
    return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '7d' });
}
