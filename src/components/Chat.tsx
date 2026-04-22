import React, { useState, useEffect, useRef } from 'react';
import { collection, query, onSnapshot, addDoc, orderBy, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, MessageSquare, User, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatProps {
  donationId: string;
  donationName: string;
  onClose: () => void;
}

export default function Chat({ donationId, donationName, onClose }: ChatProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'donations', donationId, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return unsubscribe;
  }, [donationId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !auth.currentUser) return;

    const messageData = {
      senderId: auth.currentUser.uid,
      senderName: auth.currentUser.displayName || 'User',
      text: inputText.trim(),
      timestamp: serverTimestamp()
    };

    setInputText('');
    await addDoc(collection(db, 'donations', donationId, 'messages'), messageData);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-[32px] shadow-2xl border border-slate-100 flex flex-col overflow-hidden z-[60]"
    >
      {/* Header */}
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center">
            <MessageSquare size={20} />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight line-clamp-1">{donationName}</p>
            <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Active Coordination</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-grow p-4 overflow-y-auto space-y-4 no-scrollbar bg-slate-50"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
              <MessageSquare size={32} />
            </div>
            <p className="text-slate-400 text-sm font-medium">No messages yet. Start coordinating pickup or specific needs here.</p>
          </div>
        ) : (
          messages.map((m) => (
            <div 
              key={m.id} 
              className={cn(
                "flex flex-col max-w-[80%]",
                m.senderId === auth.currentUser?.uid ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "px-4 py-2 rounded-2xl text-sm font-medium",
                m.senderId === auth.currentUser?.uid 
                  ? "bg-slate-900 text-white rounded-br-none shadow-lg shadow-slate-200" 
                  : "bg-white text-slate-800 rounded-bl-none border border-slate-100"
              )}>
                {m.text}
              </div>
              <div className="flex items-center gap-1 mt-1 px-1">
                <span className="text-[9px] font-bold text-slate-400">{m.senderName}</span>
                <span className="text-[8px] text-slate-300">•</span>
                <span className="text-[9px] font-bold text-slate-400">
                  {m.timestamp?.toDate() ? new Date(m.timestamp.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
        <input 
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
        />
        <button 
          type="submit"
          disabled={!inputText.trim()}
          className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          <Send size={20} />
        </button>
      </form>
    </motion.div>
  );
}
