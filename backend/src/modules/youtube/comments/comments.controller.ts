import express, { Request, Response } from 'express';
import { CommentsService } from './comments.service';
import { getGoogleIdFromAccessToken } from '../../../utils/auth-util';
import { ChannelService } from '../channel/channel.service';
import { deleteCommentOnYouTube, fetchYouTubeComments, hideCommentOnYouTube } from '../../../utils/youtube-comments.util';
import { analyzeComment } from '../../../models/comments-ai.service';

const router = express.Router();
const commentsService = new CommentsService();
const channelService = new ChannelService();

router.get('/youtube/comments/:videoId', async (req: Request, res: Response) => {
    try {
        const googleId = getGoogleIdFromAccessToken(req).googleId;
        const { videoId } = req.params;
        const googleAccessToken = await channelService.getGoogleAccessToken(googleId);

        if (!googleAccessToken) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const ytComments = await fetchYouTubeComments(videoId, googleAccessToken);

        for (const c of ytComments) {
            // تحليل التعليق قبل الحفظ
            const analysis = analyzeComment(c.text); // <-- استخدم الفانكشن مباشرة

            await commentsService.insertComment(
                googleId,
                c.commentId,
                videoId,
                {
                    commentId: c.commentId,
                    text: c.text,
                    author: c.author,
                    publishedAt: c.publishedAt,
                    likeCount: c.likeCount,
                    sentiment: analysis.sentiment,       // <-- هون label
                    sentimentScore: analysis.sentimentScore, // <-- score
                }
            );
        }

        const finalComments = await commentsService.getCommentsByVideoId(googleId, videoId);
        res.status(200).json({ comments: finalComments });

    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/youtube/comments', async (req: Request, res: Response) => {
    try {
        const googleId = getGoogleIdFromAccessToken(req).googleId;

        const comments = await commentsService.getCommentsWithVideo(googleId);

        return res.status(200).json({
            total: comments.length,
            comments,
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Internal server error' });
    }
});


router.delete('/youtube/comment/:commentId', async (req: Request, res: Response) => {
    try {
        const { commentId } = req.params;
        const googleId = getGoogleIdFromAccessToken(req).googleId;
        if (!commentId) {
            return res.status(400).json({ message: 'Missing commentId' });
        }
        const googleAccessToken = await channelService.getGoogleAccessToken(googleId);
        if (!googleAccessToken) {
            return res.status(400).json({ message: 'Missing Google access token' });
        }
        await deleteCommentOnYouTube(googleAccessToken, commentId);

        res.status(200).json({ message: 'Comment deleted successfully' });

    } catch (err: any) {
        console.error('Delete comment error:', err.message);
        res.status(500).json({
            message: 'Failed to delete comment',
            error: err.message,
        });
    }
});


router.post('/youtube/comment/hide/:commentId', async (req: Request, res: Response) => {
    try {
        const { commentId } = req.params;
        const googleId = getGoogleIdFromAccessToken(req).googleId;
        const googleAccessToken = await channelService.getGoogleAccessToken(googleId);


        if (!commentId || !googleAccessToken) {
            return res.status(400).json({ message: 'Missing parameters' });
        }

        await hideCommentOnYouTube(googleAccessToken, commentId);
        await commentsService.hideComment(googleId, commentId);
        res.status(200).json({ message: 'Comment hidden successfully' });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ message: 'Failed to hide comment', error: err.message });
    }
});



export default router;
