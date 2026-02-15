import axios from 'axios';

export async function fetchYouTubeChannel(accessToken: string) {

    const response = await axios.get('https://www.googleapis.com/youtube/v3/channels', {

        headers: { Authorization: `Bearer ${accessToken}` },
        params: {
            part: 'snippet,statistics',
            mine: true,
        },
    });
    const items = response.data.items
    if (!items || items.length === 0) {
        return null;
    }
    const item = items[0];
    return {
        channelId: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnailUrl: item.snippet.thumbnails.default.url,
        videoCount: item.statistics.videoCount,
        subscriberCount: item.statistics.subscriberCount,
        viewCount: item.statistics.viewCount,
    };
}
