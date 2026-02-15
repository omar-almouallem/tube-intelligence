'use client';
import { ChannelProvider } from './ChannelContext';
import { VideosProvider } from './VideoContext';
import { CommentsProvider } from './CommentContext';

import { ReactNode } from 'react';
import { AllCommentsProvider } from './AllCommentsContext';

export function DashboardProvider({ children }: { children: ReactNode }) {
  return (
    <ChannelProvider>
      <VideosProvider>
        <CommentsProvider>
          <AllCommentsProvider>{children}</AllCommentsProvider>
        </CommentsProvider>
      </VideosProvider>
    </ChannelProvider>
  );
}
