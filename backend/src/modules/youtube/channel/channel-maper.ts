import { IChannelSchema } from "@tube-intelligence/types";

export function prepareFieldsToUpdate(
    existingChannel: IChannelSchema,
    newData: Partial<IChannelSchema>,
): Partial<IChannelSchema> {
    const fieldsToUpdate: Partial<IChannelSchema> = {};
    if (newData.description && existingChannel.description !== newData.description) {
        fieldsToUpdate.description = newData.description;
    }
    if (newData.subscriberCount && existingChannel.subscriberCount !== newData.subscriberCount) {
        fieldsToUpdate.subscriberCount = newData.subscriberCount;
    }
    if (newData.title && existingChannel.title !== newData.title) {
        fieldsToUpdate.title = newData.title;
    }
    if (newData.videoCount && existingChannel.videoCount !== newData.videoCount) {
        fieldsToUpdate.videoCount = newData.videoCount;
    }
    if (
        newData.viewCount !== undefined &&
        existingChannel.viewCount !== newData.viewCount
    ) {
        fieldsToUpdate.viewCount = newData.viewCount;
    }

    if (newData.thumbnailUrl && existingChannel.thumbnailUrl !== newData.thumbnailUrl) {
        fieldsToUpdate.thumbnailUrl = newData.thumbnailUrl;
    }
    return fieldsToUpdate;
}