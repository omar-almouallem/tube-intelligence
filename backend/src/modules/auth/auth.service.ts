import { IUserSession, IUserSchema, IInsertUserInput } from "@tube-intelligence/types";

import { createJwtAppToken } from '../../utils/string-utils';

import { MongoUserRepository } from "../../infrastructure/repositories/user-repo";

import { createNewUser, prepareFieldsToUpdate } from "./user-mapper";
import { UserEntity } from "./user.entity";
import { generateAppToken } from "./token.util";

export class AuthService {
    private userRepository: MongoUserRepository;

    constructor() {
        this.userRepository = new MongoUserRepository();
    }

    async validateGoogleUser(profile: any, accessToken: string): Promise<IUserSession> {
        const userEntity = UserEntity.fromGoogle(profile);
        const session: IUserSession = {
            ...userEntity,
            accessToken,
        };
        return session;
    }

    async registerUser(profile: any, googleAccessToken: string): Promise<IUserSchema> {

        const { googleId, email, displayName, photo } = profile;
        const existingUser = await this.userRepository.getUserByEmail(email);
        const appAccessToken = createJwtAppToken({ googleId })
        if (existingUser) {
            const fieldsToUpdate = prepareFieldsToUpdate(existingUser, { displayName, photo, googleAccessToken }, appAccessToken);
            const updatedUser = await this.userRepository.updateUserByEmail(existingUser.email, fieldsToUpdate)
            return updatedUser
        }
        const newUser = createNewUser(
            { googleId, email, displayName, photo },
            googleAccessToken,
            appAccessToken
        );
        const createdUser = await this.userRepository.insertUser(newUser);
        return createdUser;
    }

    async getUserById(id: string) {
        const user = await this.userRepository.getUserById(id)
        return user
    }
    // async generateJwt(user: IUserSession): Promise<string> {
    //     return generateAppToken({ googleId: user.googleId, email: user.email });
    // }
}
