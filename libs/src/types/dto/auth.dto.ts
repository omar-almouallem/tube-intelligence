import { IUserSchema } from '../db/collection/user-schema.js';

export interface IBasicSignupInput {
    email: string;
    password: string;
}
export interface IBasicLoginInput {
    email: string;
    password: string;
}
export interface IBasicGitHubTokenInput {
    githubToken: string;
    userId: string;
}

export type IInsertUserInput = Omit<IUserSchema, "_id">


export type IUpdateUserInput = Partial<IUserSchema>;