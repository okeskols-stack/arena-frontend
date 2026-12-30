import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FeedProvider } from '../stores/feedStore';
import { FeedContainer } from '../components/feed/FeedContainer';

export function PredictionDetailPage() {
  const navigate = useNavigate();
  const { predictionId } = useParams<{ predictionId: string }>();

  return (
    <FeedProvider>
      <div className="w-full min-h-full">
        <header className="sticky top-0 z-30 border-b border-[#2a2d31] bg-[#0a0a0b]/95 px-4 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-black text-white">Prediction detail</h1>
              <p className="text-xs text-[#8b9196]">Sample prediction preview · no live settlement</p>
            </div>
          </div>
        </header>
        <FeedContainer
          filter="prediction"
          cardId={predictionId}
          onUserClick={(name: string) => navigate(`/user/${encodeURIComponent(name)}`)}
          onMatchClick={(matchId: string) => navigate(`/live/match/${matchId}`)}
          onTagClick={(tag: string) => navigate(`/search?q=%23${encodeURIComponent(tag.replace(/^#/, ''))}`)}
        />
      </div>
    </FeedProvider>
  );
}
