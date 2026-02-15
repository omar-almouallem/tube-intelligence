'use client';
import { useChannel } from '../../../context/ChannelContext';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const channelData = useChannel();

  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('appAccessToken');
    router.replace('/');
  };

  const handleReSyncChannel = () => {
    window.location.href = '/dashboard';
  };
  return (
    <div className="max-w-2xl text-white">
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      <div className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 mb-6">
        <h2 className="text-lg font-semibold mb-4">Account</h2>

        <div className="flex items-center gap-4 mb-4">
          {channelData?.channel?.thumbnailUrl ? (
            <Image
              src={channelData?.channel?.thumbnailUrl || ''}
              width={60}
              height={60}
              alt="avatar"
              className="rounded-full"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gray-700" />
          )}

          <div>
            <p className="font-medium text-white">
              {channelData?.channel?.title}
            </p>
            <p className="text-gray-400 text-sm">
              https://www.youtube.com/@tubeIntelligence-j4f9i
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 border border-red-400/40 text-red-400 rounded-md hover:bg-red-400/10 transition"
        >
          Log out
        </button>
      </div>

      {/* App Controls */}
      <div className="bg-gray-800/40 p-5 rounded-xl border border-gray-700">
        <h2 className="text-lg font-semibold mb-4">App Settings</h2>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleReSyncChannel}
            className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition"
          >
            Re-sync YouTube Channel
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-red-400/40 text-red-400 rounded-md hover:bg-red-400/10 transition"
          >
            Clear Stored Data
          </button>
        </div>
      </div>
    </div>
  );
}
