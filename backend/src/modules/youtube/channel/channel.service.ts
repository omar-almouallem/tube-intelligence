import { IChannelSchema } from "@tube-intelligence/types";

import { MongoChannelRepository } from "../../../infrastructure/repositories/channel-repo";
import { MongoUserRepository } from "../../../infrastructure/repositories/user-repo";

import { prepareFieldsToUpdate } from "./channel-maper";



export class ChannelService {
    private channelRepository: MongoChannelRepository;
    private userRepository: MongoUserRepository


    constructor() {
        this.channelRepository = new MongoChannelRepository();
        this.userRepository = new MongoUserRepository();
    }

    async insertChannel(googleId: string, channelData: Partial<IChannelSchema>) {
        const existingChannel = await this.channelRepository.getChannelByGoogleId(googleId)

        if (existingChannel) {
            const fieldsToUpdate = prepareFieldsToUpdate(existingChannel, channelData);

            if (Object.keys(fieldsToUpdate).length === 0) {
                return existingChannel;
            }

            const updatedChannel =
                await this.channelRepository.updateChannelBychannelId(
                    existingChannel.channelId,
                    fieldsToUpdate
                );

            return updatedChannel ?? existingChannel;
        }

        // إذا ما في قناة → أنشئها
        return this.channelRepository.insertChannel(googleId, channelData);
    }

    async getGoogleAccessToken(googleId: string) {
        const googleAccessToken = await this.userRepository.getUserByGoogleId(googleId)
        return googleAccessToken
    }

}
