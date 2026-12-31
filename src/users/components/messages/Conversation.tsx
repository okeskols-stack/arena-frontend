import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowLeft } from 'lucide-react';
import { cn } from '../../../lib/utils';
import type { Chat } from './types';
import { Avatar } from './Avatar';

interface ConversationListProps {
  chats: Chat[];
  activeChat: Chat | null;
  onSelectChat: (chat: Chat) => void;
}

export function Conversation({ chats, activeChat, onSelectChat }: ConversationListProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filtered = chats.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.handle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <aside className="flex w-full shrink-0 flex-col overflow-hidden border-r border-[#2a2d31] bg-[#0a0a0b] md:w-[340px]">
      {/* Header */}
      <div className="shrink-0 border-b border-[#2a2d31] bg-[#0a0a0b]/95 px-4 pb-4 pt-5 backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-3.5">
          <button 
            onClick={() => navigate('/')} 
            className="p-1 -ml-1 rounded-full hover:bg-white/10 text-[#71767b] hover:text-white md:hidden"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#ef4444]">Your conversations</p><h1 className="mt-1 text-[25px] font-extrabold tracking-[-.045em] text-[#f1f3f4]">Messages</h1></div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#2a2d31] bg-[#141517] px-3.5 py-3 transition-colors focus-within:border-[#ef4444]/50">
          <Search className="w-4 h-4 text-[#71767b] shrink-0" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search conversations..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-[#71767b] outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 rounded-full hover:bg-white/10 transition-colors duration-200">
              <X className="w-4 h-4 text-[#71767b] hover:text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center px-8">
              <p className="text-5xl mb-4">💬</p>
              <p className="font-bold text-white mb-1.5 text-base">No messages found</p>
              <p className="text-sm text-[#71767b] leading-relaxed">Start a conversation with someone to begin</p>
            </div>
          ) : filtered.map((chat, i) => (
            <motion.button
              key={chat.id}
              type="button"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.25 }}
              onClick={() => onSelectChat(chat)}
              className={cn(
                'mx-2 my-1 flex w-[calc(100%-1rem)] items-start gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors duration-200',
                activeChat?.id === chat.id ? 'border-[#ef4444]/25 bg-[#3a1618]/45' : 'hover:border-[#2a2d31] hover:bg-[#141517]'
              )}
            >
              <Avatar name={chat.name} online={chat.online} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <p className="font-bold text-sm text-white truncate">{chat.name}</p>
                  <span className="text-[10px] text-[#71767b] shrink-0 font-medium">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between gap-2 min-h-5">
                  <p className="text-xs text-[#71767b] truncate flex-1 leading-snug">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="min-w-[20px] h-5 bg-[#ef4444] text-white text-[9px] font-black rounded-full flex items-center justify-center px-1.5 shrink-0 shadow-sm">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </aside>
  );
}
