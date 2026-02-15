import { IUserSchema } from "@tube-intelligence/types";


export function mapGoogleProfile(profile: any): Pick<IUserSchema, 'googleId' | 'email' | 'displayName' | 'photo'> {
    return {
        googleId: profile.id,
        email: profile.emails?.[0]?.value,
        displayName: profile.displayName,
        photo: profile.photos?.[0]?.value
    };
}

export function prepareFieldsToUpdate(
    existingUser: IUserSchema,
    newData: Partial<IUserSchema>,
    appAccessToken: string
): Partial<IUserSchema> {
    const fieldsToUpdate: Partial<IUserSchema> = {};
    if (newData.displayName && existingUser.displayName !== newData.displayName) {
        fieldsToUpdate.displayName = newData.displayName;
    }

    if (newData.photo && existingUser.photo !== newData.photo) {
        fieldsToUpdate.photo = newData.photo;
    }

    if (newData.googleAccessToken && existingUser.googleAccessToken !== newData.googleAccessToken) {
        fieldsToUpdate.googleAccessToken = newData.googleAccessToken;
    }
    fieldsToUpdate.appAccessToken = appAccessToken;
    return fieldsToUpdate;
}

export function createNewUser(
    googleData: Pick<IUserSchema, 'googleId' | 'email' | 'displayName' | 'photo'>,
    googleAccessToken: string,
    appAccessToken: string
) {
    return {
        googleId: googleData.googleId,
        email: googleData.email,
        displayName: googleData.displayName,
        photo: googleData.photo,
        googleAccessToken,
        appAccessToken,

    };
}