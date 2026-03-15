import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Calendar, Clock, Sparkles, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface Task {
  id: string;
  title: string;
  subject: string;
  duration: string;
  type: 'focused' | 'break' | 'review';
  status: 'todo' | 'in-progress' | 'done';
  aiSuggested?: true;
}

const todaysPlan: Task[] = [
  { id: '1', title: 'Data Structures: Trees', subject: 'CS 101', duration: '45m', type: 'focused', status: 'done' },
  { id: '2', title: 'Mandatory Break', subject: 'Wellness', duration: '15m', type: 'break', status: 'done', aiSuggested: true },
  { id: '3', title: 'Data Structures: Graphs', subject: 'CS 101', duration: '45m', type: 'focused', status: 'in-progress', aiSuggested: true },
  { id: '4', title: 'Physics Lab Report Prep', subject: 'PHYS 201', duration: '60m', type: 'focused', status: 'todo' },
  { id: '5', title: 'Review Literature Notes', subject: 'ENG 105', duration: '30m', type: 'review', status: 'todo', aiSuggested: true },
];

export function StudyPlanner() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto block max-w-7xl">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center">
            AI Study Planner
            <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Optimized for you
            </span>
          </h1>
          <p className="text-slate-500 mt-1">Schedules automatically adjust based on your stress patterns and focus levels.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="bg-white">
            <Calendar className="h-4 w-4 mr-2 text-slate-500" />
            Full Calendar
          </Button>
          <Button>Create Manual Task</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Today's Plan */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-primary-100 shadow-md">
            <CardHeader className="bg-slate-50 border-b border-primary-50 rounded-t-2xl flex flex-row items-center justify-between pb-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary-600" />
                <CardTitle className="text-lg">Today's Focus Block</CardTitle>
              </div>
              <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
                2h 30m remaining
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {todaysPlan.map((task, idx) => (
                  <div 
                    key={task.id} 
                    className={cn(
                      "p-4 flex items-center justify-between transition-colors hover:bg-slate-50 group",
                      task.status === 'in-progress' && "bg-primary-50/30",
                      task.status === 'done' && "opacity-60"
                    )}
                  >
                    <div className="flex items-center space-x-4">
                      <button className="text-slate-400 group-hover:text-primary-500 transition-colors">
                        {task.status === 'done' ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                        ) : task.status === 'in-progress' ? (
                          <div className="h-6 w-6 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
                        ) : (
                          <Circle className="h-6 w-6" />
                        )}
                      </button>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className={cn(
                            "font-semibold text-slate-800",
                            task.status === 'done' && "line-through"
                          )}>{task.title}</h4>
                          {task.aiSuggested && (
                            <span className="inline-flex items-center bg-teal-50 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                              <Sparkles className="h-3 w-3 mr-0.5" /> AI
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-xs text-slate-500 mt-1 space-x-3">
                          <span className="font-medium bg-slate-100 px-2 py-0.5 rounded text-slate-600">{task.subject}</span>
                          <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {task.duration}</span>
                          <span className="capitalize text-slate-400 font-medium">• {task.type}</span>
                        </div>
                      </div>
                    </div>
                    {task.status === 'in-progress' && (
                      <Button size="sm" className="hidden group-hover:block transition-all animate-fade-in shadow-md">Complete</Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: AI Insights & Adjustments */}
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-primary-600 to-teal-800 text-white border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-white/90">
                <Sparkles className="h-5 w-5 mr-2 text-teal-200" />
                AI Schedule Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-primary-100 text-sm leading-relaxed mb-6">
                Based on your recent stress logs, I notice productivity drops sharply after 90 minutes of focused work. I've automatically inserted a 15-minute break in today's block.
              </p>
              <div className="bg-black/20 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Schedule Optimization</span>
                  <span className="text-teal-300 font-bold text-sm">92%</span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-1.5">
                  <div className="bg-teal-400 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3 text-sm font-bold text-slate-800 uppercase tracking-wider flex flex-row items-center">
              <AlertCircle className="h-4 w-4 mr-2 outline-slate-400" /> Priorities
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start justify-between border-l-2 border-red-500 pl-3">
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Submit Physics Lab</h4>
                  <p className="text-xs text-slate-500">Due Today, 5:00 PM</p>
                </div>
                <span className="bg-red-50 text-red-700 text-xs font-bold px-2 py-0.5 rounded">High</span>
              </div>
              <div className="flex items-start justify-between border-l-2 border-amber-500 pl-3">
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Read Ch. 4 Lit</h4>
                  <p className="text-xs text-slate-500">Due Tomorrow, 9:00 AM</p>
                </div>
                <span className="bg-amber-50 text-amber-700 text-xs font-bold px-2 py-0.5 rounded">Med</span>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
