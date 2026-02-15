'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { getYoutubeVideos } from '../services/youtube.service';

type Video = any;

interface VideosContextType {
  videos: Video[];
  selectedVideo: Video | null;
  setSelectedVideo: React.Dispatch<React.SetStateAction<Video | null>>;
  loading: boolean;
  error: unknown;
  refetchVideos: () => Promise<void>;
}

const VideosContext = createContext<VideosContextType | null>(null);

export function VideosProvider({ children }: { children: ReactNode }) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const res = await getYoutubeVideos();
      setVideos(res.videos);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <VideosContext.Provider
      value={{
        videos,
        selectedVideo,
        setSelectedVideo,
        loading,
        error,
        refetchVideos: fetchVideos,
      }}
    >
      {children}
    </VideosContext.Provider>
  );
}

export const useVideos = () => {
  const ctx = useContext(VideosContext);
  if (!ctx) throw new Error('useVideos must be used inside VideosProvider');
  return ctx;
};
