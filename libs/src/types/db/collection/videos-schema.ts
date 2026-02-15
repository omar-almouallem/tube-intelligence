export interface IVideosSchema {
    _id: string;
    googleId: string;
    channelId: string;
    videoId: string;
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: {
        default: string,
        medium: string,
        high: string,
    },
}
