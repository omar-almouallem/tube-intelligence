import mongoose, { Schema, type Document } from 'mongoose';

import { IVideosSchema } from '@tube-intelligence/types';

const VideosSchema: Schema = new Schema(
    {
        _id: { type: String, required: true },
        googleId: { type: String, required: true },
        channelId: { type: String, required: true },
        videoId: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String },
        publishedAt: { type: String, required: true },
        thumbnails: {
            default: { type: String },
            medium: { type: String },
            high: { type: String },
        },
    },
);


const VideosModel = mongoose.model<IVideosSchema & Document>('Videos', VideosSchema);

export default VideosModel;



