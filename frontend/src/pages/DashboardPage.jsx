import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, profileAPI, goalAPI, progressAPI } from '../services/api';
import { StatCard, PageLoader, ProgressBar } from '../components/ui';
import { Code2, Trophy, Target, BookOpen, TrendingUp, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [goals, setGoals] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, profilesRes, goalsRes, progressRes] = await Promise.all([
          userAPI.getStats(),
          profileAPI.getAll(),
          goalAPI.getAll(),
          progressAPI.getAll('weekly'),
        ]);
        setStats(statsRes.data.data);
        setProfiles(profilesRes.data.data.profiles);
        setGoals(goalsRes.data.data.goals.slice(0, 3));
        setProgress(progressRes.data.data.progress);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <PageLoader text="Loading dashboard..." />;

  const platformColors = { leetcode: '#eab308', codechef: '#f97316', codeforces: '#3b82f6' };
  const chartColor = '#6366f1';

  const chartData = progress.map(p => ({
    date: new Date(p.date).toLocaleDateString('en', { weekday: 'short' }),
    problems: p.problems_solved,
    rating: p.rating,
  }));

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card bg-gradient-to-r from-brand-600/20 to-dark-800 border-brand-600/30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-600/30 border border-brand-600/40 flex items-center justify-center text-brand-300 font-bold font-mono text-lg flex-shrink-0">
            {user?.profile_image ? (
              <img src={user.profile_image} alt="avatar" className="w-full h-full rounded-xl object-cover" />
            ) : initials}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Welcome back, {user?.name?.split(' ')[0]}! 👋</h2>
            <p className="text-gray-400 text-sm flex items-center gap-1.5">
              <Zap size={12} className="text-brand-400" />
              <span className="capitalize">{user?.experience_level} developer</span>
            </p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Problems Solved" value={stats?.total_problems || 0} icon={Code2} color="brand" />
        <StatCard label="Total Contests" value={stats?.total_contests || 0} icon={Trophy} color="yellow" />
        <StatCard label="Active Goals" value={stats?.total_goals || 0} icon={Target} color="green" />
        <StatCard label="Notes Saved" value={stats?.total_notes || 0} icon={BookOpen} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress chart */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <TrendingUp size={16} className="text-brand-400" /> Weekly Progress
            </h3>
            <span className="text-xs text-gray-500 font-mono">Last 7 days</span>
          </div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorProblems" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c2a4a" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f1629', border: '1px solid #1c2a4a', borderRadius: 8 }}
                  labelStyle={{ color: '#9ca3af' }}
                  itemStyle={{ color: '#a5b4fc' }}
                />
                <Area type="monotone" dataKey="problems" stroke={chartColor} fill="url(#colorProblems)" strokeWidth={2} name="Problems" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-500 text-sm">
              No progress data yet. Start logging your progress!
            </div>
          )}
        </div>

        {/* Platform profiles */}
        <div className="card">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Code2 size={16} className="text-brand-400" /> Platforms
          </h3>
          {profiles.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">No platforms linked yet.</p>
          ) : (
            <div className="space-y-3">
              {profiles.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-3 bg-dark-700 rounded-lg">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: platformColors[p.platform] || '#6366f1' }} />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-300 capitalize">{p.platform}</p>
                    <p className="text-white font-mono text-sm font-medium truncate">{p.username}</p>
                  </div>
                  <div className="ml-auto text-right flex-shrink-0">
                    <p className="text-xs text-gray-500">solved</p>
                    <p className="text-brand-400 font-mono text-sm font-bold">{p.problems_solved}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Goals preview */}
      {goals.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Target size={16} className="text-brand-400" /> Recent Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {goals.map(g => (
              <div key={g.id} className="bg-dark-700 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium text-gray-200 truncate">{g.title}</p>
                <ProgressBar value={g.completed} max={g.target} />
                {g.is_achieved && (
                  <span className="badge bg-green-500/10 text-green-400 border border-green-500/20">✓ Achieved</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
