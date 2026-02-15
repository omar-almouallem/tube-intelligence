'use client';

import { DashboardProvider } from '../../context/DashboardProvider';
import { useChannel } from '../../context/ChannelContext';

import Sidebar from './_components/Sidebar';
import Topbar from './_components/Topbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const channelData = useChannel();
  return (
    
      <div className="flex min-h-screen bg-[#050505] text-white">
        {/* Sidebar */}
        <Sidebar />

        <div className="flex flex-col flex-1">
          {/* Topbar */}
          <Topbar imageSrc={channelData?.channel?.thumbnailUrl || ''} />

          {/* Page Content */}
          <main className="p-6">{children}</main>
        </div>
      </div>
  );
}
