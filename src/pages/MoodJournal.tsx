import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FlowAreaChart } from '../components/ui/Charts';
import { Smile, Meh, Frown, Mic, PenTool, Calendar as CalendarIcon, Filter, X, BrainCircuit } from 'lucide-react';
import { cn } from '../lib/utils';

const moodHistoryData = [
  { name: 'Mon', value: 3 },
  { name: 'Tue', value: 4 },
  { name: 'Wed', value: 2 },
  { name: 'Thu', value: 1 },
  { name: 'Fri', value: 5 },
  { name: 'Sat', value: 4 },
  { name: 'Sun', value: 4 },
];

const moodMonthData = [
  { name: 'Jan', value: 4 },
  { name: 'Feb', value: 3 },
  { name: 'Mar', value: 4 },
  { name: 'Apr', value: 5 },
  { name: 'May', value: 2 },
  { name: 'Jun', value: 3 },
  { name: 'Jul', value: 4 },
  { name: 'Aug', value: 5 },
  { name: 'Sep', value: 3 },
  { name: 'Oct', value: 4 },
  { name: 'Nov', value: 4 },
  { name: 'Dec', value: 5 },
];

export function MoodJournal() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showSentiment, setShowSentiment] = useState(false);
  const [sentimentMessage, setSentimentMessage] = useState('');
  const [filterMood, setFilterMood] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [entries, setEntries] = useState([
    {
      id: 1,
      mood: 5,
      label: 'Great',
      note: 'Finally finished that massive React project. The routing was tricky but it all clicked eventually. Feeling completely relieved.',
      timestamp: 'Yesterday, 8:00 PM',
      tags: ['Productive', 'Relieved']
    },
    {
      id: 2,
      mood: 3,
      label: 'Okay',
      note: 'A bit of a slow start today, but managing to stay on track. Focus could be better.',
      timestamp: 'Today, 10:30 AM',
      tags: ['Steady']
    }
  ]);

  const moods = [
    { value: 1, icon: Frown, label: 'Stressed', color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' },
    { value: 3, icon: Meh, label: 'Okay', color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200' },
    { value: 5, icon: Smile, label: 'Great', color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  ];

  const handleLogEntry = () => {
    if (!selectedMood) return;
    
    const moodObj = moods.find(m => m.value === selectedMood);
    const newEntry = {
      id: Date.now(),
      mood: selectedMood,
      label: moodObj?.label || 'Neutral',
      note: note || 'No note added.',
      timestamp: 'Just now',
      tags: note.toLowerCase().includes('exam') ? ['Academic stress'] : ['Personal']
    };

    setEntries([newEntry, ...entries]);
    
    // AI Sentiment Reflection Logic
    const reflections: Record<number, string> = {
      1: "I'm sorry you're feeling this way. It's okay to have low points. Remember that academic pressure is temporary. Deep breathing helps.",
      3: "A steady pace is good. Make sure to stay hydrated and take small breaks to maintain this balance.",
      5: "Fantastic energy! You're in a great mental state. This is an ideal time for your most challenging study tasks."
    };

    setSentimentMessage(reflections[selectedMood] || "Thank you for reflecting. Tracking your emotions is the first step to mastering them.");
    setShowSentiment(true);
    
    setNote('');
    setSelectedMood(null);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setNote(prev => prev + (prev ? ' ' : '') + "I'm feeling much better after talking to the AI companion.");
        setIsRecording(false);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 animate-in fade-in duration-700">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">Mood & Reflection</h1>
        <p className="text-slate-500 mt-1">Track your emotional journey and discover patterns with AI-driven insights.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-primary-100 shadow-xl shadow-primary-500/5 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-primary-50 pb-4">
              <CardTitle className="text-lg flex items-center">
                <PenTool className="h-5 w-5 mr-2 text-primary-600" />
                New Reflection
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Current Vibe</label>
                <div className="grid grid-cols-3 gap-4">
                  {moods.map((mood) => {
                    const isSelected = selectedMood === mood.value;
                    return (
                      <button
                        key={mood.value}
                        onClick={() => setSelectedMood(mood.value)}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 transform active:scale-90",
                          isSelected 
                            ? `${mood.bg} ${mood.border} shadow-lg -translate-y-1` 
                            : "bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200"
                        )}
                      >
                        <mood.icon className={cn("h-8 w-8 mb-2", isSelected ? mood.color : "text-slate-300")} />
                        <span className={cn("text-[10px] uppercase font-black tracking-tighter", isSelected ? mood.color : "text-slate-400")}>
                          {mood.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <div>
                <label className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Journal Entry
                  <button 
                    onClick={toggleRecording}
                    className={cn(
                      "flex items-center text-[10px] px-2 py-1 rounded-full transition-all active:scale-95",
                      isRecording ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20" : "bg-primary-50 text-primary-600 hover:bg-primary-100"
                    )}
                  >
                    <Mic className={cn("h-3 w-3 mr-1", isRecording && "animate-pulse")} /> {isRecording ? 'Listening...' : 'Voice Note'}
                  </button>
                </label>
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full h-40 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm resize-none focus-visible:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 placeholder:text-slate-400 transition-all shadow-inner"
                  placeholder="How was your day? What's on your mind?"
                />
              </div>
              <Button 
                className="w-full h-12 rounded-xl shadow-lg shadow-primary-500/20 text-base font-bold active:scale-95 transition-transform" 
                size="lg" 
                disabled={!selectedMood}
                onClick={handleLogEntry}
              >
                Save Reflection
              </Button>
            </CardContent>
          </Card>

          {showSentiment && (
            <Card className="p-5 bg-gradient-to-br from-primary-600 to-teal-500 text-white border-none shadow-xl animate-in zoom-in slide-in-from-top-4 duration-500 group relative">
              <button 
                onClick={() => setShowSentiment(false)} 
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <BrainCircuit className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold flex items-center text-primary-50 text-base">AI Reflection</h4>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-white/90">"{sentimentMessage}"</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card className="border-slate-100 hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 gap-4">
              <div>
                <CardTitle className="text-xl">Emotional Baseline</CardTitle>
                <p className="text-sm text-slate-500 mt-1">Your mood is becoming more stable this week.</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl self-end sm:self-auto shadow-inner">
                <button 
                  onClick={() => setViewMode('week')}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    viewMode === 'week' ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  Week
                </button>
                <button 
                  onClick={() => setViewMode('month')}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    viewMode === 'month' ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  Month
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <FlowAreaChart data={viewMode === 'week' ? moodHistoryData : moodMonthData} height={250} />
            </CardContent>
          </Card>

          <div className="flex items-center justify-between mt-12 mb-6 px-1">
            <h3 className="font-bold text-xl text-slate-800 flex items-center">
              <CalendarIcon className="h-6 w-6 mr-3 text-primary-500" />
              Recent Musings
            </h3>
            <button 
                onClick={() => setFilterMood(filterMood ? null : 1)}
                className={cn(
                  "p-2 rounded-lg border transition-all active:scale-95",
                  filterMood ? "bg-primary-500 text-white border-primary-500" : "bg-white border-slate-100 hover:border-slate-200 shadow-sm"
                )}
                title={filterMood ? "Clear Filter" : "Filter by Stress"}
            >
              <Filter className={cn("h-4 w-4", filterMood ? "text-white" : "text-slate-500")} />
            </button>
          </div>

          <div className="space-y-4">
            {entries
              .filter(e => !filterMood || e.mood === filterMood)
              .map((entry, i) => (
              <div 
                key={entry.id} 
                className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col sm:flex-row items-start sm:space-x-5 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer group animate-in fade-in slide-in-from-right-4"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={cn(
                  "p-4 rounded-2xl shrink-0 mb-3 sm:mb-0 shadow-sm transition-transform group-hover:scale-110",
                  entry.mood === 5 ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : entry.mood === 3 ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-rose-50 text-rose-600 border border-rose-100"
                )}>
                  {entry.mood === 5 ? <Smile className="h-7 w-7" /> : entry.mood === 3 ? <Meh className="h-7 w-7" /> : <Frown className="h-7 w-7" />}
                </div>
                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-800 text-lg">Feeling {entry.label}</h4>
                    <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">{entry.timestamp}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{entry.note}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map(tag => (
                      <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-slate-50 text-slate-400 border border-slate-100 uppercase tracking-tight">
                        #{tag.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
