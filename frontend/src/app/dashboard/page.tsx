'use client';

import DashboardHeader from './_components/DashboardHeader';
import StatsCards from './_components/StatsCards';
import SentimentChart from './_components/SentimentChart';
import ViewsChart from './_components/ViewsChart';
import CommentsOverTime from './_components/CommentsOverTime';
import VideoGrid from './_components/VideoGrid';

import { withAuth } from '../../hooks/privteRoute';
import { useChannel } from '../../context/ChannelContext';
import { useVideos } from '../../context/VideoContext';
import { useAllComments } from '../../context/AllCommentsContext';

function DashboardPage() {
  const channelData = useChannel();
  const videosData = useVideos();
  const allComments = useAllComments();
  
  const sentimentData = [
    { name: 'Positive', value: 54 },
    { name: 'Neutral', value: 28 },
    { name: 'Negative', value: 18 },
  ];

  const viewsData = [
    { name: 'Week 1', views: 12000 },
    { name: 'Week 2', views: 18000 },
    { name: 'Week 3', views: 15000 },
    { name: 'Week 4', views: 24000 },
  ];

  const commentsData = [
    { date: 'Mon', comments: 120 },
    { date: 'Tue', comments: 90 },
    { date: 'Wed', comments: 150 },
    { date: 'Thu', comments: 80 },
    { date: 'Fri', comments: 200 },
    { date: 'Sat', comments: 130 },
    { date: 'Sun', comments: 170 },
  ];

  return (
    <div className="p-6 bg-[#0a0a0a] min-h-screen text-white">
      <DashboardHeader bannerSrc={channelData?.channel?.thumbnailUrl || ''} />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <StatsCards
            views={channelData?.channel?.viewCount || 0}
            comments={allComments?.allComments?.total || 0}
            videos={channelData?.channel?.videoCount || 0}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-sm text-gray-300 mb-3 font-semibold">
                Sentiment
              </h3>
              <SentimentChart data={sentimentData} />
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-sm text-gray-300 mb-3 font-semibold">
                Views (monthly)
              </h3>
              <ViewsChart data={viewsData} />
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            <h3 className="text-sm text-gray-300 mb-3 font-semibold">
              Comments over week
            </h3>
            <CommentsOverTime data={commentsData} />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-white/5 rounded-2xl p-5">
            <h3 className="text-sm text-gray-300 mb-3 font-semibold">
              Latest analyzed video
            </h3>
            <VideoGrid videos={videosData.videos.slice(0, 1)} single />
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            <h3 className="text-sm text-gray-300 mb-3 font-semibold">
              Your Videos
            </h3>
            <VideoGrid videos={videosData.videos} />
          </div>
        </aside>
      </div>
    </div>
  );
}

export default withAuth(DashboardPage);
