/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Sparkles, Menu, X, Trash2, Command, Mic, Paperclip, Loader2, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { MessageBubble } from './components/MessageBubble';
import { Logo } from './components/Logo';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: [...messages, userMessage].map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: "You are Timestag AI, a professional SEO Expert and Keyword Planner. Your goal is to help users find search volume, analyze website traffic, and perform keyword research. You provide data-driven insights with a focus on accuracy. Use Google Search grounding to retrieve real-time data about website volume, keyword trends, and SEO metrics. Format your responses with clear tables, bullet points, and professional Markdown.",
          tools: [{ googleSearch: {} }]
        }
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text || "I'm sorry, I encountered an error processing your request.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting to my neural network. Please check your connection and try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  const suggestions = [
    { text: "Search volume for 'AI Chatbots'", icon: "📈" },
    { text: "Analyze traffic for google.com", icon: "🌐" },
    { text: "Top keywords for SaaS startups", icon: "🔑" },
    { text: "SEO audit for my website", icon: "🔍" }
  ];

  return (
    <div className="flex h-screen bg-secondary overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onNewChat={clearChat} 
      />

      <div className="flex-1 flex flex-col relative min-w-0 bg-background-image-gradient-dark">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 glass-panel border-b-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-white/5 rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <Logo className="w-6 h-6" />
              <span className="font-display font-bold text-lg ai-gradient-text">Timestag</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-slate-400 text-sm font-medium">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>SEO & Keyword Planner Engine Active</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={clearChat}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Clear Data</span>
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto scrollbar-hide px-4 lg:px-0">
          <div className="max-w-4xl mx-auto py-12 min-h-full flex flex-col">
            {messages.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center px-6"
              >
                <Logo className="w-20 h-20 mb-8" />
                <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4 tracking-tight">
                  Analyze <span className="ai-gradient-text">Search Volume</span> & SEO
                </h2>
                <p className="text-slate-400 max-w-lg mx-auto text-lg mb-12 leading-relaxed">
                  Timestag AI is your professional SEO partner. Research keywords, find website traffic volume, and get real-time search engine data.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                  {suggestions.map((s) => (
                    <button
                      key={s.text}
                      onClick={() => setInput(s.text)}
                      className="group p-5 text-left glass-panel rounded-3xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300 flex items-start gap-4"
                    >
                      <span className="text-2xl">{s.icon}</span>
                      <div>
                        <div className="font-semibold text-slate-200 mb-1 group-hover:text-primary transition-colors">{s.text}</div>
                        <div className="text-xs text-slate-500">Click to analyze</div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="space-y-2">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-4 mb-8"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg border border-white/10">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="glass-panel px-6 py-4 rounded-3xl rounded-tl-none flex items-center gap-3">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 1] }}
                          className="w-1.5 h-1.5 bg-primary rounded-full"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ repeat: Infinity, duration: 1, delay: 0.2, times: [0, 0.5, 1] }}
                          className="w-1.5 h-1.5 bg-primary rounded-full"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ repeat: Infinity, duration: 1, delay: 0.4, times: [0, 0.5, 1] }}
                          className="w-1.5 h-1.5 bg-primary rounded-full"
                        />
                      </div>
                      <span className="text-sm text-slate-400 font-medium">Timestag is thinking...</span>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input Area */}
        <footer className="p-6 lg:p-10 relative">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition-opacity duration-500" />
            
            <div className="relative glass-panel rounded-[2rem] p-2 flex items-end gap-2 shadow-2xl">
              <button className="p-3 text-slate-500 hover:text-slate-300 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Message Timestag AI..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 py-3 px-2 resize-none max-h-48 scrollbar-hide"
                rows={1}
                style={{ height: 'auto', minHeight: '44px' }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = `${target.scrollHeight}px`;
                }}
              />

              <div className="flex items-center gap-1 pr-2 pb-1">
                <button className="p-2 text-slate-500 hover:text-slate-300 transition-colors hidden sm:flex">
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className={`p-3 rounded-2xl transition-all duration-300 ${
                    input.trim() && !isLoading
                      ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-100'
                      : 'bg-white/5 text-slate-600 scale-95 cursor-not-allowed'
                  }`}
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-6 text-[10px] text-slate-600 font-medium uppercase tracking-[0.2em]">
              <div className="flex items-center gap-1.5">
                <Command className="w-3 h-3" />
                <span>Enter to send</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-slate-600 rounded-full" />
                <span>Gemini 3.1 Pro</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-slate-600 rounded-full" />
                <span>Privacy Protected</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
