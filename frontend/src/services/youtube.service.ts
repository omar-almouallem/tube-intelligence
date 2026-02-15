import { apiClient } from '../libs/api';

export const getYoutubeChannel = async () => {
    const res = await apiClient.get('/youtube/channel');
    return res.data;
};

export const getYoutubeVideos = async () => {
    const res = await apiClient.get('/youtube/videos');
    return res.data;
};

export const getVideoComments = async (videoId: string) => {
    const res = await apiClient.get(`/youtube/comments/${videoId}`);
    return res.data;
};
export const getAllComments = async () => {
    const res = await apiClient.get(`/youtube/comments`);
    return res.data;
};

export const deleteYoutubeComment = async (commentId: string) => {
    const res = await apiClient.delete(`/youtube/comment/${commentId}`);
    return res.data;
};

export const hideYoutubeComment = async (commentId: string) => {
    const res = await apiClient.post(`/youtube/comment/hide/${commentId}`);
    return res.data;
};
