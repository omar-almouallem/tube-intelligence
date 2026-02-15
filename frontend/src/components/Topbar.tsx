'use client';
export default function Topbar() {
  return (
    <div className="h-16 border-b border-white/10 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        {/* User avatar */}
        <div className="w-10 h-10 bg-white/10 rounded-full"></div>
      </div>
    </div>
  );
}
