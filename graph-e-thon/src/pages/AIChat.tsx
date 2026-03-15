import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send, BrainCircuit, User, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';

type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'ai',
    content: "Hi Alex! I noticed your Stress Score went up slightly today. How are you feeling regarding your upcoming Data Structures exam?",
    timestamp: '10:00 AM',
  },
  {
    id: '2',
    role: 'user',
    content: "Honestly, I'm pretty overwhelmed. There's just so much material and I feel behind.",
    timestamp: '10:05 AM',
  },
  {
    id: '3',
    role: 'ai',
    content: "It's completely normal to feel overwhelmed when tackling a large subject like Data Structures. Let's break it down into smaller, manageable chunks. Have you reviewed the core concepts of Trees and Graphs yet?",
    timestamp: '10:06 AM',
  }
];

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "I hear you. Let me create a focused 30-minute study block for Graphs right now. Taking small steps is the best way to regain control. Look at your planner when you're ready.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent">
          MindBridge Companion
        </h1>
        <p className="text-slate-500 mt-1">A safe space to discuss stress, productivity, and mental well-being.</p>
      </div>

      <Card className="flex-1 flex flex-col bg-white border border-slate-200 shadow-sm overflow-hidden relative">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 flex items-center bg-slate-50/50 backdrop-blur-md">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
            <BrainCircuit className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">MindBridge AI</h3>
            <p className="text-xs text-primary-600 font-medium">Online • Supportive & Analytical Mode</p>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={cn(
                "flex max-w-[80%] animate-fade-in",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div 
                className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1",
                  msg.role === 'user' ? "bg-slate-200 ml-3" : "bg-primary-100 mr-3"
                )}
              >
                {msg.role === 'user' ? (
                  <User className="h-4 w-4 text-slate-600" />
                ) : (
                  <BrainCircuit className="h-4 w-4 text-primary-600" />
                )}
              </div>
              
              <div>
                <div 
                  className={cn(
                    "px-4 py-3 rounded-2xl shadow-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-primary-600 text-white rounded-tr-sm" 
                      : "bg-white border border-slate-100 text-slate-800 rounded-tl-sm"
                  )}
                >
                  {msg.content}
                </div>
                <div 
                  className={cn(
                    "text-[11px] text-slate-400 mt-1 flex",
                    msg.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <form 
            onSubmit={handleSendMessage}
            className="flex items-center bg-slate-50 border border-slate-200 rounded-full px-2 py-2 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all shadow-inner"
          >
            <button type="button" className="p-2 text-slate-400 hover:text-slate-600 rounded-full transition-colors">
              <Paperclip className="h-5 w-5" />
            </button>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="How are you feeling today?"
              className="flex-1 bg-transparent border-none outline-none px-3 text-slate-800 placeholder:text-slate-400"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="rounded-full shadow-md shrink-0 h-10 w-10 transition-transform active:scale-95"
              disabled={!inputValue.trim()}
            >
              <Send className="h-4 w-4 ml-0.5" />
            </Button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              MindBridge AI analyzes sentiment to improve your study plan.
            </span>
          </div>
        </div>

      </Card>
    </div>
  );
}
