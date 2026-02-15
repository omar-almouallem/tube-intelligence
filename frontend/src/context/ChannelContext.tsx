'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { getYoutubeChannel } from '../services/youtube.service';

type Channel = any;

type ChannelContextType = {
  channel: Channel | null;
  loading: boolean;
  error: unknown;
  refetchChannel: () => Promise<void>;
};

const ChannelContext = createContext<ChannelContextType | null>(null);

export function ChannelProvider({ children }: { children: ReactNode }) {
  const [channel, setChannel] = useState<Channel | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);

  const fetchChannel = async () => {
    try {
      setLoading(true);
      const res = await getYoutubeChannel();
      setChannel(res.channel);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannel();
  }, []);

  return (
    <ChannelContext.Provider
      value={{
        channel,
        loading,
        error,
        refetchChannel: fetchChannel,
      }}
    >
      {children}
    </ChannelContext.Provider>
  );
}

export const useChannel = () => {
  const ctx = useContext(ChannelContext);
  if (!ctx) throw new Error('useChannel must be used inside ChannelProvider');
  return ctx;
};
