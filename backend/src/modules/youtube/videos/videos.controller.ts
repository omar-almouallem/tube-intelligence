import express, { Response, Request } from 'express';

import { VideosService } from './videos.service';

import { getGoogleIdFromAccessToken } from '../../../utils/auth-util'
import { fetchYouTubeVideos } from '../../../utils/youtube-videos.util';

const router = express.Router();

const videosService = new VideosService()

router.get('/youtube/videos', async (req: Request, res: Response) => {
    try {
        const googleId = getGoogleIdFromAccessToken(req).googleId
        const channelId = await videosService.getChannelIdByGoogleId(googleId)
        const googleAccessToken = await videosService.getGoogleAccessToken(googleId)
        if (!googleAccessToken) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const videoData: any = await fetchYouTubeVideos(channelId, googleAccessToken)
        if (!videoData) {
            return res.status(404).json({ message: 'No YouTube video found for this account.' });
        }
        const videos = await videosService.insertVideos(googleId, videoData, channelId)
        res.status(200).json({ videos });
    } catch (e) {
        console.log(e)
    }
});



export default router;