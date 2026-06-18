import React, { useEffect, useState } from 'react';
import { goalAPI } from '../services/api';
import { PageLoader, EmptyState, Modal, ProgressBar, PageHeader, ErrorMsg } from '../components/ui';
import { Target, Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';

const emptyForm = { title: '', description: '', target: 100, completed: 0, category: 'problems', deadline: '' };

const categoryColors = {
  problems: 'bg-brand-600/10 text-brand-400 border-brand-600/20',
  rating: 'bg-green-600/10 text-green-400 border-green-600/20',
  contests: 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20',
  streak: 'bg-orange-600/10 text-orange-400 border-orange-600/20',
  other: 'bg-gray-600/10 text-gray-400 border-gray-600/20',
};

export default function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchGoals = async () => {
    try {
      const res = await goalAPI.getAll();
      setGoals(res.data.data.goals);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchGoals(); }, []);

  const openAdd = () => { setEditGoal(null); setForm(emptyForm); setError(''); setModal(true); };
  const openEdit = (g) => {
    setEditGoal(g);
    setForm({ title: g.title, description: g.description || '', target: g.target, completed: g.completed, category: g.category, deadline: g.deadline ? g.deadline.split('T')[0] : '' });
    setError(''); setModal(true);
  };

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.target || form.target < 1) return setError('Target must be at least 1.');
    setSaving(true); setError('');
    try {
      if (editGoal) await goalAPI.update(editGoal.id, form);
      else await goalAPI.add(form);
      await fetchGoals();
      setModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save goal.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this goal?')) return;
    try { await goalAPI.delete(id); setGoals(prev => prev.filter(g => g.id !== id)); }
    catch (e) { console.error(e); }
  };

  if (loading) return <PageLoader />;

  const active = goals.filter(g => !g.is_achieved);
  const achieved = goals.filter(g => g.is_achieved);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Goals"
        description="Set and track your coding goals"
        action={<button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> New Goal</button>}
      />

      {goals.length === 0 ? (
        <div className="card">
          <EmptyState icon={Target} title="No goals set" description="Set your first coding goal to stay motivated." action={<button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> New Goal</button>} />
        </div>
      ) : (
        <>
          {active.length > 0 && (
            <div>
              <h2 className="text-sm font-medium text-gray-400 mb-3">Active Goals ({active.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {active.map(g => (
                  <GoalCard key={g.id} goal={g} onEdit={openEdit} onDelete={handleDelete} />
                ))}
              </div>
            </div>
          )}
          {achieved.length > 0 && (
            <div>
              <h2 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-green-400" /> Achieved ({achieved.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achieved.map(g => (
                  <GoalCard key={g.id} goal={g} onEdit={openEdit} onDelete={handleDelete} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title={editGoal ? 'Edit Goal' : 'New Goal'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMsg message={error} />}
          <div>
            <label className="label">Title</label>
            <input name="title" value={form.title} onChange={handleChange} className="input" placeholder="e.g. Solve 500 LeetCode problems" />
          </div>
          <div>
            <label className="label">Description (optional)</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="input resize-none h-20" placeholder="Why is this goal important?" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Target</label>
              <input name="target" type="number" min="1" value={form.target} onChange={handleChange} className="input" />
            </div>
            <div>
              <label className="label">Completed</label>
              <input name="completed" type="number" min="0" value={form.completed} onChange={handleChange} className="input" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input">
                {['problems', 'rating', 'contests', 'streak', 'other'].map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Deadline (optional)</label>
              <input name="deadline" type="date" value={form.deadline} onChange={handleChange} className="input" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Saving...' : editGoal ? 'Update' : 'Create Goal'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function GoalCard({ goal, onEdit, onDelete }) {
  const pct = goal.target > 0 ? Math.min((goal.completed / goal.target) * 100, 100) : 0;
  const categoryColors = {
    problems: 'bg-brand-600/10 text-brand-400 border-brand-600/20',
    rating: 'bg-green-600/10 text-green-400 border-green-600/20',
    contests: 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20',
    streak: 'bg-orange-600/10 text-orange-400 border-orange-600/20',
    other: 'bg-gray-600/10 text-gray-400 border-gray-600/20',
  };

  return (
    <div className={`card group ${goal.is_achieved ? 'border-green-600/30 bg-green-900/5' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`badge border text-xs ${categoryColors[goal.category]}`}>{goal.category}</span>
            {goal.is_achieved && <CheckCircle2 size={14} className="text-green-400" />}
          </div>
          <h3 className="text-white font-medium truncate">{goal.title}</h3>
          {goal.description && <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">{goal.description}</p>}
        </div>
        <div className="flex items-center gap-1 ml-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button onClick={() => onEdit(goal)} className="p-1.5 text-gray-500 hover:text-brand-400 transition-colors"><Edit2 size={13} /></button>
          <button onClick={() => onDelete(goal.id)} className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
        </div>
      </div>

      <div className="space-y-2">
        <ProgressBar value={goal.completed} max={goal.target} color={goal.is_achieved ? '#10b981' : '#6366f1'} />
        <div className="flex justify-between text-xs text-gray-500">
          <span className="font-mono">{goal.completed} / {goal.target}</span>
          <span className="font-mono font-bold" style={{ color: goal.is_achieved ? '#10b981' : '#818cf8' }}>{Math.round(pct)}%</span>
        </div>
        {goal.deadline && (
          <p className="text-xs text-gray-500">Due: {new Date(goal.deadline).toLocaleDateString()}</p>
        )}
      </div>
    </div>
  );
}
