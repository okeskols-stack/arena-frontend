import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Bookmark, Play, Pause, Volume2, VolumeX, Repeat2, MoreHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { VideoCard as VideoCardType } from '../../types/feed';
import { formatDuration, formatNumber } from '../../utils/feed/feedUtils';
import { useIntersectionObserver } from '../../hooks/feed/useIntersectionObserver';
import { useVideoPlayer } from '../../hooks/feed/useVideoPlayer';
import { useFeedStore } from '../../stores/feedStore';
import { MoreMenu } from '../SharedComponents';

interface VideoCardProps {
  card: VideoCardType;
  onUserClick?: (userId: string) => void;
  onMatchClick?: (matchId: string) => void;
}

export function VideoCard({ card, onUserClick }: VideoCardProps) {
  const navigate = useNavigate();
  const [shareFeedback, setShareFeedback] = useState('');
  const [reposted, setReposted] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const videoSource = card.videoUrl && !card.videoUrl.includes('example.com')
    ? card.videoUrl
    : card.id.length % 2 === 0
      ? 'https://assets.mixkit.co/videos/preview/mixkit-playing-basketball-in-an-outdoor-court-3435-large.mp4'
      : 'https://assets.mixkit.co/videos/preview/mixkit-soccer-ball-kicked-into-the-goal-41764-large.mp4';
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.7,
  });

  const { videoRef, isPlaying, progress, duration, currentTime, togglePlay, seek } = useVideoPlayer({
    isVisible,
    autoplay: true,
  });

  const { likeCard, bookmarkCard } = useFeedStore();
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [liked, setLiked] = useState(card.liked || false);
  const [bookmarked, setBookmarked] = useState(card.bookmarked || false);
  const [likes, setLikes] = useState(card.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(Math.max(0, liked ? likes - 1 : likes + 1));
    likeCard(card.id);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    bookmarkCard(card.id);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/videos/${card.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: card.title, text: card.description, url });
      } else {
        await navigator.clipboard?.writeText(url);
        setShareFeedback('Link copied');
        window.setTimeout(() => setShareFeedback(''), 1800);
      }
    } catch {
      setShareFeedback('Sharing cancelled');
      window.setTimeout(() => setShareFeedback(''), 1800);
    }
  };

  const handleSeek = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || duration <= 0) return;
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seek(percent * duration);
  };

  const handleSeekKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seek(currentTime + 5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seek(currentTime - 5);
    } else if (e.key === 'Home') {
      e.preventDefault();
      seek(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      seek(duration);
    }
  };

  return (
    <motion.div
      ref={ref as any}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-[#0a0a0a] rounded-2xl overflow-hidden border border-[#1f1f1f] shadow-2xl"
    >
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <button type="button" onClick={() => onUserClick?.(card.user.name)} className="flex min-w-0 items-center gap-3 text-left" aria-label={`Open ${card.user.name}'s profile`}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#1c1e21] text-lg">{card.user.avatar?.startsWith("http") ? <img src={card.user.avatar} alt="" className="h-full w-full object-cover" /> : card.user.avatar || card.user.name.slice(0, 1).toUpperCase()}</span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-white">{card.user.name}{card.user.verified ? ' ✓' : ''}</span>
            <span className="block truncate text-xs text-[#8b9196]">{card.user.handle} · {card.timestamp}</span>
          </span>
        </button>
        {card.user.tipster && <span className="ml-auto shrink-0 rounded-full bg-[#3a1618] px-2 py-1 text-[9px] font-bold text-[#ef4444]">TIPSTER</span>}
        <button type="button" onClick={() => setShowMore(true)} aria-label="Video options" className="rounded-full p-2 text-[#8b9196] hover:bg-white/5 hover:text-white"><MoreHorizontal className="h-4 w-4" /></button>
      </div>

      {/* Video Container */}
      <div
        className="relative w-full bg-black aspect-video overflow-hidden group"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <video
          ref={videoRef}
          src={videoSource}
          poster={card.thumbnailUrl}
          className="w-full h-full object-cover"
          preload="metadata"
          crossOrigin="anonymous"
          playsInline
          muted
        />

        {/* Live Badge */}
        <AnimatePresence>
          {card.isLive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-3 left-3 z-40 flex items-center gap-1.5 bg-[#ef4444]/90 backdrop-blur-md px-3 py-1.5 rounded-full"
            >
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-black text-white">LIVE</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Play/Pause Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-black/50 transition-colors"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-16 h-16 rounded-full bg-[#ef4444] flex items-center justify-center shadow-lg hover:bg-[#dc2626] transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white fill-white" />
            ) : (
              <Play className="w-7 h-7 text-white fill-white ml-1" />
            )}
          </motion.button>
        </motion.div>

        {/* Controls Bar */}
        <AnimatePresence>
          {(showControls || !isPlaying) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 space-y-2"
            >
              {/* Progress Bar */}
              <div
                className="w-full h-2 touch-none bg-white/20 rounded-full cursor-pointer hover:h-2.5 transition-all group"
                onPointerDown={handleSeek}
                role="slider"
                aria-label="Video progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                aria-valuetext={`${formatDuration(currentTime)} of ${formatDuration(duration)}`}
                tabIndex={0}
                onKeyDown={handleSeekKeyDown}
              >
                <motion.div
                  className="h-full bg-[#ef4444] rounded-full"
                  style={{ width: `${progress}%` }}
                  layoutId="progress"
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 text-white fill-white" />
                    ) : (
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      const nextMuted = !isMuted;
                      setIsMuted(nextMuted);
                      if (videoRef.current) videoRef.current.muted = nextMuted;
                    }}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-white" />
                    )}
                  </button>

                  <span className="text-xs text-white/70 ml-2">
                    {formatDuration(currentTime)} / {formatDuration(duration)}
                  </span>
                </div>

                <div className="text-xs text-white/70">
                  {formatNumber(card.views ?? 0)} views
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Side Overlay - Actions */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute right-3 bottom-20 z-20 flex flex-col gap-4"
        >
          {/* Like */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLike}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors',
              liked ? 'text-[#ef4444]' : 'text-white/70 hover:text-white'
            )}
          >
            <motion.div
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <Heart className={cn('w-5 h-5', liked && 'fill-[#ef4444]')} />
            </motion.div>
            <span className="text-xs font-semibold">{formatNumber(likes)}</span>
          </motion.button>

          {/* Comment */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/post/${card.id}`)}
            aria-label="Open video discussion"
            className="text-white/70 hover:text-white transition-colors"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold">{formatNumber(card.comments ?? 0)}</span>
          </motion.button>

          {/* Share */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            aria-label="Share video"
            className="text-white/70 hover:text-white transition-colors"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold">{formatNumber(card.shares ?? 0)}</span>
          </motion.button>

          {/* Bookmark */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBookmark}
            className={cn(
              'transition-colors',
              bookmarked ? 'text-[#ef4444]' : 'text-white/70 hover:text-white'
            )}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <Bookmark className={cn('w-5 h-5', bookmarked && 'fill-[#ef4444]')} />
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Card Info */}
      <div className="p-4 space-y-3">
        {/* Title and Description (Caption) */}
        <div>
          <button type="button" onClick={() => navigate(`/videos/${card.id}`)} className="block text-left font-bold text-white text-sm leading-tight mb-1 hover:text-[#ef4444]">{card.title}</button>
          <p className="text-xs text-[#8b9196] line-clamp-2">{card.description}</p>
          {card.match && <button type="button" onClick={() => navigate(`/live/match/${card.match!.id}`)} className="mt-2 inline-flex min-h-touch items-center rounded-full border border-[#2a2d31] bg-[#141517] px-3 text-[11px] font-semibold text-[#8b9196] hover:text-white">Match: {card.match.home} vs {card.match.away}</button>}
          {shareFeedback && <p role="status" className="mt-2 text-xs text-[#8b9196]">{shareFeedback}</p>}
          <button type="button" onClick={() => setReposted(value => !value)} className={cn("inline-flex min-h-touch items-center gap-2 text-xs font-semibold", reposted ? "text-green-400" : "text-[#8b9196] hover:text-green-400")}>
            <Repeat2 className="h-4 w-4" />{reposted ? "Reposted" : "Repost"}
          </button>
        </div>
      </div>
      {showMore && <MoreMenu onClose={() => setShowMore(false)} userName={card.user.name} onRepost={() => setReposted(true)} onQuote={() => navigate(`/post/${card.id}`)} quoteLabel="Open discussion" quoteDescription="View the post thread and reply" onShare={handleShare} />}
    </motion.div>
  );
}
