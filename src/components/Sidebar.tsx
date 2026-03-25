import { motion } from 'motion/react';
import { Plus, MessageSquare, Settings, LogOut, History, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface SidebarProps {
  onNewChat: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar = ({ onNewChat, isOpen, setIsOpen }: SidebarProps) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 glass-panel border-r border-white/5 flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <span className="font-display font-bold text-xl tracking-tight ai-gradient-text">Timestag AI</span>
        </div>

        {/* New Chat Button */}
        <div className="px-4 mb-6">
          <button
            onClick={() => {
              onNewChat();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-medium transition-all shadow-lg shadow-primary/20 group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span>New Conversation</span>
          </button>
        </div>

        {/* Navigation / History */}
        <div className="flex-1 overflow-y-auto px-4 space-y-2 scrollbar-hide">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2 flex items-center gap-2">
            <History className="w-3 h-3" />
            Recent Chats
          </div>
          
          {[
            "Quantum Computing Basics",
            "Creative Writing Prompt",
            "React Performance Tips",
            "Future of AI Design"
          ].map((chat, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-sm text-left group"
            >
              <MessageSquare className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              <span className="truncate">{chat}</span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-sm">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-sm">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
