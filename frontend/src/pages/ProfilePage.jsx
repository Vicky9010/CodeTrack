import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import { PageHeader, ErrorMsg, SuccessMsg } from '../components/ui';
import { User, Save } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    experience_level: user?.experience_level || 'beginner',
    profile_image: user?.profile_image || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Name is required.');
    setSaving(true); setError(''); setSuccess('');
    try {
      const res = await userAPI.updateProfile(form);
      updateUser(res.data.data.user);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally { setSaving(false); }
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  const levelBadges = {
    beginner: 'bg-green-600/10 text-green-400 border-green-600/20',
    intermediate: 'bg-blue-600/10 text-blue-400 border-blue-600/20',
    advanced: 'bg-purple-600/10 text-purple-400 border-purple-600/20',
    expert: 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20',
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <PageHeader title="Your Profile" description="Manage your account information" />

      {/* Avatar card */}
      <div className="card flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-600/40 flex items-center justify-center text-brand-300 font-bold font-mono text-xl flex-shrink-0">
          {form.profile_image ? (
            <img src={form.profile_image} alt="avatar" className="w-full h-full rounded-2xl object-cover" onError={e => { e.target.style.display = 'none'; }} />
          ) : initials}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">{user?.name}</h2>
          <p className="text-gray-400 text-sm">{user?.email}</p>
          <span className={`badge border text-xs mt-1 ${levelBadges[user?.experience_level]}`}>
            {user?.experience_level}
          </span>
        </div>
      </div>

      {/* Edit form */}
      <div className="card">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <User size={16} className="text-brand-400" /> Edit Information
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMsg message={error} />}
          {success && <SuccessMsg message={success} />}

          <div>
            <label className="label">Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} className="input" placeholder="Your name" />
          </div>

          <div>
            <label className="label">Email</label>
            <input value={user?.email} disabled className="input opacity-50 cursor-not-allowed" />
            <p className="text-xs text-gray-600 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="label">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} className="input resize-none h-24" placeholder="Tell something about yourself..." />
          </div>

          <div>
            <label className="label">Profile Image URL (optional)</label>
            <input name="profile_image" value={form.profile_image} onChange={handleChange} className="input" placeholder="https://..." />
          </div>

          <div>
            <label className="label">Experience Level</label>
            <select name="experience_level" value={form.experience_level} onChange={handleChange} className="input">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Account info */}
      <div className="card">
        <h3 className="font-semibold text-white mb-3">Account Info</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-dark-700">
            <span className="text-gray-500">Member since</span>
            <span className="text-gray-300">{new Date(user?.created_at).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500">User ID</span>
            <span className="text-gray-500 font-mono">#{user?.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
