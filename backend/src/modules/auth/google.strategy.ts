import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { IUserSession } from "@tube-intelligence/types";
import { AuthService } from './auth.service';
import { mapGoogleProfile } from './user-mapper';


const authService = new AuthService();

export function setupGoogleStrategy() {
    passport.use(
        new GoogleStrategy(
            {
                clientID: '46978844481-ftten3441nrd3qhb9md8oqi7sshmvbpi.apps.googleusercontent.com',
                clientSecret: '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',
                callbackURL: 'http://localhost:3000/auth/google/callback',
                scope: [
                    'profile',
                    'email',
                    'https://www.googleapis.com/auth/youtube.force-ssl'
                ],

            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const profileMap = mapGoogleProfile(profile);
                    await authService.validateGoogleUser(profile, accessToken);
                    const user = await authService.registerUser(profileMap, accessToken);
                    done(null, user);
                } catch (err) {
                    done(err, undefined);
                }
            },
        ),
    );
    GoogleStrategy.prototype.authorizationParams = function (options) {
        return {
            prompt: 'consent'
        };
    };
    passport.serializeUser((user: any, done) => done(null, user._id));
    passport.deserializeUser((user: any, done) => done(null, user));



}