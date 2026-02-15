'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function DashboardHeader({ bannerSrc }: { bannerSrc?: string }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('appAccessToken');
    router.replace('/');
  };
  return (
    <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#061226] to-[#071022] p-4 shadow-md flex items-center gap-6">
      <div className="flex-1">
        <p className="text-gray-300 text-sm">Good morning</p>
        <h1 className="text-2xl font-semibold mt-1">
          Welcome back — Tube Intelligence
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Choose a video to analyze comments or view the latest stats.
        </p>
      </div>

      <div className="w-44 h-28 rounded-xl overflow-hidden relative">
        {bannerSrc ? (
          <Image
            src={bannerSrc || ''}
            alt="banner"
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gray-700" />
        )}
      </div>
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  );
}
