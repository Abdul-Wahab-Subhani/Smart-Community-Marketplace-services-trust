import React, { useEffect, useRef, useState } from 'react';
import { Send, ImagePlus } from 'lucide-react';
import toast from 'react-hot-toast';
import MessageBubble from './MessageBubble';
import Avatar from '../common/Avatar';
import Spinner from '../common/Spinner';
import * as messageService from '../../services/messageService';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';

const ChatWindow = ({ conversation }) => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [typingUser, setTypingUser] = useState(false);
  const bottomRef = useRef();
  const fileRef = useRef();
  const typingTimeout = useRef();

  const other = conversation.participants.find((p) => p._id !== user._id) || conversation.participants[0];

  useEffect(() => {
    setLoading(true);
    messageService.getMessages(conversation._id).then((res) => {
      setMessages(res.data);
      setLoading(false);
    });
    socket?.emit('conversation:join', conversation._id);
    return () => socket?.emit('conversation:leave', conversation._id);
  }, [conversation._id]);

  useEffect(() => {
    if (!socket) return;
    const onNew = (msg) => {
      if (msg.conversation === conversation._id) setMessages((prev) => [...prev, msg]);
    };
    const onTypingStart = ({ conversationId }) => conversationId === conversation._id && setTypingUser(true);
    const onTypingStop = ({ conversationId }) => conversationId === conversation._id && setTypingUser(false);

    socket.on('message:new', onNew);
    socket.on('typing:start', onTypingStart);
    socket.on('typing:stop', onTypingStop);
    return () => {
      socket.off('message:new', onNew);
      socket.off('typing:start', onTypingStart);
      socket.off('typing:stop', onTypingStop);
    };
  }, [socket, conversation._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleTyping = () => {
    socket?.emit('typing:start', { conversationId: conversation._id });
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => socket?.emit('typing:stop', { conversationId: conversation._id }), 1500);
  };

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) return;
    const formData = new FormData();
    formData.append('conversationId', conversation._id);
    if (text.trim()) formData.append('text', text.trim());
    if (image) formData.append('image', image);
    try {
      const res = await messageService.sendMessage(formData);
      setMessages((prev) => [...prev, res.data]);
      setText('');
      setImage(null);
    } catch (err) {
      toast.error('Could not send message');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-4 border-b border-pine-100 dark:border-pine-800">
        <Avatar src={other?.avatar} name={other?.name} size="sm" />
        <div>
          <p className="font-semibold text-sm">{other?.name}</p>
          {typingUser && <p className="text-xs text-pine-500">typing...</p>}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {loading ? <Spinner label="Loading messages..." /> : (
          <>
            {messages.map((m) => <MessageBubble key={m._id} message={m} />)}
            <div ref={bottomRef} />
          </>
        )}
      </div>
      <form onSubmit={send} className="flex items-center gap-2 p-3 border-t border-pine-100 dark:border-pine-800">
        <button type="button" onClick={() => fileRef.current?.click()} className="p-2 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800">
          <ImagePlus className="w-5 h-5 text-pine-500" />
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => setImage(e.target.files[0])} />
        <input
          value={text}
          onChange={(e) => { setText(e.target.value); handleTyping(); }}
          placeholder={image ? image.name : 'Type a message...'}
          className="flex-1 rounded-xl border border-pine-200 dark:border-pine-700 bg-white/70 dark:bg-pine-800/40 px-4 py-2.5 text-sm outline-none focus:border-pine-500"
        />
        <button type="submit" className="p-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
