import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Login } from './pages/Login';
import { StudentDashboard } from './pages/StudentDashboard';
import { AIChat } from './pages/AIChat';
import { MoodJournal } from './pages/MoodJournal';
import { StudyPlanner } from './pages/StudyPlanner';
import { WellnessAnalytics } from './pages/WellnessAnalytics';
import { TeacherDashboard } from './pages/TeacherDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Student Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/chat" element={<AIChat />} />
          <Route path="/journal" element={<MoodJournal />} />
          <Route path="/planner" element={<StudyPlanner />} />
          <Route path="/analytics" element={<WellnessAnalytics />} />


          {/* Protected Teacher Routes */}
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/insights" element={
            <div className="flex items-center justify-center p-12 text-center h-full">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Student Insights</h2>
                <p className="text-slate-500">Individual student drill-down coming in Phase 2.</p>
              </div>
            </div>
          } />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
