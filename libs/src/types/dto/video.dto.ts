export interface IVideoInput {
    videoId: string;
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: {
        default: string;
        medium: string;
        high: string;
    },
}
