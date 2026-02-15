import { IChannelSchema } from '../collection/channel-schema.js';
import type { IUserSchema } from '../collection/user-schema.js';



export interface IChannelRepository {
    getChannelByGoogleId(googleId: string): Promise<IChannelSchema>;
    // getUserByEmail(email: string): Promise<IUserSchema | undefined>;
    insertChannel(googleId: string, channelData: Partial<IChannelSchema>): Promise<IChannelSchema>;
    // insertToken(id: string, token: string): Promise<IUserSchema>;
    // updateUserById(id: string, data: IUpdateUserInput): Promise<IUserSchema>;
    // getUserByGoogleId(googleId: string): Promise<IUserSchema | any>;
    // getAllUser(): Promise<IUserSchema[]>;
}