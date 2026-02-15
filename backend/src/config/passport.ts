import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

import { AuthService } from '../modules/auth/auth.service';

const authService = new AuthService();

export function setupGoogleStrategy() {
    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID!,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
                callbackURL: `${process.env.BACKEND_URL}/auth/google/callback`,
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const user = await authService.validateGoogleUser(profile, accessToken);
                    return done(null, user);
                } catch (err) {
                    return done(err, undefined);
                }
            }
        )
    );

    passport.serializeUser((user, done) => done(null, user));
    passport.deserializeUser((user: any, done) => done(null, user));
}
