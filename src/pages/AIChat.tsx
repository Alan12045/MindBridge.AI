import { useState, type FormEvent } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send, BrainCircuit, User, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenerativeAI } from '@google/generative-ai';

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
  }
];

// Initialize Gemini utility
const getGenAI = () => {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key || key === "YOUR_GEMINI_API_KEY_HERE") return null;
  return new GoogleGenerativeAI(key);
};

const SYSTEM_PROMPT = `
You are MindBridge AI, an empathetic mental health and learning companion for students. 
Your goal is to help students manage academic stress, track emotional well-being, and improve productivity.
- Be supportive, empathetic, and non-judgmental.
- Provide actionable advice for academic stress (e.g., study techniques, time management).
- If the user seems in severe distress, gently suggest they speak to a human counselor.
- Keep responses concise and formatted for a chat interface.
- You are talking to "Alex", a Computer Science student.
`;

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let text = '';
      const genAIInstance = getGenAI();
      const isPlaceholder = !genAIInstance;

      if (isPlaceholder) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const mockResponses = [
          "I'm here to support you! How is your study session going?",
          "That sounds challenging. Remember to take short breaks!",
          "I've analyzed your stress. A 5-minute breathing exercise might help.",
          "You're making great progress! Keep going!",
          "It's okay to feel overwhelmed. Let's break tasks into manageable steps."
        ];
        text = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      } else {
        const model = genAIInstance.getGenerativeModel({ 
          model: "gemini-1.5-flash",
          systemInstruction: SYSTEM_PROMPT 
        });
        const history = messages.map(m => ({ 
          role: m.role === 'user' ? 'user' : 'model', 
          parts: [{ text: m.content }] 
        }));
        const chat = model.startChat({ history });
        const result = await chat.sendMessage(inputValue);
        const response = await result.response;
        text = response.text();
      }

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "I'm having a little trouble connecting. Switched to 'Internal Support Mode'—how else can I help?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto block">
      <Card className="flex-1 flex flex-col mb-4 overflow-hidden border-primary-100 shadow-xl shadow-primary-500/5 relative">
        <div className="p-4 border-b border-primary-50 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-600 rounded-lg shadow-lg shadow-primary-500/30">
              <BrainCircuit className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800">MindBridge Companion</h2>
              <div className="flex items-center text-[10px] text-emerald-600 font-bold uppercase tracking-widest">
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
                Empathetic AI Online
              </div>
            </div>
          </div>
          <div className="hidden sm:flex space-x-2">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
              <Paperclip className="h-4 w-4 text-slate-400" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                message.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "p-2 rounded-xl mt-1 shadow-sm",
                message.role === 'user' ? "ml-3 bg-primary-600" : "mr-3 bg-slate-100"
              )}>
                {message.role === 'user' ? (
                  <User className="h-4 w-4 text-white" />
                ) : (
                  <BrainCircuit className="h-4 w-4 text-primary-600" />
                )}
              </div>
              <div className="flex flex-col">
                <div
                  className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                    message.role === 'user'
                      ? "bg-primary-600 text-white rounded-tr-none"
                      : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
                  )}
                >
                  {message.content}
                </div>
                <span className={cn(
                  "text-[10px] mt-1.5 font-bold text-slate-400 uppercase tracking-tighter",
                  message.role === 'user' ? "text-right" : "text-left"
                )}>
                  {message.timestamp}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center space-x-2 text-primary-600 animate-pulse">
              <BrainCircuit className="h-4 w-4 animate-bounce" />
              <span className="text-xs font-black uppercase tracking-widest">MindBridge is thinking...</span>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-50 bg-white">
          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything or share how you feel..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none transition-all placeholder:text-slate-400"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="px-6 rounded-xl shadow-lg shadow-primary-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100"
              disabled={isLoading}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="text-[10px] text-center text-slate-400 mt-3 font-bold uppercase tracking-widest">
            AI can make mistakes. Consider speaking to a counselor for serious concerns.
          </p>
        </div>
      </Card>
    </div>
  );
}
