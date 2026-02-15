import { useMemo } from 'react';

type Sentiment = 'positive' | 'neutral' | 'negative';

export const useFilteredComments = (
    comments: any[],
    search: string,
    filterSentiment: string,
    filterVideo: string
) => {
    const uniqueVideos = useMemo(() => {
        const map = new Map();

        comments.forEach((c: any) => {
            if (!map.has(c.video.videoId)) {
                map.set(c.video.videoId, c.video);
            }
        });

        return Array.from(map.values());
    }, [comments]);

    const filteredComments = useMemo(() => {
        return comments.filter((c: any) => {
            const matchSearch =
                c.text.toLowerCase().includes(search.toLowerCase()) ||
                c.author.toLowerCase().includes(search.toLowerCase());

            const matchSentiment =
                filterSentiment === 'all' || c.sentiment === filterSentiment;

            const matchVideo =
                filterVideo === 'all' || c.video.videoId === filterVideo;

            return matchSearch && matchSentiment && matchVideo;
        });
    }, [comments, search, filterSentiment, filterVideo]);

    const sentimentCounts = useMemo(() => {
        const counts: Record<Sentiment, number> = {
            positive: 0,
            neutral: 0,
            negative: 0,
        };

        comments.forEach((c: any) => {
            counts[c.sentiment as Sentiment]++;
        });

        return counts;
    }, [comments]);

    return {
        uniqueVideos,
        filteredComments,
        sentimentCounts,
    };
};
