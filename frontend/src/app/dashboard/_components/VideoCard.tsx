'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function VideoCard({ video }: any) {
  const thumbnail =
    video.thumbnails?.medium ||
    video.thumbnails?.high ||
    video.thumbnails?.default;

  return (
    <Link
      href={`/dashboard/videos/${video.videoId}`}
      className="flex gap-4 items-start hover:bg-gray-800/40 p-2 rounded-lg transition"
    >
      <div className="w-28 h-16 rounded-md overflow-hidden bg-gray-800">
        <Image
          src={thumbnail}
          alt={video.title}
          width={320}
          height={180}
          className="object-cover"
        />
      </div>

      <div className="flex-1">
        <h4 className="text-sm font-semibold text-white line-clamp-2">
          {video.title}
        </h4>

        <div className="text-xs text-gray-400 mt-1">
          {new Date(video.publishedAt).toLocaleDateString()}
        </div>
      </div>
    </Link>
  );
}
