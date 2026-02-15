import { IChannelSchema, IUserSchema, type IVideoInput } from "@tube-intelligence/types";

import { MongoVideosRepository } from "../../../infrastructure/repositories/videos-repo";
import { MongoUserRepository } from "../../../infrastructure/repositories/user-repo";
import { MongoChannelRepository } from "../../../infrastructure/repositories/channel-repo";

import { prepareFieldsToUpdate } from "./videos-maper";



export class VideosService {
    private videosRepository: MongoVideosRepository;
    private userRepository: MongoUserRepository
    private channelRepository: MongoChannelRepository


    constructor() {
        this.videosRepository = new MongoVideosRepository();
        this.userRepository = new MongoUserRepository();
        this.channelRepository = new MongoChannelRepository()
    }
    async insertVideos(googleId: string, videos: IVideoInput[], channelId: string) {
        const results = [];
        for (const video of videos) {
            const existingVideo = await this.videosRepository.getVideoByIdAndGoogleId(video.videoId, googleId)
            if (existingVideo) {
                const fields = prepareFieldsToUpdate(existingVideo, video);
                const updated = await this.videosRepository.updateVideoByIdAndGoogleId(
                    existingVideo.videoId,
                    googleId,
                    fields
                );


                results.push(updated);
            }
            else {
                const createdVideo = await this.videosRepository.insertVideos(video, googleId, channelId)
                results.push(createdVideo);
            }
        }
        return results;

    }
    async getChannelIdByGoogleId(googleId: string) {
        const channel = await this.channelRepository.getChannelByGoogleId(googleId)
        return channel.channelId
    }

    async getGoogleAccessToken(googleId: string) {
        const googleAccessToken = await this.userRepository.getUserByGoogleId(googleId)
        return googleAccessToken
    }

}
