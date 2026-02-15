// context/CommentContext.tsx
'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { getVideoComments } from '../services/youtube.service';

type CommentsContextType = {
  comments: any[];
  loading: boolean;
  setComments: React.Dispatch<React.SetStateAction<any[]>>;
  refetchComments: () => Promise<void>;
};

const CommentsContext = createContext<CommentsContextType | null>(null);

export function CommentsProvider({
  children,
  videoId,
}: {
  children: ReactNode;
  videoId: string;
}) {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchComments = async () => {
    if (!videoId) return;

    setLoading(true);
    try {
      const res = await getVideoComments(videoId);
      setComments(res.comments || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [videoId]);

  return (
    <CommentsContext.Provider
      value={{
        comments,
        setComments,
        loading,
        refetchComments: fetchComments,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
}

export const useComments = () => {
  const ctx = useContext(CommentsContext);
  if (!ctx) throw new Error('useComments must be used inside CommentsProvider');
  return ctx;
};
