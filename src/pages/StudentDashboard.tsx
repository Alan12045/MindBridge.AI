import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DetailedLineChart, SimpleBarChart } from '../components/ui/Charts';
import { Brain, Sparkles, Target, ArrowUpRight, ArrowDownRight, Coffee, Loader2, X } from 'lucide-react';
import { cn } from '../lib/utils';

const stressData = [
  { name: 'Mon', value: 45, average: 50 },
  { name: 'Tue', value: 52, average: 50 },
  { name: 'Wed', value: 68, average: 50 },
  { name: 'Thu', value: 74, average: 50 },
  { name: 'Fri', value: 41, average: 50 },
  { name: 'Sat', value: 30, average: 50 },
  { name: 'Sun', value: 25, average: 50 },
];

const productivityData = [
  { name: 'Mon', value: 70 },
  { name: 'Tue', value: 85 },
  { name: 'Wed', value: 60 },
  { name: 'Thu', value: 45 },
  { name: 'Fri', value: 90 },
];

export function StudentDashboard() {
  const [stressLevel, setStressLevel] = useState(42);
  const [focusScore, setFocusScore] = useState(85);
  const [completedBoosts, setCompletedBoosts] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showScoreInfo, setShowScoreInfo] = useState(false);
  const [goals, setGoals] = useState([
    { id: 1, title: 'Data Structures Exam', deadline: 'Tomorrow, 10:00 AM', priority: 'high' },
    { id: 2, title: 'Lit Essay Draft', deadline: 'Friday, 11:59 PM', priority: 'medium' },
  ]);
  const [newGoal, setNewGoal] = useState({ title: '', deadline: '' });
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const navigate = useNavigate();

  const addGoal = () => {
    if (!newGoal.title.trim()) return;
    setGoals([...goals, { id: Date.now(), ...newGoal, priority: 'medium' }]);
    setNewGoal({ title: '', deadline: '' });
    setIsAddingGoal(false);
  };

  const removeGoal = (id: number) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const handleGeneratePlan = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      navigate('/planner');
    }, 1500);
  };

  // Simulate live data fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setStressLevel(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.max(30, Math.min(60, prev + change));
      });
      setFocusScore(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.max(70, Math.min(95, prev + change));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const insights = [
    "You have a CS exam in 3 days. Your stress peaks on Thursdays. Try a 20-min focused session today.",
    "Your focus score is 8% higher than last week during morning hours. Good time for complex topics!",
    "I noticed you haven't logged a break in 4 hours. A 5-min walk could improve your retention by 15%."
  ];


  const toggleBoost = (id: number) => {
    setCompletedBoosts(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Good morning, Alex.
          </h1>
          <p className="text-slate-500 mt-1">Here is your daily wellness and academic overview.</p>
        </div>
        <div className="flex space-x-3">
          <Link to="/journal">
            <Button variant="outline" className="bg-white/50 backdrop-blur-sm border-slate-200 hover:border-primary-300 transition-all font-semibold">Log Mood</Button>
          </Link>
          <Link to="/chat">
            <Button className="shadow-lg shadow-primary-500/20 active:scale-95 transition-transform font-semibold">
              <Sparkles className="h-4 w-4 mr-2" />
              Chat with AI
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-white to-orange-50/50 border-orange-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Current Stress Level</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-slate-900 tabular-nums transition-all duration-1000">
                    {stressLevel}%
                  </span>
                  <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                    12%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-orange-100/50 text-orange-600 rounded-2xl group-hover:rotate-12 transition-transform animate-pulse-subtle">
                <Brain className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
              Optimal zone for focus
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-white to-blue-50/50 border-blue-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Focus Score</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-slate-900 tabular-nums transition-all duration-1000">
                    {focusScore}
                  </span>
                  <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    5pts
                  </span>
                </div>
              </div>
              <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-slate-600">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
              High productivity detected
            </div>
          </CardContent>
        </Card>

        <Card className="glass overflow-hidden relative border-primary-100 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-primary-700 flex items-center">
                <Sparkles className="h-4 w-4 mr-1.5" />
                AI Insight
              </p>
              <button 
                onClick={() => setShowScoreInfo(true)}
                className="text-xs text-primary-500 hover:text-primary-700 font-bold underline underline-offset-4 decoration-primary-200"
              >
                How it works?
              </button>
            </div>
            <p className="font-medium text-slate-800 leading-snug min-h-[3rem] transition-all duration-300">
              {insights[0]}
            </p>
            <Button 
                variant="secondary" 
                size="sm" 
                className="mt-4 w-full bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-100 font-bold active:scale-95 transition-all"
                onClick={handleGeneratePlan}
                disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                  Analyzing stress levels...
                </>
              ) : 'Generate Study Plan'}
            </Button>
          </CardContent>
        </Card>
      </div>

      {showScoreInfo && (
        <Card className="p-6 bg-slate-900 text-white border-none shadow-2xl animate-in fade-in zoom-in duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <button onClick={() => setShowScoreInfo(false)} className="text-white/40 hover:text-white">✕</button>
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Brain className="h-5 w-5 mr-2 text-orange-400" /> Stress Calculation
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                Our AI aggregates biometric data from your synced wearable (Avg Heart Rate / Max Heart Rate) and combines it with **Sentiment Analysis** from your recent logs. 
                <br/><br/>
                <span className="text-orange-300 font-bold">Formula:</span> (HR Variance * 0.6) + (Linguistic Tension * 0.4)
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Target className="h-5 w-5 mr-2 text-blue-400" /> Focus Calculation
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                Calculated by tracking active study sessions against "deep work" triggers. We analyze app-usage velocity and task completion rates from your Study Planner.
                <br/><br/>
                <span className="text-blue-300 font-bold">Formula:</span> (Productive App Ratio * Velocity) / Distraction Frequency
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Charts Column */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle>Stress & Burnout Risk</CardTitle>
                <p className="text-sm text-slate-500 mt-1">7-day emotional volatility analysis</p>
              </div>
              <div className="hidden sm:flex items-center space-x-2 text-sm">
                <span className="flex items-center text-slate-600"><span className="w-2 h-2 rounded-full bg-primary-500 mr-2"></span> You</span>
                <span className="flex items-center text-slate-600"><span className="w-2 h-2 rounded-full bg-slate-200 mr-2"></span> Class Avg</span>
              </div>
            </CardHeader>
            <CardContent>
              <DetailedLineChart data={stressData} height={250} />
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Weekly Productivity</CardTitle>
            </CardHeader>
            <CardContent>
              <SimpleBarChart data={productivityData} height={200} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <Card className="border-slate-100 overflow-hidden">
            <CardHeader className="pb-3 border-b border-slate-50 bg-slate-50/50">
              <CardTitle className="flex items-center text-lg">
                <Coffee className="h-5 w-5 mr-2 text-orange-500" />
                AI Daily Boost
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {[
                { id: 1, title: "5-min Breathing", desc: "Lower cortisol before class", icon: Brain, color: "text-blue-500" },
                { id: 2, title: "CS101 Focus Block", desc: "Optimal time based on focus", icon: Target, color: "text-primary-500" },
                { id: 3, title: "Reflection Time", desc: "You haven't logged mood today", icon: Sparkles, color: "text-amber-500" }
              ].map((action) => {
                const isDone = completedBoosts.includes(action.id);
                return (
                  <div 
                    key={action.id} 
                    onClick={() => toggleBoost(action.id)}
                    className={cn(
                      "p-3 rounded-xl border transition-all cursor-pointer group flex items-start space-x-3",
                      isDone 
                        ? "bg-emerald-50 border-emerald-100 opacity-60" 
                        : "bg-slate-50 border-slate-100 hover:border-primary-200 hover:bg-white active:scale-95"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg bg-white shadow-sm transition-colors",
                      isDone ? "text-emerald-500" : action.color
                    )}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className={cn(
                        "font-semibold text-sm transition-colors",
                        isDone ? "text-emerald-700 line-through" : "text-slate-800 group-hover:text-primary-600"
                      )}>
                        {action.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{isDone ? "Completed!" : action.desc}</p>
                    </div>
                    {isDone && (
                      <div className="text-emerald-500 animate-in zoom-in h-4 w-4 mt-1">
                        <Target className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-slate-100">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Upcoming Goals</CardTitle>
              <button 
                onClick={() => setIsAddingGoal(!isAddingGoal)}
                className="text-[10px] font-black uppercase tracking-widest text-primary-600 hover:text-primary-700"
              >
                {isAddingGoal ? 'Cancel' : '+ New Goal'}
              </button>
            </CardHeader>
            <CardContent>
              {isAddingGoal && (
                <div className="mb-6 space-y-3 bg-slate-50 p-4 rounded-xl animate-in slide-in-from-top-2">
                  <input 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-primary-500 outline-none"
                    placeholder="Goal Title"
                    value={newGoal.title}
                    onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                  />
                  <input 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-primary-500 outline-none"
                    placeholder="Deadline (e.g. Fri, 5PM)"
                    value={newGoal.deadline}
                    onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
                  />
                  <Button className="w-full h-8 text-xs font-bold" onClick={addGoal} disabled={!newGoal.title.trim()}>Add Goal</Button>
                </div>
              )}
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                {goals.map((goal) => (
                  <div key={goal.id} className="relative flex items-center group">
                    <div className={cn(
                      "flex items-center justify-center w-4 h-4 rounded-full border-2 bg-white shadow-sm shrink-0 z-10 transition-colors",
                      goal.priority === 'high' ? "border-rose-500" : "border-primary-500"
                    )} />
                    <div className="flex-1 ml-4 py-3 px-4 bg-white border border-slate-200 rounded-xl shadow-sm group-hover:border-primary-200 group-hover:shadow-md transition-all flex justify-between items-center">
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{goal.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{goal.deadline}</div>
                      </div>
                      <button 
                        onClick={() => removeGoal(goal.id)}
                        className="text-slate-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
