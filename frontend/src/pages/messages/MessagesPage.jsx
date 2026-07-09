import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import ConversationListItem from '../../components/chat/ConversationListItem';
import ChatWindow from '../../components/chat/ChatWindow';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import * as messageService from '../../services/messageService';

const MessagesPage = () => {
  const location = useLocation();
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(location.state?.conversationId || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    messageService.listMyConversations().then((res) => {
      setConversations(res.data);
      if (!activeId && res.data.length) setActiveId(res.data[0]._id);
    }).finally(() => setLoading(false));
  }, []);

  const active = conversations.find((c) => c._id === activeId);

  return (
    <div className="container-app py-10">
      <h1 className="text-2xl font-display font-bold mb-6">Messages</h1>
      <div className="grid md:grid-cols-[300px_1fr] rounded-2xl border border-pine-100 dark:border-pine-800 overflow-hidden h-[70vh]">
        <div className="border-r border-pine-100 dark:border-pine-800 overflow-y-auto p-2 space-y-1">
          {loading ? <Spinner label="Loading conversations..." /> : conversations.length === 0 ? (
            <div className="p-4"><EmptyState icon={MessageCircle} title="No conversations yet" description="Message a seller or provider to get started." /></div>
          ) : (
            conversations.map((c) => (
              <ConversationListItem key={c._id} conversation={c} active={c._id === activeId} onClick={() => setActiveId(c._id)} />
            ))
          )}
        </div>
        <div>
          {active ? <ChatWindow conversation={active} /> : (
            <div className="h-full flex items-center justify-center text-ink/40 dark:text-paper/40 text-sm">Select a conversation</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
