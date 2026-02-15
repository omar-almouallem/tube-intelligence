import mongoose, { Schema, type Document } from 'mongoose';

import { ICommentsSchema } from '@tube-intelligence/types';

const CommentsSchema: Schema = new Schema(
    {
        _id: { type: String, required: true },
        googleId: { type: String, required: true },
        videoId: { type: String, required: true },
        commentId: { type: String, required: true },
        text: { type: String, required: true },
        author: { type: String },
        publishedAt: { type: String },
        likeCount: { type: Number, default: 0 },
        sentiment: {
            type: String,
            enum: ["positive", "negative", "neutral"],
            default: "neutral",
        },
        sentimentScore: { type: Number, default: 0 },

    },
);




const CommentsModel = mongoose.model<ICommentsSchema & Document>('Comments', CommentsSchema);

export default CommentsModel;



