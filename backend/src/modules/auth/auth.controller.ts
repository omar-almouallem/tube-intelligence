import express, { Request, Response } from 'express';
import passport from 'passport';
import { AuthService } from '../auth/auth.service';

const router = express.Router();
const authService = new AuthService();

router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email', 'https://www.googleapis.com/auth/youtube.force-ssl'
    ],
    prompt: 'consent'

}));


router.get(
    '/google/callback',
    passport.authenticate('google', {
        session: false,
        failureRedirect: '/login'
    }),
    async (req: Request, res: Response) => {
        try {
            const googleUser = req.user as any;

            const { appAccessToken } = await authService.registerUser(
                googleUser,
                googleUser.accessToken
            );

            res.send(`
                <html>
                  <body>
                    <script>
                      window.opener.postMessage(
                        { appAccessToken: "${appAccessToken}" },
                        "http://localhost:4200"
                      );
                      window.close();
                    </script>
                    <p>Logging in...</p>
                  </body>
                </html>
            `);
        } catch (err) {
            console.error('Error during Google callback:', err);
            return res.redirect('/login');
        }
    }
);


export default router;
