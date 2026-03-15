import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Clock, Sparkles, CheckCircle2, Circle, AlertCircle, BrainCircuit, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface Task {
  id: string;
  title: string;
  subject: string;
  duration: string;
  type: 'focused' | 'break' | 'review';
  status: 'todo' | 'in-progress' | 'done';
  aiSuggested?: boolean;
}

interface CriticalItem {
  id: string;
  title: string;
  deadline: string;
  urgency: 'immediate' | 'warning';
}

export function StudyPlanner() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Data Structures: Trees', subject: 'CS 101', duration: '45m', type: 'focused', status: 'done' },
    { id: '2', title: 'Mandatory Break', subject: 'Wellness', duration: '15m', type: 'break', status: 'done', aiSuggested: true },
    { id: '3', title: 'Data Structures: Graphs', subject: 'CS 101', duration: '45m', type: 'focused', status: 'in-progress', aiSuggested: true },
    { id: '4', title: 'Physics Lab Report Prep', subject: 'PHYS 201', duration: '60m', type: 'focused', status: 'todo' },
    { id: '5', title: 'Review Literature Notes', subject: 'ENG 105', duration: '30m', type: 'review', status: 'todo', aiSuggested: true },
  ]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    subject: '',
    duration: '30m',
    type: 'focused' as Task['type']
  });

  const [criticalItems, setCriticalItems] = useState<CriticalItem[]>([
    { id: '1', title: 'Submit Physics Lab', deadline: 'Today, 5:00 PM', urgency: 'immediate' },
    { id: '2', title: 'Read Ch. 4 Lit', deadline: 'Tomorrow, 9:00 AM', urgency: 'warning' },
  ]);
  const [showCriticalForm, setShowCriticalForm] = useState(false);
  const [newCritical, setNewCritical] = useState({ title: '', deadline: '' });
  const [editingCriticalId, setEditingCriticalId] = useState<string | null>(null);

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      const optimized = [...tasks].sort((a, b) => {
        if (a.status === 'todo' && b.status !== 'todo') return -1;
        if (a.status !== 'todo' && b.status === 'todo') return 1;
        return 0;
      });
      setTasks(optimized);
      setIsOptimizing(false);
    }, 1200);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t
    ));
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      subject: newTask.subject || 'General',
      duration: newTask.duration,
      type: newTask.type,
      status: 'todo',
      aiSuggested: false
    };
    setTasks([task, ...tasks]);
    setNewTask({ title: '', subject: '', duration: '30m', type: 'focused' });
    setShowForm(false);
  };

  const addCriticalItem = () => {
    if (!newCritical.title.trim()) return;
    const item: CriticalItem = {
      id: Date.now().toString(),
      title: newCritical.title,
      deadline: newCritical.deadline || 'Upcoming',
      urgency: newCritical.deadline.toLowerCase().includes('today') ? 'immediate' : 'warning'
    };
    setCriticalItems([item, ...criticalItems]);
    setNewCritical({ title: '', deadline: '' });
    setShowCriticalForm(false);
  };

  const removeCriticalItem = (id: string) => {
    setCriticalItems(criticalItems.filter(item => item.id !== id));
  };

  const startEditingCritical = (item: CriticalItem) => {
    setEditingCriticalId(item.id);
    setNewCritical({ title: item.title, deadline: item.deadline });
    setShowCriticalForm(true);
  };

  const saveEditedCritical = () => {
    setCriticalItems(criticalItems.map(item => 
      item.id === editingCriticalId 
        ? { ...item, title: newCritical.title, deadline: newCritical.deadline } 
        : item
    ));
    setEditingCriticalId(null);
    setNewCritical({ title: '', deadline: '' });
    setShowCriticalForm(false);
  };

  const deleteTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto block animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent flex items-center">
            AI Study Planner
            <span className="ml-3 inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary-100 text-primary-700 shadow-sm border border-primary-200">
              <Sparkles className="h-3 w-3 mr-1" />
              Live Optimization
            </span>
          </h1>
          <p className="text-slate-500 mt-1">Schedules automatically adjust based on your stress patterns and focus levels.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            className="bg-white border-slate-200 shadow-sm hover:border-primary-300 transition-all font-bold"
            onClick={handleOptimize}
            disabled={isOptimizing}
          >
            <Sparkles className={cn("h-4 w-4 mr-2 text-primary-500", isOptimizing && "animate-spin")} />
            {isOptimizing ? 'Optimizing...' : 'AI Re-order'}
          </Button>
          <Button 
            className="shadow-lg shadow-primary-500/20 font-bold active:scale-95 transition-transform"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'Create Task'}
          </Button>
        </div>
      </div>

      {showForm && (
        <Card className="p-6 border-primary-200 bg-primary-50/30 animate-in slide-in-from-top-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Task Title</label>
              <input 
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                placeholder="e.g. Algorithm Review"
                value={newTask.title}
                onChange={e => setNewTask({...newTask, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Subject</label>
              <input 
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                placeholder="e.g. CS 101"
                value={newTask.subject}
                onChange={e => setNewTask({...newTask, subject: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</label>
              <select 
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                value={newTask.duration}
                onChange={e => setNewTask({...newTask, duration: e.target.value})}
              >
                <option value="15m">15m</option>
                <option value="30m">30m</option>
                <option value="45m">45m</option>
                <option value="60m">1h</option>
                <option value="90m">1.5h</option>
              </select>
            </div>
            <Button 
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold"
              onClick={addTask}
              disabled={!newTask.title.trim()}
            >
              Add Task
            </Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-primary-100 shadow-2xl shadow-primary-500/5 rounded-2xl overflow-hidden group">
            <CardHeader className="bg-slate-50/50 border-b border-primary-50 flex flex-row items-center justify-between py-5">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Clock className="h-5 w-5 text-primary-600" />
                </div>
                <CardTitle className="text-lg font-bold">Today's Focus Block</CardTitle>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full border border-primary-100 shadow-sm">
                2h 30m remaining
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className={cn("divide-y divide-slate-50 transition-all duration-500", isOptimizing && "opacity-50 blur-sm scale-[0.99]")}>
                {tasks.map((task) => (
                  <div 
                    key={task.id} 
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "p-5 flex items-center justify-between transition-all hover:bg-slate-50/80 group cursor-pointer active:scale-[0.99]",
                      task.status === 'in-progress' && "bg-primary-50/50",
                      task.status === 'done' && "bg-slate-50/30"
                    )}
                  >
                    <div className="flex items-center space-x-5">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTask(task.id);
                        }}
                        className="transition-transform active:scale-90"
                      >
                        {task.status === 'done' ? (
                          <CheckCircle2 className="h-7 w-7 text-emerald-500" />
                        ) : task.status === 'in-progress' ? (
                          <div className="h-7 w-7 rounded-full border-3 border-primary-500 border-t-transparent animate-spin" />
                        ) : (
                          <Circle className="h-7 w-7 text-slate-300 group-hover:text-primary-400 transition-colors" />
                        )}
                      </button>
                      <div className="transition-all transform">
                        <div className="flex items-center space-x-2">
                          <h4 className={cn(
                            "font-bold text-slate-800 text-base transition-all",
                            task.status === 'done' && "line-through text-slate-400"
                          )}>{task.title}</h4>
                          {task.aiSuggested && (
                            <span className="inline-flex items-center bg-teal-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm uppercase tracking-tighter">
                              AI Suggested
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-[11px] text-slate-400 mt-1.5 space-x-4 font-bold uppercase tracking-wider">
                          <span className="bg-slate-100 px-2.5 py-1 rounded text-slate-500 border border-slate-200">{task.subject}</span>
                          <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1.5" /> {task.duration}</span>
                          <span className="text-primary-500/70">• {task.type}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => deleteTask(task.id, e)}
                      className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all active:scale-90"
                      title="Remove Task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              {tasks.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-slate-400 italic">No tasks remaining for today. Nice work!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-primary-600 via-primary-700 to-teal-800 text-white border-none shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700" />
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center text-white text-lg font-bold">
                <BrainCircuit className="h-5 w-5 mr-2 text-teal-300" />
                AI Schedule Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <p className="text-primary-50 text-sm leading-relaxed mb-8 font-medium">
                "Alex, based on your recent stress logs, I notice productivity drops sharply after 90 minutes. I've automatically inserted energy recovery blocks to prevent burnout."
              </p>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-inner">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-200">Efficiency Forecast</span>
                  <span className="text-white font-black text-sm">92%</span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-2">
                  <div className="bg-gradient-to-r from-teal-400 to-emerald-400 h-2 rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]" style={{ width: '92%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-100 hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3 text-[10px] font-black text-slate-400 uppercase tracking-widest flex flex-row items-center justify-between border-b border-slate-50">
              <div className="flex items-center">
                <AlertCircle className="h-4 w-4 mr-2" /> Critical Path
              </div>
              <button 
                onClick={() => setShowCriticalForm(!showCriticalForm)}
                className="text-primary-600 hover:text-primary-700 font-bold"
              >
                {showCriticalForm ? 'Cancel' : '+ Add'}
              </button>
            </CardHeader>
            <CardContent className="pt-5 space-y-5">
              {showCriticalForm && (
                <div className="space-y-3 pb-4 border-b border-slate-50 animate-in fade-in duration-300">
                  <input 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-primary-500/20 outline-none"
                    placeholder="Task title..."
                    value={newCritical.title}
                    onChange={e => setNewCritical({...newCritical, title: e.target.value})}
                  />
                  <input 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-primary-500/20 outline-none"
                    placeholder="Deadline (e.g. Today, 5pm)"
                    value={newCritical.deadline}
                    onChange={e => setNewCritical({...newCritical, deadline: e.target.value})}
                  />
                  <div className="flex space-x-2">
                    <Button className="flex-1 h-8 text-[10px] font-black" onClick={editingCriticalId ? saveEditedCritical : addCriticalItem}>
                      {editingCriticalId ? 'Save Changes' : 'Add to Path'}
                    </Button>
                    <Button variant="outline" className="h-8 text-[10px] font-black" onClick={() => {
                      setShowCriticalForm(false);
                      setEditingCriticalId(null);
                      setNewCritical({ title: '', deadline: '' });
                    }}>Cancel</Button>
                  </div>
                </div>
              )}
              {criticalItems.map((item) => (
                <div key={item.id} 
                  className={cn(
                    "flex items-center justify-between border-l-4 pl-4 py-1 group relative",
                    item.urgency === 'immediate' ? "border-rose-500 shadow-sm shadow-rose-100" : "border-amber-500"
                  )}
                >
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{item.deadline}</p>
                  </div>
                  <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => startEditingCritical(item)}
                      className="p-1 text-slate-400 hover:text-primary-600 transition-colors"
                      title="Edit"
                    >
                      <Sparkles className="h-3 w-3" />
                    </button>
                    <button 
                      onClick={() => removeCriticalItem(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                      title="Remove"
                    >
                      <Circle className="h-3 w-3 fill-rose-50" />
                    </button>
                  </div>
                  <span className={cn(
                    "text-[9px] font-black px-3 py-1 rounded-full border uppercase",
                    item.urgency === 'immediate' ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-amber-50 text-amber-600 border-amber-100"
                  )}>
                    {item.urgency}
                  </span>
                </div>
              ))}
              {criticalItems.length === 0 && !showCriticalForm && (
                <p className="text-center text-xs text-slate-400 py-4 italic">No critical items tracked.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
