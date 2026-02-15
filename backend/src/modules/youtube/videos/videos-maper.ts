import { IVideosSchema } from "@tube-intelligence/types";

export function prepareFieldsToUpdate(
    existingChannel: IVideosSchema,
    newData: Partial<IVideosSchema>,
): Partial<IVideosSchema> {
    const fieldsToUpdate: Partial<IVideosSchema> | any = {};

    if (newData.title && existingChannel.title !== newData.title) {
        fieldsToUpdate.title = newData.title;
    }

    if (newData.description && existingChannel.description !== newData.description) {
        fieldsToUpdate.description = newData.description;
    }

    // thumbnails.default
    if (
        newData.thumbnails?.default &&
        existingChannel.thumbnails?.default !== newData.thumbnails.default
    ) {
        fieldsToUpdate.thumbnails = fieldsToUpdate.thumbnails || {} as any;
        fieldsToUpdate.thumbnails.default = newData.thumbnails.default;
    }

    // thumbnails.high
    if (
        newData.thumbnails?.high &&
        existingChannel.thumbnails?.high !== newData.thumbnails.high
    ) {
        fieldsToUpdate.thumbnails = fieldsToUpdate.thumbnails || {} as any;
        fieldsToUpdate.thumbnails.high = newData.thumbnails.high;
    }

    // thumbnails.medium
    if (
        newData.thumbnails?.medium &&
        existingChannel.thumbnails?.medium !== newData.thumbnails.medium
    ) {
        fieldsToUpdate.thumbnails = fieldsToUpdate.thumbnails || {} as any;
        fieldsToUpdate.thumbnails.medium = newData.thumbnails.medium;
    }

    return fieldsToUpdate;
}
