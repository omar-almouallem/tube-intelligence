import { ICommentsSchema } from "@tube-intelligence/types";

export function prepareFieldsToUpdate(
    existingComment: ICommentsSchema,
    newData: Partial<ICommentsSchema>,
): Partial<ICommentsSchema> {
    const fieldsToUpdate: Partial<ICommentsSchema> = {};

    if (newData.text && existingComment.text !== newData.text) {
        fieldsToUpdate.text = newData.text;
    }

    if (newData.author && existingComment.author !== newData.author) {
        fieldsToUpdate.author = newData.author;
    }

    if (newData.publishedAt && existingComment.publishedAt !== newData.publishedAt) {
        fieldsToUpdate.publishedAt = newData.publishedAt;
    }

    if (newData.likeCount !== undefined && existingComment.likeCount !== newData.likeCount) {
        fieldsToUpdate.likeCount = newData.likeCount;
    }

    if (newData.sentiment !== undefined && existingComment.sentiment !== newData.sentiment) {
        fieldsToUpdate.sentiment = newData.sentiment;
    }

    if (newData.sentimentScore !== undefined && existingComment.sentimentScore !== newData.sentimentScore) {
        fieldsToUpdate.sentimentScore = newData.sentimentScore;
    }

    return fieldsToUpdate;
}
