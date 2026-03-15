import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DetailedLineChart, SimpleBarChart } from '../components/ui/Charts';
import { Brain, Sparkles, Target, ArrowUpRight, ArrowDownRight, Coffee } from 'lucide-react';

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
  return (
    <div className="space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Good morning, Alex.
          </h1>
          <p className="text-slate-500 mt-1">Here is your daily wellness and academic overview.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="bg-white/50 backdrop-blur-sm">Log Mood</Button>
          <Button className="shadow-lg shadow-primary-500/20">
            <Sparkles className="h-4 w-4 mr-2" />
            Chat with AI
          </Button>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-white to-orange-50/50 border-orange-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Current Stress Level</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-slate-900">42%</span>
                  <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                    12%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-orange-100/50 text-orange-600 rounded-2xl">
                <Brain className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
              Optimal zone for focus
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-white to-blue-50/50 border-blue-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Focus Score</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-slate-900">85</span>
                  <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    5pts
                  </span>
                </div>
              </div>
              <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                <Target className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-slate-600">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
              High productivity detected
            </div>
          </CardContent>
        </Card>

        <Card className="glass overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <CardContent className="p-6">
            <p className="text-sm font-medium text-primary-700 mb-2 flex items-center">
              <Sparkles className="h-4 w-4 mr-1.5" />
              AI Insight
            </p>
            <p className="font-medium text-slate-800 leading-snug">
              You have a CS exam in 3 days. Your stress peaks on Thursdays. 
            </p>
            <Button variant="secondary" size="sm" className="mt-4 w-full bg-primary-50 text-primary-700 hover:bg-primary-100">
              Generate Study Plan
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Charts Column */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle>Stress & Burnout Risk</CardTitle>
                <p className="text-sm text-slate-500 mt-1">7-day emotional volatility analysis</p>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span className="flex items-center text-slate-600"><span className="w-2 h-2 rounded-full bg-primary-500 mr-2"></span> You</span>
                <span className="flex items-center text-slate-600"><span className="w-2 h-2 rounded-full bg-slate-200 mr-2"></span> Class Avg</span>
              </div>
            </CardHeader>
            <CardContent>
              <DetailedLineChart data={stressData} height={250} />
            </CardContent>
          </Card>

          <Card>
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
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center">
                <Coffee className="h-5 w-5 mr-2 text-orange-500" />
                Recommended Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors cursor-pointer group">
                <p className="font-medium text-slate-800 group-hover:text-primary-600 transition-colors">5-min Breathing Exercise</p>
                <p className="text-sm text-slate-500 mt-0.5">Lower cortisol levels before your next class.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors cursor-pointer group">
                <p className="font-medium text-slate-800 group-hover:text-primary-600 transition-colors">Review CS101 Notes</p>
                <p className="text-sm text-slate-500 mt-0.5">Optimal time identified based on focus score.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors cursor-pointer group">
                <p className="font-medium text-slate-800 group-hover:text-primary-600 transition-colors">Log Journal Entry</p>
                <p className="text-sm text-slate-500 mt-0.5">You haven't reflected on your mood today.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-primary-500 bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2" />
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] pl-3 md:pl-0 md:group-odd:pr-3">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-sm">
                      <div className="font-bold text-slate-900">Data Structures Exam</div>
                      <div className="text-slate-500 mt-0.5">Tomorrow, 10:00 AM</div>
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-slate-300 bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2" />
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] pl-3 md:pl-0 md:group-odd:pr-3">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-sm opacity-75">
                      <div className="font-bold text-slate-900">Lit Essay Draft</div>
                      <div className="text-slate-500 mt-0.5">Friday, 11:59 PM</div>
                    </div>
                  </div>
                </div>

              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
