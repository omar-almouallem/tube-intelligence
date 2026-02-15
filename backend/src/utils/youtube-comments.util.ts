import axios, { AxiosResponse } from "axios";

interface YouTubeComment {
    commentId: string;
    text: string;
    author: string;
    publishedAt: string;
    likeCount: number;
}

interface YouTubeAPIResponse {
    items: Array<{
        id: string;
        snippet: {
            topLevelComment: {
                id: string;
                snippet: {
                    textDisplay: string;
                    authorDisplayName: string;
                    publishedAt: string;
                    likeCount: number;
                };
            };
        };
    }>;
    nextPageToken?: string;
}

export async function fetchYouTubeComments(
    videoId: string,
    accessToken: string
): Promise<YouTubeComment[]> {
    const allComments: YouTubeComment[] = [];
    let nextPageToken: string | undefined = undefined;

    try {
        do {
            const response: AxiosResponse<YouTubeAPIResponse> = await axios.get(
                "https://www.googleapis.com/youtube/v3/commentThreads",
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                    params: {
                        part: "snippet",
                        videoId,
                        maxResults: 100,
                        pageToken: nextPageToken,
                        order: "time",
                    },
                }
            );

            const items = response.data.items ?? [];

            for (const item of items) {
                const top = item.snippet.topLevelComment.snippet;
                const commentId = item.snippet.topLevelComment.id

                allComments.push({
                    commentId: commentId,
                    text: top.textDisplay,
                    author: top.authorDisplayName,
                    publishedAt: top.publishedAt,
                    likeCount: top.likeCount,
                });
            }
            nextPageToken = response.data.nextPageToken;
        } while (nextPageToken);

        return allComments;
    } catch (err) {
        console.error("Error fetching YouTube comments", err);
        return [];
    }
}

export async function hideCommentOnYouTube(
    accessToken: string,
    commentId: string
) {
    await axios.post(
        'https://www.googleapis.com/youtube/v3/comments/setModerationStatus',
        null,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            params: {
                id: commentId,
                moderationStatus: 'heldForReview',
            },
        }
    );
}

export const deleteCommentOnYouTube = async (
    accessToken: string,
    commentId: string
) => {

    await axios.delete(
        'https://www.googleapis.com/youtube/v3/comments',
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            data: { id: commentId },
        }
    );


};
