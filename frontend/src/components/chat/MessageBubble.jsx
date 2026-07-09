import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { formatDateTime } from '../../utils/formatters';

const MessageBubble = ({ message }) => {
  const { user } = useAuth();
  const isMine = message.sender?._id === user._id;

  return (
    <div className={`flex ${isMine ? 'justify-end' : 'justify-start'} mb-3`}>
      <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${isMine ? 'bg-pine-600 text-white rounded-br-sm' : 'bg-pine-50 dark:bg-pine-800/50 rounded-bl-sm'}`}>
        {message.image && <img src={message.image} alt="" className="rounded-lg mb-1.5 max-h-56 object-cover" />}
        {message.text && <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>}
        <span className={`block text-[10px] mt-1 ${isMine ? 'text-pine-100' : 'text-ink/40 dark:text-paper/40'}`}>{formatDateTime(message.createdAt)}</span>
      </div>
    </div>
  );
};

export default MessageBubble;
