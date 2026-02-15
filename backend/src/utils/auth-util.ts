import { Request } from 'express';

import { decodeToken } from './string-utils';

export const getGoogleIdFromAccessToken = (req: Request): any => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new Error('Authorization header is missing');
    }
    const token = authHeader.split(' ')[1];
    return decodeToken(token);
};