import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BookHeart, 
  Calendar, 
  Activity,
  Users,
  LogOut,
  BrainCircuit
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
  onClose?: () => void;
  className?: string;
}

export function Sidebar({ onClose, className }: SidebarProps) {
  const location = useLocation();
  const isTeacher = location.pathname.includes('/teacher');

  const studentLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Companion', href: '/chat', icon: MessageSquare },
    { name: 'Mood Journal', href: '/journal', icon: BookHeart },
    { name: 'Study Planner', href: '/planner', icon: Calendar },
    { name: 'Wellness Analytics', href: '/analytics', icon: Activity },
  ];

  const teacherLinks = [
    { name: 'Class Overview', href: '/teacher/dashboard', icon: LayoutDashboard },
    { name: 'Student Insights', href: '/teacher/insights', icon: Users },
  ];

  const links = isTeacher ? teacherLinks : studentLinks;

  return (
    <div className={cn("flex h-full w-64 flex-col border-r bg-white/50 backdrop-blur-xl", className)}>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-100">
        <BrainCircuit className="h-6 w-6 text-primary-600 mr-2" />
        <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent">
          MindBridge AI
        </span>
      </div>
      
      <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
        <nav className="space-y-1">
          {links.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-primary-50 text-primary-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 shrink-0 transition-colors",
                    isActive ? "text-primary-600" : "text-slate-400 group-hover:text-slate-600"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-8">
          <div className="rounded-xl bg-slate-50 p-4 mb-4">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                S
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-slate-700">Alex Student</p>
                <p className="text-xs text-slate-500">Computer Science</p>
              </div>
            </div>
          </div>
          <NavLink
            to="/"
            className="group flex w-full items-center rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5 shrink-0 text-red-400 group-hover:text-red-600" />
            Log out
          </NavLink>
        </div>
      </div>
    </div>
  );
}
