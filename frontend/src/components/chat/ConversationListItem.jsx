import React from 'react';
import Avatar from '../common/Avatar';
import { timeAgo } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';

const ConversationListItem = ({ conversation, active, onClick }) => {
  const { user } = useAuth();
  const other = conversation.participants.find((p) => p._id !== user._id) || conversation.participants[0];

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
        active ? 'bg-pine-600 text-white' : 'hover:bg-pine-50 dark:hover:bg-pine-800/50'
      }`}
    >
      <Avatar src={other?.avatar} name={other?.name} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-sm truncate">{other?.name}</span>
          <span className={`text-[11px] shrink-0 ${active ? 'text-pine-100' : 'text-ink/40 dark:text-paper/40'}`}>{timeAgo(conversation.lastMessageAt)}</span>
        </div>
        <p className={`text-xs truncate ${active ? 'text-pine-100' : 'text-ink/50 dark:text-paper/50'}`}>{conversation.lastMessage || 'Start the conversation'}</p>
      </div>
    </button>
  );
};

export default ConversationListItem;
