export interface IUserSchema {
    _id: string;
    googleId: string | null;
    displayName: string;
    email: string;
    photo: string;
    googleAccessToken: string;
    appAccessToken: string;

}