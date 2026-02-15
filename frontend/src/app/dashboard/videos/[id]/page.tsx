// app/videos/[id]/page.tsx (VideoDetailsPage)
'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from 'recharts';
import {
  CommentsProvider,
  useComments,
} from '../../../../context/CommentContext';
import {
  deleteYoutubeComment,
  hideYoutubeComment,
} from '../../../../services/youtube.service';
import { useCommentActions } from '../../../../hooks/useCommentActions';

type Sentiment = 'positive' | 'neutral' | 'negative';

function VideoDetailsContent() {
  const { comments, loading, setComments } = useComments();
  const { handleDelete, handleHide } = useCommentActions(setComments);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | Sentiment>('all');

  const filteredComments = useMemo(() => {
    return comments.filter((c: any) => {
      const matchSearch =
        c.text.toLowerCase().includes(search.toLowerCase()) ||
        c.author.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'all' || c.sentiment === filter;
      return matchSearch && matchFilter;
    });
  }, [comments, search, filter]);

  const sentimentStats = useMemo(() => {
    const counts: Record<Sentiment, number> = {
      positive: 0,
      neutral: 0,
      negative: 0,
    };
    comments.forEach((c: { sentiment: Sentiment }) => {
      if (counts[c.sentiment] !== undefined) counts[c.sentiment]++;
    });
    return counts;
  }, [comments]);

  const pieData = [
    { name: 'Positive', value: sentimentStats.positive },
    { name: 'Neutral', value: sentimentStats.neutral },
    { name: 'Negative', value: sentimentStats.negative },
  ];

  const COLORS = ['#00C49F', '#FFBB28', '#FF4444'];

  if (loading) return <p className="text-gray-400">Loading comments...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Video Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1a1a1d] p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Sentiment Overview</h2>
          <div className="w-full h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} outerRadius={100} dataKey="value">
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a1a1d] p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Sentiment Breakdown</h2>
          <div className="w-full h-64">
            <ResponsiveContainer>
              <BarChart data={pieData}>
                <XAxis dataKey="name" stroke="#ccc" />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Search comments..."
          className="bg-[#1a1a1d] text-white px-4 py-2 rounded-lg w-full sm:w-1/2 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="bg-[#1a1a1d] text-white px-4 py-2 rounded-lg"
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | Sentiment)}
        >
          <option value="all">All comments</option>
          <option value="positive">Positive</option>
          <option value="neutral">Neutral</option>
          <option value="negative">Negative</option>
        </select>
      </div>

      <div className="bg-[#1a1a1d] p-6 rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="pb-3">Author</th>
              <th className="pb-3">Comment</th>
              <th className="pb-3">Sentiment</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredComments.map((c: any) => (
              <tr key={c._id} className="border-b border-gray-700">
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
                    onClick={() => handleDelete(c.commentId)}
                    className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleHide(c.commentId)}
                    className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg"
                  >
                    Hide
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function VideoDetailsPageWrapper() {
  const { id } = useParams();
  const videoId = Array.isArray(id) ? id[0] : id;

  if (!videoId) return <p>Video not found</p>;

  return (
    <CommentsProvider videoId={videoId}>
      <VideoDetailsContent />
    </CommentsProvider>
  );
}
