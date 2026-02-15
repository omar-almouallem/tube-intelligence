import axios from 'axios';

export async function fetchYouTubeVideos(channelId: string, accessToken: string) {
    const res = await axios.get(
        'https://www.googleapis.com/youtube/v3/search',
        {
            params: {
                part: 'snippet',
                channelId,
                maxResults: 20,
                order: 'date',
                type: 'video',
            },
            headers: { Authorization: `Bearer ${accessToken}` },
        }
    );

    const items = res.data.items || [];

    return items.map((item: any) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.snippet.publishedAt,
        thumbnails: {
            default: item.snippet.thumbnails?.default?.url || '',
            medium: item.snippet.thumbnails?.medium?.url || '',
            high: item.snippet.thumbnails?.high?.url || '',
        },
    }));
}


