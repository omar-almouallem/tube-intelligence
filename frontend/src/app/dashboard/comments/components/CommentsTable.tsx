'use client';

import Image from 'next/image';

type Comment = {
  _id: string;
  commentId: string;
  text: string;
  author: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  publishedAt: string;
  video: {
    title: string;
    thumbnail: string;
    videoId: string;
  };
};

type Props = {
  comments: Comment[];
  onDelete: (id: string) => void;
  onHide: (id: string) => void;
};

export const CommentsTable = ({ comments, onDelete, onHide }: Props) => {
  if (!comments.length)
    return (
      <div className="bg-[#1a1a1d] p-6 rounded-xl text-center text-gray-400">
        No comments found
      </div>
    );

  return (
    <div className="bg-[#1a1a1d] p-6 rounded-xl overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 border-b border-gray-700">
            <th className="pb-3">Video</th>
            <th className="pb-3">Author</th>
            <th className="pb-3">Comment</th>
            <th className="pb-3">Sentiment</th>
            <th className="pb-3">Date</th>
            <th className="pb-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {comments.map((c) => (
            <tr key={c._id} className="border-b border-gray-700">
              <td className="py-3 flex items-center gap-3">
                <Image
                  src={c.video.thumbnail}
                  alt={c.video.title}
                  width={60}
                  height={40}
                  className="rounded"
                />
                <span className="text-sm text-gray-300 line-clamp-2">
                  {c.video.title}
                </span>
              </td>

              <td className="py-3">{c.author}</td>

              <td className="py-3 text-gray-300">{c.text}</td>

              <td className="py-3">
                <span
                  className={`px-3 py-1 rounded-lg text-sm ${
                    c.sentiment === 'positive'
                      ? 'bg-green-600/20 text-green-400'
                      : c.sentiment === 'negative'
                      ? 'bg-red-600/20 text-red-400'
                      : 'bg-yellow-600/20 text-yellow-400'
                  }`}
                >
                  {c.sentiment}
                </span>
              </td>

              <td className="py-3 text-gray-400">
                {new Date(c.publishedAt).toLocaleDateString()}
              </td>

              <td className="py-3 flex gap-3">
                <button
                  onClick={() => onDelete(c.commentId)}
                  className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
                >
                  Delete
                </button>

                <button
                  onClick={() => onHide(c.commentId)}
                  className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition"
                >
                  Hide
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
