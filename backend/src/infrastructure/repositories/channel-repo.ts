import {
    IChannelSchema,
    IChannelRepository,

} from '@tube-intelligence/types';
import mongoose from 'mongoose';
import ChannelModel from '../../models/channel';

export class MongoChannelRepository implements IChannelRepository {
    async insertChannel(googleId: string, channelData: Partial<IChannelSchema>): Promise<IChannelSchema> {
        const channel = {
            _id: new mongoose.Types.ObjectId().toString(),
            googleId: googleId,
            ...channelData,
        };
        await ChannelModel.create(channel);
        return this.getChannelByGoogleId(channel.googleId);
    }

    async getChannelByGoogleId(googleId: string): Promise<any> {
        const channel = await ChannelModel.findOne({ googleId: googleId });
        return channel;
    }



    async updateChannelBychannelId(channelId: string, newData: Partial<IChannelSchema>): Promise<IChannelSchema | any> {
        const updatedChannel = await ChannelModel.findOneAndUpdate(
            { channelId: channelId },
            { $set: newData },
            { new: true }
        );
        return updatedChannel;
    }
    // async getUserByGoogleId(googleId: string): Promise<IUserSchema | any> {
    //     const user = await UserModel.findOne({ googleId: googleId })
    //     if (!user) {
    //         return undefined
    //     }
    //     return user.googleId
    // }
}

