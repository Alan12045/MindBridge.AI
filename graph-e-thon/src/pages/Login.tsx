import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, BookOpen, HeartPulse, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent, role: 'student' | 'teacher') => {
    e.preventDefault();
    if (role === 'student') {
      navigate('/dashboard');
    } else {
      navigate('/teacher/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      {/* Left side: Branding / Illustration */}
      <div className="hidden md:flex flex-col flex-1 bg-gradient-to-br from-primary-600 to-teal-800 p-12 text-white justify-between relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />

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
            Navigate academic stress, track emotional well-being, and optimize your study habits with personalized AI assistance.
          </p>
        </div>

        {/* Feature Cards Showcase */}
        <div className="relative z-10 space-y-4 animate-fade-in delay-200 max-w-md">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center space-x-4">
            <HeartPulse className="h-6 w-6 text-pink-300" />
            <div>
              <p className="font-medium">Early Stress Detection</p>
              <p className="border-t border-transparent text-sm text-primary-100">Proactively manage burnout risks.</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center space-x-4">
            <BookOpen className="h-6 w-6 text-blue-300" />
            <div>
              <p className="font-medium">Smart Study Planning</p>
              <p className="text-sm text-primary-100">AI-optimized schedules & focus blocks.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md animate-fade-in">
          
          <div className="md:hidden flex items-center justify-center space-x-3 mb-10">
            <div className="bg-primary-100 p-2 rounded-xl">
              <BrainCircuit className="h-8 w-8 text-primary-600" />
            </div>
            <span className="text-2xl font-bold text-slate-800">MindBridge AI</span>
          </div>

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

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 text-sm text-slate-600">
                <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                Forgot password?
              </a>
            </div>

            <div className="space-y-3">
              <Button type="submit" className="w-full" size="lg">
                Sign in as Student
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                className="w-full relative" 
                size="lg"
                onClick={(e) => handleLogin(e, 'teacher')}
              >
                Sign in as Analytics Dashboard (Counselor)
                <ArrowRight className="h-4 w-4 ml-2 absolute right-4" />
              </Button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
              Create an account
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}
