'use client';

import Image from 'next/image';

export default function Topbar({ imageSrc }: { imageSrc?: string }) {
  return (
    <header className="h-16 bg-[#0f0f0f] border-b border-white/10 flex items-center justify-between px-6">
      <h2 className="text-lg font-semibold text-gray-200">Dashboard</h2>

      <div className="flex items-center gap-3">
        <span className="text-gray-300 text-sm">Welcome back 👋</span>
        {imageSrc ? (
          <Image
            src={imageSrc}
            width={36}
            height={36}
            alt="User"
            className="rounded-full"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gray-700" />
        )}
      </div>
    </header>
  );
}
