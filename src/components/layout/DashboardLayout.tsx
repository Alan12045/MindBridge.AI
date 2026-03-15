import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Menu, BrainCircuit } from 'lucide-react';
import { cn } from '../../lib/utils';

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans antialiased text-slate-900">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop (static) & Mobile (drawer) */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Mobile Header */}
        <header className="lg:hidden h-16 shrink-0 flex items-center justify-between px-4 bg-white border-b border-slate-100 z-30">
          <div className="flex items-center">
            <BrainCircuit className="h-6 w-6 text-primary-600 mr-2" />
            <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent">
              MindBridge AI
            </span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -mr-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8 relative">
          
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

