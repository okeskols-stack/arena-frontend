import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { FeedProvider } from '../stores/feedStore';
import { FeedContainer } from '../components/feed/FeedContainer';
import { useNavigate, useParams } from 'react-router-dom';

export function VideoPage() {
  const navigate = useNavigate();
  const { videoId } = useParams<{ videoId: string }>();

  return (
    <FeedProvider>
      <div className="w-full">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-[#0a0a0b]/95 backdrop-blur-md border-b border-[#2a2d31]">
          <div className="px-4 py-4 flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">{videoId ? "Video" : "Videos"}</h1>
              <p className="text-xs text-[#8b9196] mt-0.5">{videoId ? "Watch this clip and join the discussion" : "Explore sports highlights and clips"}</p>
            </div>
          </div>
        </div>

        <p className="px-4 pt-2 text-[10px] text-[#8b9196]">Preview video feed · uploads and video hosting are not connected.</p>

        {/* Feed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <FeedContainer
            filter="video"
            cardId={videoId}
            onUserClick={(name: string) => navigate(`/user/${encodeURIComponent(name)}`)}
            onMatchClick={(matchId: string) => navigate(`/live/match/${matchId}`)}
            onTagClick={(tag: string) => navigate(`/search?q=%23${encodeURIComponent(tag.replace(/^#/, ''))}`)}
          />
        </motion.div>
      </div>
    </FeedProvider>
  );
}
