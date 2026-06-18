import React, { useEffect, useState } from 'react';
import { progressAPI } from '../services/api';
import { PageLoader, EmptyState, Modal, PageHeader, ErrorMsg } from '../components/ui';
import { TrendingUp, Plus, Trash2 } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const emptyForm = { platform: 'general', problems_solved: 0, rating: 0, date: new Date().toISOString().split('T')[0], notes: '' };

export default function ProgressPage() {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('weekly');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchProgress = async () => {
    setLoading(true);
    try {
      const res = await progressAPI.getAll(period);
      setProgress(res.data.data.progress);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProgress(); }, [period]);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      await progressAPI.add(form);
      await fetchProgress();
      setModal(false);
      setForm(emptyForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to log progress.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await progressAPI.delete(id);
      setProgress(prev => prev.filter(p => p.id !== id));
    } catch (e) { console.error(e); }
  };

  const chartData = progress.map(p => ({
    date: new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    problems: p.problems_solved,
    rating: p.rating,
    platform: p.platform,
  }));

  const tooltipStyle = { backgroundColor: '#0f1629', border: '1px solid #1c2a4a', borderRadius: 8 };

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Progress Tracker"
        description="Log and visualize your coding progress"
        action={
          <div className="flex items-center gap-3">
            <div className="flex bg-dark-800 border border-dark-600 rounded-lg p-1">
              {['weekly', 'monthly'].map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors capitalize ${period === p ? 'bg-brand-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button onClick={() => { setForm(emptyForm); setError(''); setModal(true); }} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Log Progress
            </button>
          </div>
        }
      />

      {progress.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-medium text-gray-300 mb-4 text-sm">Problems Solved</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c2a4a" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="problems" stroke="#6366f1" fill="url(#pg)" strokeWidth={2} name="Problems" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 className="font-medium text-gray-300 mb-4 text-sm">Rating Changes</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c2a4a" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="rating" fill="#10b981" radius={[3, 3, 0, 0]} name="Rating" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {progress.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={TrendingUp}
            title="No progress logged"
            description="Start tracking your daily coding progress."
            action={<button onClick={() => setModal(true)} className="btn-primary flex items-center gap-2"><Plus size={16} /> Log Progress</button>}
          />
        </div>
      ) : (
        <div className="card">
          <h3 className="font-semibold text-white mb-4">Progress History</h3>
          <div className="space-y-2">
            {[...progress].reverse().map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg group">
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 font-mono w-20">{new Date(p.date).toLocaleDateString()}</span>
                  <span className="badge bg-brand-600/10 text-brand-400 border border-brand-600/20 capitalize">{p.platform}</span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-300"><span className="text-brand-400 font-mono font-bold">{p.problems_solved}</span> solved</span>
                    {p.rating > 0 && <span className="text-gray-300"><span className="text-green-400 font-mono font-bold">{p.rating}</span> rating</span>}
                  </div>
                  {p.notes && <span className="text-xs text-gray-500 truncate max-w-xs hidden md:block">{p.notes}</span>}
                </div>
                <button onClick={() => handleDelete(p.id)} className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-500 hover:text-red-400 transition-all">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Log Progress">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMsg message={error} />}
          <div>
            <label className="label">Platform</label>
            <select name="platform" value={form.platform} onChange={handleChange} className="input">
              {['general', 'leetcode', 'codechef', 'codeforces'].map(p => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Problems Solved</label>
              <input name="problems_solved" type="number" min="0" value={form.problems_solved} onChange={handleChange} className="input" />
            </div>
            <div>
              <label className="label">Rating</label>
              <input name="rating" type="number" min="0" value={form.rating} onChange={handleChange} className="input" />
            </div>
          </div>
          <div>
            <label className="label">Date</label>
            <input name="date" type="date" value={form.date} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">Notes (optional)</label>
            <input name="notes" value={form.notes} onChange={handleChange} className="input" placeholder="What did you learn today?" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Saving...' : 'Log Progress'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
