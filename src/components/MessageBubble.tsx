import { motion } from 'motion/react';
import { User, Bot, Copy, Check } from 'lucide-react';
import Markdown from 'react-markdown';
import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const MessageBubble = ({ message }: { message: Message }) => {
  const [copied, setCopied] = useState(false);
  const isAI = message.role === 'assistant';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={`flex w-full gap-4 mb-8 ${isAI ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg ${
        isAI 
          ? 'bg-gradient-to-br from-indigo-600 to-purple-600 border border-white/10' 
          : 'bg-slate-800 border border-white/5'
      }`}>
        {isAI ? <Bot className="w-6 h-6 text-white" /> : <User className="w-6 h-6 text-slate-300" />}
      </div>

      {/* Content Container */}
      <div className={`flex flex-col max-w-[85%] lg:max-w-[70%] ${isAI ? 'items-start' : 'items-end'}`}>
        <div className={`relative group px-5 py-4 rounded-3xl shadow-xl transition-all ${
          isAI 
            ? 'glass-panel rounded-tl-none text-slate-200' 
            : 'bg-primary text-white rounded-tr-none font-semibold'
        }`}>
          {/* Copy Button for AI */}
          {isAI && (
            <button
              onClick={copyToClipboard}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Copy response"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            </button>
          )}

          <div className="prose prose-invert prose-sm max-w-none">
            <Markdown>{message.content}</Markdown>
          </div>
        </div>
        
        <span className="text-[11px] text-slate-500 mt-2 font-medium tracking-wide flex items-center gap-1.5">
          {isAI ? 'Timestag AI' : 'You'} • {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  );
};
