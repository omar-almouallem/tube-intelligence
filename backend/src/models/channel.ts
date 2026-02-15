import mongoose, { Schema, type Document } from 'mongoose';

import { IChannelSchema } from '@tube-intelligence/types';

const ChannelSchema: Schema = new Schema(
    {
        _id: { type: String, required: true },
        googleId: { type: String, required: true },
        channelId: { type: String },
        title: { type: String, required: true },
        description: { type: String },
        thumbnailUrl: { type: String, required: true },
        videoCount: { type: Number, required: true },
        subscriberCount: { type: Number, required: true },
        viewCount: { type: Number || String, required: true },
    });

const ChannelModel = mongoose.model<IChannelSchema & Document>('Channel', ChannelSchema);

export default ChannelModel;


