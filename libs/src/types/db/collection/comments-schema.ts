export interface ICommentsSchema {
    _id: string;
    googleId: string;
    videoId: string;
    commentId: string;
    text: string;
    author: string;
    publishedAt: string;
    likeCount: number;
    sentiment: string;
    sentimentScore: number;

}
