import {
    IVideoInput,
    IVideosSchema,
} from '@tube-intelligence/types';
import mongoose from 'mongoose';

import VideosModel from '../../models/video';

export class MongoVideosRepository {
    async insertVideos(video: IVideoInput, googleId: string, channelId: string) {
        const newVideo = {
            _id: new mongoose.Types.ObjectId().toString(),
            googleId: googleId,
            channelId: channelId,
            ...video,
        };
        await VideosModel.create(newVideo);
        return this.getVideoByIdAndGoogleId(newVideo.videoId, googleId);
    }
    async updateVideoByIdAndGoogleId(videoId: string, googleId: string, newData: Partial<IVideosSchema>): Promise<IVideosSchema | any> {
        const updatedVideo = await VideosModel.findOneAndUpdate(
            {
                videoId: videoId,
                googleId: googleId
            },
            { $set: newData },
            { new: true }
        );

        return updatedVideo;
    }
    async getVideoByIdAndGoogleId(videoId: string, googleId: string) {
        const video = await VideosModel.findOne({ googleId: googleId, videoId: videoId });
        return video;
    }


}