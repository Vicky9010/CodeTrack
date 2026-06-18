import React, { useEffect, useState } from 'react';
import { profileAPI } from '../services/api';
import { PageLoader, EmptyState, Modal, PlatformBadge, PageHeader, ErrorMsg } from '../components/ui';
import { Code2, Plus, Trash2, Edit2, ExternalLink } from 'lucide-react';

const PLATFORMS = ['leetcode', 'codechef', 'codeforces'];

const emptyForm = { platform: 'leetcode', username: '', profile_url: '', problems_solved: 0, rating: 0, contests_participated: 0 };

export default function CodingProfilesPage() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editProfile, setEditProfile] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchProfiles = async () => {
    try {
      const res = await profileAPI.getAll();
      setProfiles(res.data.data.profiles);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProfiles(); }, []);

  const openAdd = () => { setEditProfile(null); setForm(emptyForm); setError(''); setModal(true); };
  const openEdit = (p) => { setEditProfile(p); setForm({ ...p }); setError(''); setModal(true); };
  const closeModal = () => { setModal(false); setError(''); };

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim()) return setError('Username is required.');
    setSaving(true); setError('');
    try {
      if (editProfile) {
        await profileAPI.update(editProfile.id, form);
      } else {
        await profileAPI.add(form);
      }
      await fetchProfiles();
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this profile?')) return;
    try {
      await profileAPI.delete(id);
      setProfiles(prev => prev.filter(p => p.id !== id));
    } catch (e) { console.error(e); }
  };

  const platformColors = { leetcode: '#eab308', codechef: '#f97316', codeforces: '#3b82f6' };

  if (loading) return <PageLoader text="Loading profiles..." />;

  return (
    <div>
      <PageHeader
        title="Coding Platforms"
        description="Manage your competitive programming profiles"
        action={
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Add Platform
          </button>
        }
      />

      {profiles.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Code2}
            title="No platforms linked"
            description="Add your LeetCode, CodeChef, or Codeforces profile to start tracking."
            action={<button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> Add Platform</button>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map(p => (
            <div key={p.id} className="card hover:border-dark-500 transition-colors group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${platformColors[p.platform]}20`, border: `1px solid ${platformColors[p.platform]}40` }}>
                    <Code2 size={18} style={{ color: platformColors[p.platform] }} />
                  </div>
                  <div>
                    <PlatformBadge platform={p.platform} />
                    <p className="text-white font-mono font-medium mt-0.5">{p.username}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(p)} className="p-1.5 text-gray-500 hover:text-brand-400 transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="p-1.5 text-gray-500 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Solved', val: p.problems_solved },
                  { label: 'Rating', val: p.rating },
                  { label: 'Contests', val: p.contests_participated },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-dark-700 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className="text-white font-mono font-bold text-sm">{val}</p>
                  </div>
                ))}
              </div>

              {p.profile_url && (
                <a href={p.profile_url} target="_blank" rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-400 transition-colors">
                  <ExternalLink size={12} /> View Profile
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={modal} onClose={closeModal} title={editProfile ? 'Update Profile' : 'Add Platform'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMsg message={error} />}
          <div>
            <label className="label">Platform</label>
            <select name="platform" value={form.platform} onChange={handleChange} className="input" disabled={!!editProfile}>
              {PLATFORMS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Username</label>
            <input name="username" value={form.username} onChange={handleChange} className="input" placeholder="your_username" />
          </div>
          <div>
            <label className="label">Profile URL (optional)</label>
            <input name="profile_url" value={form.profile_url} onChange={handleChange} className="input" placeholder="https://..." />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label">Solved</label>
              <input name="problems_solved" type="number" min="0" value={form.problems_solved} onChange={handleChange} className="input" />
            </div>
            <div>
              <label className="label">Rating</label>
              <input name="rating" type="number" min="0" value={form.rating} onChange={handleChange} className="input" />
            </div>
            <div>
              <label className="label">Contests</label>
              <input name="contests_participated" type="number" min="0" value={form.contests_participated} onChange={handleChange} className="input" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeModal} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving...' : editProfile ? 'Update' : 'Add Profile'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
