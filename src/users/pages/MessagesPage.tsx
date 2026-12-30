import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDetailView } from '../../contexts/DetailViewContext';
import type { Chat as ChatType } from '../components/messages/types';
import { Chat, mockChats } from '../components/messages/Chat';

export function MessagesPage() {
  const navigate = useNavigate();
  const { chatId } = useParams<{ chatId: string }>();
  const [activeChat, setActiveChat] = useState<ChatType | null>(null);
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 768 : false);
  
  const { setShowDetailView } = useDetailView();

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (chatId) {
      setActiveChat(mockChats.find(chat => chat.id === chatId) ?? null);
    } else if (!isDesktop) {
      setActiveChat(null);
    }
  }, [chatId, isDesktop]);

  useEffect(() => {
    if (isDesktop && !chatId && !activeChat && mockChats.length > 0) {
      setActiveChat(mockChats[0]);
    }
  }, [isDesktop, activeChat, chatId]);

  // Update detail view state when chat is selected on mobile
  useEffect(() => {
    setShowDetailView(activeChat !== null && !isDesktop);
  }, [activeChat, isDesktop, setShowDetailView]);

  const handleSelectChat = (chat: ChatType | null) => {
    setActiveChat(chat);
    navigate(chat ? `/messages/${chat.id}` : '/messages');
  };

  const handleBackFromChat = () => {
    setActiveChat(null);
    setShowDetailView(false);
    navigate('/messages');
  };

  return (
    <Chat 
      isDesktop={isDesktop} 
      activeChat={activeChat} 
      onSelectChat={handleSelectChat} 
      onBack={handleBackFromChat} 
    />
  );
}
