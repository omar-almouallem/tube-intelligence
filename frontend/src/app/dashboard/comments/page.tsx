'use client';

import { useState } from 'react';

import { useAllComments } from '../../../context/AllCommentsContext';
import { useCommentActions } from '../../../hooks/useCommentActions';
import { useFilteredComments } from '../../../hooks/useFilteredComments';

import { AllCommentsHeader } from './components/AllCommentsHeader';
import { CommentsFilters } from './components/CommentsFilters';
import { SentimentCharts } from './components/SentimentCharts';
import { CommentsTable } from './components/CommentsTable';

export default function AllCommentsPage() {
  const { allComments, setComments, loading, error } = useAllComments();
  const comments = allComments?.comments ?? [];

  const { handleDelete, handleHide } = useCommentActions(setComments);

  const [search, setSearch] = useState('');
  const [filterSentiment, setFilterSentiment] = useState('all');
  const [filterVideo, setFilterVideo] = useState('all');

  const { uniqueVideos, filteredComments, sentimentCounts } =
    useFilteredComments(comments, search, filterSentiment, filterVideo);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;

  return (
    <div className="space-y-10">
      <AllCommentsHeader />

      <SentimentCharts sentimentCounts={sentimentCounts} />

      <CommentsFilters
        search={search}
        setSearch={setSearch}
        filterSentiment={filterSentiment}
        setFilterSentiment={setFilterSentiment}
        filterVideo={filterVideo}
        setFilterVideo={setFilterVideo}
        uniqueVideos={uniqueVideos}
      />

      <CommentsTable
        comments={filteredComments}
        onDelete={handleDelete}
        onHide={handleHide}
      />
    </div>
  );
}
