'use client';

import VideoCard from './VideoCard';

export default function VideoGrid({ videos = [], single = false }: any) {
  if (!videos.length) {
    return <p className="text-sm text-gray-400">No videos found</p>;
  }

  if (single) {
    return <VideoCard video={videos[0]} />;
  }

  return (
    <div className="flex flex-col gap-4">
      {videos.map((video: any) => (
        <div key={video.videoId} className="bg-white/5 rounded-lg p-3">
          <VideoCard video={video} />
        </div>
      ))}
    </div>
  );
}
