'use client';
import VideoCard from '../_components/VideoCard';
import { useVideos } from '../../../context/VideoContext';

export default function MyVideosPage() {
  const videosData = useVideos();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">My Videos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videosData?.videos?.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
