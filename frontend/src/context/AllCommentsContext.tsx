'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { getAllComments } from '../services/youtube.service';
import { channel, type Channel } from 'diagnostics_channel';

type AllComments = any;

type AllCommentsContextType = {
  allComments: AllComments | null;
  loading: boolean;
  error: unknown;
  setComments: React.Dispatch<React.SetStateAction<any[]>>;
  refetchAllComments: () => Promise<void>;
};

const AllCommentsContext = createContext<AllCommentsContextType | null>(null);

export function AllCommentsProvider({ children }: { children: ReactNode }) {
  const [allComments, setAllComments] = useState<AllComments | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);
  const setComments = (updater: React.SetStateAction<any[]>) => {
    setAllComments((prev: any) => {
      if (!prev) return prev;

      const newComments =
        typeof updater === 'function' ? updater(prev.comments) : updater;

      return {
        ...prev,
        comments: newComments,
      };
    });
  };

  const fetchAllComments = async () => {
    try {
      setLoading(true);
      const res = await getAllComments();
      setAllComments(res);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllComments();
  }, []);

  return (
    <AllCommentsContext.Provider
      value={{
        allComments,
        loading,
        error,
        setComments,
        refetchAllComments: fetchAllComments,
      }}
    >
      {children}
    </AllCommentsContext.Provider>
  );
}

export const useAllComments = () => {
  const ctx = useContext(AllCommentsContext);
  if (!ctx)
    throw new Error('useAllComments must be used inside AllCommentsProvider');
  return ctx;
};
