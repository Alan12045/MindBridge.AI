import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DetailedLineChart, SimpleBarChart } from '../components/ui/Charts';
import { Users, AlertTriangle, TrendingUp, TrendingDown, Eye, ShieldAlert } from 'lucide-react';

const classStressData = [
  { name: 'Week 1', value: 35, average: 40 },
  { name: 'Week 2', value: 42, average: 40 },
  { name: 'Week 3', value: 55, average: 40 },
  { name: 'Week 4', value: 68, average: 40 }, // Midterms
  { name: 'Week 5', value: 45, average: 40 },
];

const riskDistribution = [
  { name: 'Low Risk', value: 45, color: '#10b981' },
  { name: 'Moderate', value: 35, color: '#f59e0b' },
  { name: 'High Risk', value: 20, color: '#ef4444' },
];

export function TeacherDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto block max-w-7xl">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center">
            Counselor Dashboard
            <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              <ShieldAlert className="h-3 w-3 mr-1" />
              Anonymized Data
            </span>
          </h1>
          <p className="text-slate-500 mt-1">Class-wide mental health metrics and burnout risk indicators.</p>
        </div>
        <div className="flex space-x-3">
          <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block px-3 py-2 cursor-pointer outline-none w-48 shadow-sm">
            <option>CS 101 - Fall 2026</option>
            <option>PHYS 201 - Fall 2026</option>
            <option>ENG 105 - Fall 2026</option>
          </select>
          <Button variant="outline" className="bg-white shadow-sm">Export Report</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Enrolled Students</p>
                <h3 className="text-2xl font-bold text-slate-900">124</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-red-100 bg-red-50/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">High Risk Cohort</p>
                <div className="flex items-baseline space-x-2">
                  <h3 className="text-2xl font-bold text-slate-900">12%</h3>
                  <span className="flex text-xs text-red-600 font-bold items-center"><TrendingUp className="h-3 w-3 mr-0.5"/> +2%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Avg Stress Score</p>
                <h3 className="text-2xl font-bold text-slate-900">48/100</h3>
              </div>
              <div className="text-emerald-500 flex items-center bg-emerald-50 px-2 py-1 rounded-md text-xs font-bold">
                <TrendingDown className="h-4 w-4 mr-1" />
                Improving
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">AI Engagement</p>
                <h3 className="text-2xl font-bold text-slate-900">85%</h3>
              </div>
              <div className="text-emerald-500 flex items-center bg-emerald-50 px-2 py-1 rounded-md text-xs font-bold">
                <TrendingUp className="h-4 w-4 mr-1" />
                Active
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        {/* Class Stress Trend */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Cohort Stress Trend vs Historical Average</CardTitle>
            <p className="text-sm text-slate-500">Noticeable spike during Week 4 corresponds with Midterm examinations.</p>
          </CardHeader>
          <CardContent>
            <DetailedLineChart data={classStressData} height={300} />
          </CardContent>
        </Card>

        {/* Burnout Risk Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Burnout Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={riskDistribution} height={250} />
          </CardContent>
        </Card>

        {/* Actionable Alerts Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Suggested System Interventions</CardTitle>
            <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2 py-0.5 rounded-full">3 Active</span>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              
              <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-semibold text-slate-800 flex items-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 mr-2" />
                    Extend Assignment Deadline
                  </h4>
                  <p className="text-sm text-slate-500 w-3/4">45% of students logged severe stress regarding the upcoming "Graph Algorithms" project due Friday.</p>
                </div>
                <Button size="sm" variant="outline" className="shrink-0 bg-white">Review Data</Button>
              </div>

              <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-semibold text-slate-800 flex items-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 mr-2" />
                    Recommend Study Sessions
                  </h4>
                  <p className="text-sm text-slate-500 w-3/4">Focus scores dropping across 30% of cohort. Recommend sending an automated AI study group invitation.</p>
                </div>
                <Button size="sm" variant="outline" className="shrink-0 bg-white">Send Invites</Button>
              </div>

              <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-semibold text-slate-800 flex items-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
                    Share Wellness Resource
                  </h4>
                  <p className="text-sm text-slate-500 w-3/4">General fatigue detected. Trigger AI Companion to send the "5-minute campus walk" module.</p>
                </div>
                <Button size="sm" variant="outline" className="shrink-0 bg-white">Trigger AI</Button>
              </div>

            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  );
}
