import jwt, { JwtPayload } from 'jsonwebtoken';

export function createJwtAppToken(
    payload: any
): string {
    return jwt.sign(payload, "25T1E87ZDBYI8", { expiresIn: '7d' });
}

export function decodeToken(token: string) {
    const googleId = jwt.decode(token);
    return googleId;
}

