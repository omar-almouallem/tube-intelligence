import {
    ICommentsInput,
    ICommentsSchema,
} from '@tube-intelligence/types';
import mongoose from 'mongoose';

import CommetsModel from '../../models/comments';

export class MongoCommentsRepository {
    async insertComments(comment: ICommentsInput, googleId: string, videoId: string): Promise<ICommentsSchema | any> {
        const newComment = {
            _id: new mongoose.Types.ObjectId().toString(),
            googleId: googleId,
            videoId: videoId,
            ...comment,
        };
        await CommetsModel.create(newComment);
        return this.getCommentByIdAndGoogleId(googleId, newComment.commentId,);
    }
    async updateCommentByIdAndGoogleId(commentId: string, googleId: string, newData: Partial<ICommentsSchema>): Promise<ICommentsSchema | any> {
        const updatedComment = await CommetsModel.findOneAndUpdate(
            {
                commentId: commentId,
                googleId: googleId
            },
            { $set: newData },
            { new: true }
        );

        return updatedComment;
    }
    async getCommentsByGoogleId(googleId: string) {
        const comment = await CommetsModel.find({ googleId: googleId });
        return comment
    }

    async getCommentsByVideoId(googleId: string, videoId: string) {
        const comment = await CommetsModel.find({ googleId: googleId, videoId: videoId })

        return comment
    }
    async getCommentByIdAndGoogleId(googleId: string, commentId: string,) {
        const comment = await CommetsModel.findOne({ googleId: googleId, commentId: commentId });
        return comment;
    }
    async hideCommentByIdAndGoogleId(googleId: string, commentId: string): Promise<ICommentsSchema | any> {
        await CommetsModel.updateOne(
            {
                commentId: commentId,
                googleId: googleId
            },
            { $set: { isHidden: true } },

        )
    }
    async deleteCommentByIdAndGoogleId(googleId: string, commentId: string) {
        await CommetsModel.deleteOne(
            {
                commentId: commentId,
                googleId: googleId
            })
    }

    async getCommentsWithVideo(googleId: string) {
        return CommetsModel.aggregate([
            {
                $match: { googleId },
            },
            {
                $lookup: {
                    from: 'videos',
                    localField: 'videoId',
                    foreignField: 'videoId',
                    as: 'video',
                },
            },
            {
                $unwind: {
                    path: '$video',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $project: {
                    commentId: 1,
                    text: 1,
                    author: 1,
                    publishedAt: 1,
                    likeCount: 1,
                    sentiment: 1,
                    sentimentScore: 1,
                    video: {
                        title: '$video.title',
                        thumbnail: '$video.thumbnails.medium',
                        videoId: '$video.videoId',
                    },
                },
            },
        ]);
    }



}