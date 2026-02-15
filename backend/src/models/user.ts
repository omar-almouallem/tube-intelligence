import mongoose, { Schema, type Document } from 'mongoose';
import { IUserSchema } from '@tube-intelligence/types';

const UserSchema: Schema = new Schema(
    {

        _id: { type: String, required: true },
        googleId: { type: String, required: true },
        displayName: { type: String },
        email: { type: String, required: true },
        photo: { type: String },
        googleAccessToken: { type: String, required: true },
        appAccessToken: { type: String, required: true },
    },
    {
        timestamps: true,

    });

const UserModel = mongoose.model<IUserSchema & Document>('User', UserSchema);

export default UserModel;
