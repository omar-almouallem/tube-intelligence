'use client';

import Link from 'next/link';
import { Home, Video, BarChart2, MessageSquare, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#050505] border-r border-white/10 p-6 flex flex-col gap-6">
      {/* Logo */}
      <div className="text-2xl font-bold text-white tracking-wide">
        Tube<span className="text-[#0066cc]">Intel</span>
      </div>

      {/* Links */}
      <nav className="flex flex-col gap-3 text-gray-300">
        <SidebarItem href="/dashboard" icon={<Home size={20} />}>
          Dashboard
        </SidebarItem>

        <SidebarItem href="/dashboard/videos" icon={<Video size={20} />}>
          My Videos
        </SidebarItem>

        <SidebarItem
          href="/dashboard/comments"
          icon={<MessageSquare size={20} />}
        >
          Comments
        </SidebarItem>

        <SidebarItem href="/dashboard/settings" icon={<Settings size={20} />}>
          Settings
        </SidebarItem>
      </nav>
    </aside>
  );
}

function SidebarItem({ href, icon, children }: any) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition"
    >
      {icon}
      <span className="text-base">{children}</span>
    </Link>
  );
}
