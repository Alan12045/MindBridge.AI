import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FlowAreaChart } from '../components/ui/Charts';
import { Smile, Meh, Frown, Mic, PenTool, Calendar as CalendarIcon, Filter } from 'lucide-react';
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

export function MoodJournal() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const moods = [
    { value: 1, icon: Frown, label: 'Stressed', color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' },
    { value: 3, icon: Meh, label: 'Okay', color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200' },
    { value: 5, icon: Smile, label: 'Great', color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto block max-w-7xl">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Mood & Reflection</h1>
        <p className="text-slate-500 mt-1">Track your emotional journey and discover patterns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Input Form */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-primary-100 shadow-md shadow-primary-500/5">
            <CardHeader className="bg-slate-50/50 border-b border-primary-50 pb-4">
              <CardTitle className="text-lg flex items-center">
                <PenTool className="h-5 w-5 mr-2 text-primary-600" />
                New Entry
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              
              {/* Mood Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">How are you feeling?</label>
                <div className="grid grid-cols-3 gap-3">
                  {moods.map((mood) => {
                    const isSelected = selectedMood === mood.value;
                    return (
                      <button
                        key={mood.value}
                        onClick={() => setSelectedMood(mood.value)}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200",
                          isSelected 
                            ? `${mood.bg} ${mood.border} ring-2 ring-primary-500/20` 
                            : "bg-white border-slate-200 hover:bg-slate-50"
                        )}
                      >
                        <mood.icon className={cn("h-8 w-8 mb-2", isSelected ? mood.color : "text-slate-400")} />
                        <span className={cn("text-xs font-medium", isSelected ? mood.color : "text-slate-500")}>
                          {mood.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Journal Text */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-slate-700 mb-2">
                  <span>Add a note (Optional)</span>
                  <button className="text-primary-600 hover:text-primary-700 flex items-center text-xs bg-primary-50 px-2 py-1 rounded-md">
                    <Mic className="h-3 w-3 mr-1" /> Voice Note
                  </button>
                </label>
                <textarea 
                  className="w-full h-32 rounded-xl border border-slate-200 bg-white p-3 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 placeholder:text-slate-400"
                  placeholder="What's making you feel this way?"
                />
              </div>

              <Button className="w-full" size="lg">Log Entry</Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: History & Charts */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Chart Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle>Mood Trends</CardTitle>
                <p className="text-sm text-slate-500 mt-1">Your emotional baseline is improving this week.</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button className="px-3 py-1 text-xs font-medium bg-white text-slate-800 rounded-md shadow-sm">Week</button>
                <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-700">Month</button>
              </div>
            </CardHeader>
            <CardContent>
              <FlowAreaChart data={moodHistoryData} height={250} />
            </CardContent>
          </Card>

          {/* History List Header */}
          <div className="flex items-center justify-between mt-8 mb-4 px-1">
            <h3 className="font-bold text-lg text-slate-800 flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2 text-slate-400" />
              Past Entries
            </h3>
            <button className="text-sm text-slate-500 hover:text-slate-800 flex items-center">
              <Filter className="h-4 w-4 mr-1" /> Filter
            </button>
          </div>

          {/* History Items */}
          <div className="space-y-3">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 flex items-start space-x-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="bg-emerald-100 text-emerald-600 p-3 rounded-full shrink-0">
                  <Smile className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-slate-800">Felt Great!</h4>
                    <span className="text-xs text-slate-400 font-medium">Yesterday, 8:00 PM</span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    Finally finished that massive React project. The routing was tricky but it all clicked eventually. Feeling completely relieved.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                      Productive
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                      Relieved
                    </span>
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
