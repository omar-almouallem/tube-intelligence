import mongoose from 'mongoose';

const UserSettingsSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    autoHideNegative: { type: Boolean, default: false },
});

export const UserSettings = mongoose.model('UserSettings', UserSettingsSchema);
