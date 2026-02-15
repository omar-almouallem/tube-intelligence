'use client';

export default function StatsCards({
  views,
  comments,
  videos,
}: {
  views: number;
  comments: number;
  videos: number;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white/5 rounded-2xl p-4">
        <p className="text-sm text-gray-300">Total views</p>
        <p className="text-xl font-semibold mt-2">{views}</p>
      </div>

      <div className="bg-white/5 rounded-2xl p-4">
        <p className="text-sm text-gray-300">Total comments</p>
        <p className="text-xl font-semibold mt-2">{comments}</p>
      </div>

      <div className="bg-white/5 rounded-2xl p-4">
        <p className="text-sm text-gray-300">Your videos</p>
        <p className="text-xl font-semibold mt-2">{videos}</p>
      </div>
    </div>
  );
}
