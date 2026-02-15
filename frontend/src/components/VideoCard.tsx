'use client';
import Image from 'next/image';

export default function VideoCard({ video }: any) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-4 hover:shadow-md transition-all cursor-pointer w-80">
      <div className="rounded-2xl overflow-hidden mb-4">
        <Image
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-44 object-cover"
        />
      </div>

      <h3 className="text-lg font-semibold text-gray-800 leading-tight">
        {video.title}
      </h3>

      <div className="flex flex-col text-sm text-gray-500 mt-3 gap-1">
        <span>{video.views}</span>
        <span>{video.comments}</span>
        <span>{video.published}</span>
      </div>
    </div>
  );
}
