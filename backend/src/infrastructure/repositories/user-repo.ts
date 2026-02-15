import {
    IInsertUserInput,
    IUserRepository,
    IUserSchema,
} from '@tube-intelligence/types';
import mongoose from 'mongoose';

import UserModel from '../../models/user';

export class MongoUserRepository implements IUserRepository {
    async insertUser(user: IInsertUserInput): Promise<IUserSchema> {
        const newUser = {
            _id: new mongoose.Types.ObjectId().toString(),
            ...user,
        };
        await UserModel.create(newUser);
        return this.getUserById(newUser._id);
    }
    async updateUserByEmail(email: string, newData: Partial<IUserSchema>): Promise<IUserSchema | any> {
        const updatedUser = await UserModel.findOneAndUpdate(
            { email: email },
            { $set: newData },
            { new: true }
        );

        return updatedUser;
    }
    async getUserByEmail(email: string): Promise<IUserSchema | undefined> {
        const user = await UserModel.findOne({ email: email });
        if (user) { return user }
        else { return undefined }
    }
    getUserById(id: string): any {
        const user = UserModel.findById({ _id: id });
        return user;
    }

    async getUserByGoogleId(googleId: string) {
        const user = await UserModel.findOne({ googleId: googleId });
        return user?.googleAccessToken
    }
}