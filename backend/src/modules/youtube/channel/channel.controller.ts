import express, { Response, Request } from 'express';

import { ChannelService } from './channel.service';

import { getGoogleIdFromAccessToken } from '../../../utils/auth-util'
import { fetchYouTubeChannel } from '../../../utils/youtube-channel.util';

const router = express.Router();

const channelService = new ChannelService()

router.get('/youtube/channel', async (req: Request, res: Response) => {
    try {
        const googleId = getGoogleIdFromAccessToken(req).googleId
        const googleAccessToken = await channelService.getGoogleAccessToken(googleId)

        if (!googleAccessToken) {
            return res.status(401)
        }
        const channelData = await fetchYouTubeChannel(googleAccessToken)
        if (!channelData) {
            return res.status(404).json({ message: 'No YouTube channel found for this account.' });
        }
        const channel = await channelService.insertChannel(googleId, channelData)
        res.status(200).json({ channel });
    } catch (e) {
        console.log(e)
    }
});



export default router;