import { ICommentsSchema, type ICommentsInput } from "@tube-intelligence/types";

import { MongoCommentsRepository } from "../../../infrastructure/repositories/comments-repo";
import { MongoUserRepository } from "../../../infrastructure/repositories/user-repo";

import { prepareFieldsToUpdate } from "./comments-maper";



export class CommentsService {
    private commentsRepository: MongoCommentsRepository;
    private usersRepository: MongoUserRepository;


    constructor() {
        this.commentsRepository = new MongoCommentsRepository();
        this.usersRepository = new MongoUserRepository();
    }
    async insertComment(googleId: string, commentId: string, videoId: string, commentData: ICommentsInput): Promise<ICommentsSchema> {
        const existingComment = await this.commentsRepository.getCommentByIdAndGoogleId(googleId, commentId)
        const createdComment = await this.commentsRepository.insertComments(commentData, googleId, videoId)
        if (existingComment) {
            const fieldsToUpdate = prepareFieldsToUpdate(existingComment, commentData);

            const updatedComment = await this.commentsRepository.updateCommentByIdAndGoogleId(existingComment._id, existingComment.googleId, fieldsToUpdate)
            if (!updatedComment) {
                return updatedComment
            }
            return updatedComment
        }
        return createdComment
    }
    async getAllCommentsByGoogleId(googleId: string) {
        const allComents = await this.commentsRepository.getCommentsByGoogleId(googleId);
        return allComents;
    }

    async getCommentsByVideoId(googleId: string, videoId: string) {
        return await this.commentsRepository.getCommentsByVideoId(googleId, videoId);
    }
    async getGoogleAccessToken(googleId: string) {
        const googleAccessToken = await this.usersRepository.getUserByGoogleId(googleId)
        return googleAccessToken
    }
    async deleteComment(googleId: string, commentId: string) {
        await this.commentsRepository.deleteCommentByIdAndGoogleId(googleId, commentId);
    }

    async hideComment(googleId: string, commentId: string) {
        await this.commentsRepository.hideCommentByIdAndGoogleId(googleId, commentId);
    }


    async getCommentsWithVideo(googleId: string) {
        return this.commentsRepository.getCommentsWithVideo(googleId);
    }
}
