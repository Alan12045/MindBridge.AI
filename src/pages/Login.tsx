import { useNavigate } from 'react-router-dom';
import { type FormEvent } from 'react';
import { BrainCircuit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent, role: 'student' | 'teacher') => {
    e.preventDefault();
    if (role === 'student') {
      navigate('/dashboard');
    } else {
      navigate('/teacher/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      <div className="hidden md:flex flex-col flex-1 bg-gradient-to-br from-primary-600 to-teal-800 p-12 text-white justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-12">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <BrainCircuit className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">MindBridge AI</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 animate-fade-in">
            Your Mental Health <br />
            <span className="text-teal-200">& Learning Companion</span>
          </h1>
          <p className="text-primary-100 text-lg max-w-md animate-fade-in delay-100">
            Navigate academic stress, track emotional well-being, and optimize your study habits.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md animate-fade-in">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back</h2>
            <p className="text-slate-500">Log in to continue your wellness journey.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => handleLogin(e, 'student')}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <Input type="email" placeholder="student@university.edu" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <Input type="password" placeholder="••••••••" required />
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <Button type="submit" className="w-full" size="lg">
                Sign in as Student
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                className="w-full" 
                size="lg"
                onClick={(e) => handleLogin(e, 'teacher')}
              >
                Sign in as Counselor
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
