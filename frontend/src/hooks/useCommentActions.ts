import { deleteYoutubeComment, hideYoutubeComment } from '../services/youtube.service';

export const useCommentActions = (
    setComments: React.Dispatch<React.SetStateAction<any[]>>
) => {
    const handleDelete = async (commentId: string) => {
        try {
            setComments((prev) => prev.filter((c) => c.commentId !== commentId));
        } catch (err) {
            console.error('Delete failed', err);
        }
    };

    const handleHide = async (commentId: string) => {
        try {
            setComments((prev) => prev.filter((c) => c.commentId !== commentId));
            await hideYoutubeComment(commentId);
        } catch (err) {
            console.error('Hide failed', err);
        }
    };

    return { handleDelete, handleHide };
};
