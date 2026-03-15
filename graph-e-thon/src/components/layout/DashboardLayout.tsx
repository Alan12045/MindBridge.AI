import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex bg-slate-50 min-h-screen font-sans antialiased text-slate-900">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Optional Header can go here if needed, but currently keeping it clean */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          
          {/* Subtle background ambient glow */}
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary-50/50 to-transparent pointer-events-none -z-10" />
          
          <div className="max-w-7xl mx-auto animate-fade-in relative z-10">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
