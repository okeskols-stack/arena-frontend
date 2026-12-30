import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Send, Zap, MessageCircle,
  BarChart2, Clock, Shield
} from 'lucide-react';
import { cn } from '../../lib/utils';

// ── Match preview data ─────────────────────────────────────────
interface MatchDetailData {
  id: string;
  home: { name: string; short: string; color: string; score?: number };
  away: { name: string; short: string; color: string; score?: number };
  minute: string;
  league: string;
  stadium: string;
  status: 'live' | 'upcoming' | 'result';
}

const match: MatchDetailData = {
  id: 'l1',
  home: { name: 'Man City', short: 'MCI', color: '#6CABDD', score: 2 },
  away: { name: 'Arsenal', short: 'ARS', color: '#EF0107', score: 1 },
  minute: "67'",
  league: 'Premier League',
  stadium: 'Etihad Stadium',
  status: 'live',
};

const matchDetails: Record<string, MatchDetailData> = {
  l1: match,
  l2: {
    id: 'l2',
    home: { name: 'Real Madrid', short: 'RMA', color: '#FEBE10', score: 3 },
    away: { name: 'Barcelona', short: 'BAR', color: '#A50044', score: 2 },
    minute: "78'", league: 'La Liga', stadium: 'Santiago Bernabéu', status: 'live',
  },
  l3: {
    id: 'l3',
    home: { name: 'Lakers', short: 'LAL', color: '#552583', score: 89 },
    away: { name: 'Warriors', short: 'GSW', color: '#1D428A', score: 84 },
    minute: 'Q3', league: 'NBA', stadium: 'Crypto.com Arena', status: 'live',
  },
  t1: { id: 't1', home: { name: 'Liverpool', short: 'LIV', color: '#C8102E' }, away: { name: 'Chelsea', short: 'CHE', color: '#034694' }, minute: '20:00', league: 'Premier League', stadium: 'Anfield', status: 'upcoming' },
  t2: { id: 't2', home: { name: 'Bayern Munich', short: 'BAY', color: '#DC052D' }, away: { name: 'Dortmund', short: 'BVB', color: '#FDE100' }, minute: '18:30', league: 'Bundesliga', stadium: 'Allianz Arena', status: 'upcoming' },
  t3: { id: 't3', home: { name: 'PSG', short: 'PSG', color: '#004170' }, away: { name: 'Lyon', short: 'LYO', color: '#DA291C' }, minute: '21:00', league: 'Ligue 1', stadium: 'Parc des Princes', status: 'upcoming' },
  t4: { id: 't4', home: { name: 'Celtics', short: 'BOS', color: '#007A33' }, away: { name: 'Heat', short: 'MIA', color: '#98002E' }, minute: '19:30', league: 'NBA', stadium: 'TD Garden', status: 'upcoming' },
  u1: { id: 'u1', home: { name: 'Juventus', short: 'JUV', color: '#111111' }, away: { name: 'AC Milan', short: 'MIL', color: '#FB090B' }, minute: '20:45 · Tomorrow', league: 'Serie A', stadium: 'Allianz Stadium', status: 'upcoming' },
  u2: { id: 'u2', home: { name: 'Atletico Madrid', short: 'ATM', color: '#CB3524' }, away: { name: 'Sevilla', short: 'SEV', color: '#D71920' }, minute: '21:00 · Tomorrow', league: 'La Liga', stadium: 'Metropolitano', status: 'upcoming' },
  u3: { id: 'u3', home: { name: 'Man United', short: 'MUN', color: '#DA291C' }, away: { name: 'Tottenham', short: 'TOT', color: '#132257' }, minute: '17:30 · Sat 20 Apr', league: 'Premier League', stadium: 'Old Trafford', status: 'upcoming' },
  u4: { id: 'u4', home: { name: 'Inter Milan', short: 'INT', color: '#0068A8' }, away: { name: 'Napoli', short: 'NAP', color: '#12A0D7' }, minute: '20:45 · Sat 20 Apr', league: 'Serie A', stadium: 'San Siro', status: 'upcoming' },
  u5: { id: 'u5', home: { name: 'Bulls', short: 'CHI', color: '#CE1141' }, away: { name: 'Bucks', short: 'MIL', color: '#00471B' }, minute: '20:00 · Sun 21 Apr', league: 'NBA', stadium: 'United Center', status: 'upcoming' },
  r1: { id: 'r1', home: { name: 'Arsenal', short: 'ARS', color: '#EF0107', score: 3 }, away: { name: 'Chelsea', short: 'CHE', color: '#034694', score: 1 }, minute: 'Full Time', league: 'Premier League', stadium: 'Emirates Stadium', status: 'result' },
  r2: { id: 'r2', home: { name: 'Barcelona', short: 'BAR', color: '#A50044', score: 4 }, away: { name: 'Valencia', short: 'VAL', color: '#EE8707', score: 0 }, minute: 'Full Time', league: 'La Liga', stadium: 'Estadi Olímpic', status: 'result' },
  r3: { id: 'r3', home: { name: 'Dortmund', short: 'BVB', color: '#FDE100', score: 2 }, away: { name: 'Leipzig', short: 'RBL', color: '#DD0741', score: 2 }, minute: 'Full Time', league: 'Bundesliga', stadium: 'Signal Iduna Park', status: 'result' },
  r4: { id: 'r4', home: { name: 'Knicks', short: 'NYK', color: '#006BB6', score: 112 }, away: { name: 'Nets', short: 'BKN', color: '#000000', score: 98 }, minute: 'Full Time', league: 'NBA', stadium: 'Madison Square Garden', status: 'result' },
  r5: { id: 'r5', home: { name: 'Napoli', short: 'NAP', color: '#12A0D7', score: 1 }, away: { name: 'Roma', short: 'ROM', color: '#8E1F2F', score: 3 }, minute: 'Full Time', league: 'Serie A', stadium: 'Stadio Diego Armando Maradona', status: 'result' },
};

const events = [
  { id: 'e1', minute: "67'", type: 'goal', team: 'home', player: 'Haaland', desc: '⚽ GOAL! Erling Haaland scores from close range. Man City 2-1 Arsenal', important: true },
  { id: 'e2', minute: "54'", type: 'yellow', team: 'away', player: 'Partey', desc: '🟨 Yellow card for Thomas Partey — reckless challenge on Rodri', important: false },
  { id: 'e3', minute: "43'", type: 'goal', team: 'away', player: 'Saka', desc: '⚽ GOAL! Bukayo Saka equalizes for Arsenal. Man City 1-1 Arsenal', important: true },
  { id: 'e4', minute: "31'", type: 'goal', team: 'home', player: 'De Bruyne', desc: '⚽ GOAL! Kevin De Bruyne opens the scoring. Man City 1-0 Arsenal', important: true },
  { id: 'e5', minute: "18'", type: 'chance', team: 'home', player: 'Haaland', desc: '💥 Big chance! Haaland heads wide from 6 yards out', important: false },
  { id: 'e6', minute: "7'", type: 'chance', team: 'away', player: 'Martinelli', desc: '💥 Martinelli fires just over the bar from 20 yards', important: false },
  { id: 'e7', minute: "1'", type: 'kickoff', team: 'home', player: '', desc: '🟢 Kick off! Man City vs Arsenal underway at Etihad Stadium', important: false },
];

const stats = [
  { label: 'Possession', home: '58%', away: '42%', homeVal: 58, awayVal: 42 },
  { label: 'Shots', home: '12', away: '7', homeVal: 12, awayVal: 7 },
  { label: 'Shots on Target', home: '5', away: '3', homeVal: 5, awayVal: 3 },
  { label: 'Corners', home: '6', away: '2', homeVal: 6, awayVal: 2 },
  { label: 'Fouls', home: '8', away: '11', homeVal: 8, awayVal: 11 },
  { label: 'Yellow Cards', home: '0', away: '1', homeVal: 0, awayVal: 1 },
  { label: 'Passes', home: '421', away: '312', homeVal: 421, awayVal: 312 },
  { label: 'Pass Accuracy', home: '89%', away: '81%', homeVal: 89, awayVal: 81 },
];

const chatMessages = [
  { id: 'cm1', user: 'John Pulse', text: 'Haaland is unreal tonight 🔥', time: '67:23', mine: false },
  { id: 'cm2', user: 'Sarah Kicks', text: 'Arsenal need to wake up in the second half', time: '66:45', mine: false },
  { id: 'cm3', user: 'Me', text: 'De Bruyne running the show as always', time: '65:12', mine: true },
  { id: 'cm4', user: 'NBA Central', text: 'City are too good on the counter', time: '63:00', mine: false },
  { id: 'cm5', user: 'UCL King', text: 'Saka was brilliant for that goal though', time: '44:00', mine: false },
];

// ── Stat Bar ──────────────────────────────────────────────────
function StatBar({ label, home, away, homeVal, awayVal }: {
  label: string; home: string; away: string; homeVal: number; awayVal: number;
}) {
  const total = homeVal + awayVal || 1;
  const homePercent = (homeVal / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-bold text-white w-12 text-left">{home}</span>
        <span className="text-xs text-[#8b9196] flex-1 text-center">{label}</span>
        <span className="text-sm font-bold text-white w-12 text-right">{away}</span>
      </div>
      <div className="flex h-1.5 rounded-full overflow-hidden bg-[#1f1f1f]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${homePercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-[#6CABDD] rounded-l-full"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${100 - homePercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-[#EF0107] rounded-r-full"
        />
      </div>
    </div>
  );
}

// ── Match Detail Page ─────────────────────────────────────────
interface MatchDetailPageProps {
  onBack: () => void;
  matchId?: string;
}

export function MatchDetailPage({ onBack, matchId = 'l1' }: MatchDetailPageProps) {
  const selectedMatch = matchDetails[matchId] ?? match;
  const hasDetailedFeed = matchId === 'l1';
  const [activeTab, setActiveTab] = useState<'commentary' | 'stats' | 'chat'>('commentary');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState(() => hasDetailedFeed ? chatMessages : []);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'chat') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeTab, messages]);

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, {
      id: `cm${Date.now()}`,
      user: 'Me',
      text: chatInput.trim(),
      time: selectedMatch.minute,
      mine: true,
    }]);
    setChatInput('');
  };

  const tabs = [
    { key: 'commentary', label: 'Commentary', icon: MessageCircle },
    { key: 'stats',      label: 'Stats',      icon: BarChart2 },
    { key: 'chat',       label: 'Live Chat',  icon: Zap },
  ] as const;

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">

      {/* Back button */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2a2d31] shrink-0">
        <button
          onClick={onBack}
          className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <p className="text-sm font-bold text-white">{selectedMatch.league}</p>
          <p className="text-xs text-[#8b9196]">{selectedMatch.stadium}</p>
        </div>
        <div className={cn("ml-auto rounded-full px-2.5 py-1 text-xs font-bold", selectedMatch.status === 'live' ? "flex items-center gap-1 bg-[#ef4444]/15 text-[#ef4444]" : selectedMatch.status === 'result' ? "bg-[#1c1e21] text-[#8b9196]" : "bg-[#14233f] text-[#60a5fa]")}>
          {selectedMatch.status === 'live' && <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444] animate-pulse" />}
          {selectedMatch.status === 'live' ? `LIVE ${selectedMatch.minute}` : selectedMatch.minute}
        </div>
      </div>

      {/* Scoreboard */}
      <div className="px-4 py-5 border-b border-[#2a2d31] shrink-0 bg-gradient-to-b from-[#141517] to-[#0a0a0b]">
        <div className="flex items-center justify-between gap-4">

          {/* Home */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black text-white"
              style={{ backgroundColor: `${selectedMatch.home.color}20`, border: `2px solid ${selectedMatch.home.color}40` }}
            >
              {selectedMatch.home.short}
            </div>
            <p className="text-sm font-bold text-white text-center">{selectedMatch.home.name}</p>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-3">
              {typeof selectedMatch.home.score === 'number' && typeof selectedMatch.away.score === 'number' ? (
                <>
                  <span className="text-5xl font-black text-white">{selectedMatch.home.score}</span>
                  <span className="text-2xl text-[#8b9196]">-</span>
                  <span className="text-5xl font-black text-white">{selectedMatch.away.score}</span>
                </>
              ) : <span className="text-lg font-bold text-[#8b9196]">VS</span>}
            </div>
            <div className="flex items-center gap-1">
              <Clock className={cn("w-3 h-3", selectedMatch.status === 'live' ? "text-[#ef4444]" : "text-[#8b9196]")} />
              <span className={cn("text-xs font-bold", selectedMatch.status === 'live' ? "text-[#ef4444]" : "text-[#8b9196]")}>{selectedMatch.status === 'live' ? selectedMatch.minute : selectedMatch.status === 'result' ? 'Full Time' : 'Kick-off'}</span>
            </div>
          </div>

          {/* Away */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black text-white"
              style={{ backgroundColor: `${selectedMatch.away.color}20`, border: `2px solid ${selectedMatch.away.color}40` }}
            >
              {selectedMatch.away.short}
            </div>
            <p className="text-sm font-bold text-white text-center">{selectedMatch.away.name}</p>
          </div>
        </div>

        {/* Goal scorers */}
        <div className="flex justify-between mt-3 px-2">
          <div className="text-xs text-[#8b9196] space-y-0.5">
            {(hasDetailedFeed ? events : []).filter(e => e.type === 'goal' && e.team === 'home').map(e => (
              <p key={e.id}>⚽ {e.player} {e.minute}</p>
            ))}
          </div>
          <div className="text-xs text-[#8b9196] space-y-0.5 text-right">
            {(hasDetailedFeed ? events : []).filter(e => e.type === 'goal' && e.team === 'away').map(e => (
              <p key={e.id}>{e.minute} {e.player} ⚽</p>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-[#2a2d31] shrink-0">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all',
                activeTab === tab.key
                  ? 'bg-[#ef4444] text-white'
                  : 'text-[#8b9196] hover:text-white hover:bg-white/5'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="h-full"
          >

            {/* ── Commentary ── */}
            {activeTab === 'commentary' && (
              <div className="divide-y divide-[#2a2d31]">
                {!hasDetailedFeed && <p className="px-4 py-8 text-center text-sm text-[#8b9196]">Detailed commentary is not available for this match in the current preview.</p>}
                {(hasDetailedFeed ? events : []).map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={cn(
                      'flex gap-3 px-4 py-3',
                      event.important && 'bg-[#ef4444]/5'
                    )}
                  >
                    <div className="w-10 shrink-0 text-right">
                      <span className={cn(
                        'text-xs font-black',
                        event.important ? 'text-[#ef4444]' : 'text-[#8b9196]'
                      )}>
                        {event.minute}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className={cn(
                        'text-sm leading-relaxed',
                        event.important ? 'text-white font-semibold' : 'text-[#8b9196]'
                      )}>
                        {event.desc}
                      </p>
                      {event.important && (
                        <div className="mt-1 flex items-center gap-1">
                          <Shield className="w-3 h-3 text-[#ef4444]" />
                          <span className="text-[10px] text-[#ef4444] font-bold">KEY EVENT</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* ── Stats ── */}
            {activeTab === 'stats' && (
              <div className="px-4 py-4">
                {!hasDetailedFeed && <p className="py-8 text-center text-sm text-[#8b9196]">Match statistics are not connected for this fixture yet.</p>}
                {/* Team labels */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-black text-white">{selectedMatch.home.short}</span>
                  <span className="text-xs text-[#8b9196]">Match Stats</span>
                  <span className="text-sm font-black text-white">{selectedMatch.away.short}</span>
                </div>
                {(hasDetailedFeed ? stats : []).map(stat => (
                  <StatBar key={stat.label} {...stat} />
                ))}
              </div>
            )}

            {/* ── Live Chat ── */}
            {activeTab === 'chat' && (
              <div className="flex flex-col h-full">
                {!hasDetailedFeed && <p className="px-4 py-3 text-xs text-[#8b9196]">Live chat is a local preview and is not shared with other viewers.</p>}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className={cn('flex gap-2', msg.mine ? 'justify-end' : 'justify-start')}
                    >
                      {!msg.mine && (
                        <div className="w-6 h-6 rounded-full bg-[#ef4444]/20 flex items-center justify-center text-[10px] font-black text-[#ef4444] shrink-0 mt-1">
                          {msg.user[0]}
                        </div>
                      )}
                      <div className={cn(
                        'max-w-[75%]',
                        msg.mine ? 'items-end' : 'items-start'
                      )}>
                        {!msg.mine && (
                          <p className="text-[10px] text-[#8b9196] mb-0.5 ml-1">{msg.user}</p>
                        )}
                        <div className={cn(
                          'px-3 py-2 rounded-2xl text-sm',
                          msg.mine
                            ? 'bg-[#ef4444] text-white rounded-br-sm'
                            : 'bg-[#141517] text-[#e7e9ea] border border-[#2a2d31] rounded-bl-sm'
                        )}>
                          {msg.text}
                        </div>
                        <p className="text-[10px] text-[#8b9196] mt-0.5 mx-1">{msg.time}</p>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={bottomRef} />
                </div>

                {/* Chat Input */}
                <div className="flex items-center gap-2 px-3 py-2 border-t border-[#2a2d31] bg-black shrink-0">
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage()}
                    placeholder="React to the selectedMatch..."
                    className="flex-1 bg-[#141517] border border-[#2a2d31] px-4 py-2 rounded-full text-sm outline-none text-white placeholder:text-[#8b9196] focus:border-[#ef4444]/30 transition-all"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!chatInput.trim()}
                    className="w-9 h-9 bg-[#ef4444] rounded-full flex items-center justify-center hover:bg-[#dc2626] transition-colors disabled:opacity-40 shrink-0"
                  >
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
