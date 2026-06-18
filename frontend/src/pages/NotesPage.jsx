import React, { useEffect, useState, useCallback } from 'react';
import { noteAPI } from '../services/api';
import { PageLoader, EmptyState, Modal, PageHeader, ErrorMsg } from '../components/ui';
import { BookOpen, Plus, Trash2, Edit2, Search } from 'lucide-react';

const TOPICS = ['arrays', 'strings', 'linked-list', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'math', 'other'];

const topicColors = {
  arrays: 'bg-blue-600/10 text-blue-400 border-blue-600/20',
  strings: 'bg-green-600/10 text-green-400 border-green-600/20',
  'linked-list': 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20',
  trees: 'bg-orange-600/10 text-orange-400 border-orange-600/20',
  graphs: 'bg-red-600/10 text-red-400 border-red-600/20',
  'dynamic-programming': 'bg-purple-600/10 text-purple-400 border-purple-600/20',
  sorting: 'bg-pink-600/10 text-pink-400 border-pink-600/20',
  searching: 'bg-indigo-600/10 text-indigo-400 border-indigo-600/20',
  math: 'bg-teal-600/10 text-teal-400 border-teal-600/20',
  other: 'bg-gray-600/10 text-gray-400 border-gray-600/20',
};

const emptyForm = { title: '', description: '', topic: 'other' };

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterTopic, setFilterTopic] = useState('');
  const [modal, setModal] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);

  const fetchNotes = useCallback(async () => {
    try {
      const params = {};
      if (filterTopic) params.topic = filterTopic;
      if (search) params.search = search;
      const res = await noteAPI.getAll(params);
      setNotes(res.data.data.notes);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [filterTopic, search]);

  useEffect(() => {
    const timer = setTimeout(() => fetchNotes(), 300);
    return () => clearTimeout(timer);
  }, [fetchNotes]);

  const openAdd = () => { setEditNote(null); setForm(emptyForm); setError(''); setModal(true); };
  const openEdit = (n) => { setEditNote(n); setForm({ title: n.title, description: n.description, topic: n.topic }); setError(''); setModal(true); };

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return setError('Title and description are required.');
    setSaving(true); setError('');
    try {
      if (editNote) await noteAPI.update(editNote.id, form);
      else await noteAPI.add(form);
      await fetchNotes();
      setModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save note.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try { await noteAPI.delete(id); setNotes(prev => prev.filter(n => n.id !== id)); }
    catch (e) { console.error(e); }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Notes"
        description="Your coding revision material"
        action={<button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> New Note</button>}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-9" placeholder="Search notes..."
          />
        </div>
        <select value={filterTopic} onChange={e => setFilterTopic(e.target.value)} className="input sm:w-48">
          <option value="">All Topics</option>
          {TOPICS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, ' ')}</option>)}
        </select>
      </div>

      {notes.length === 0 ? (
        <div className="card">
          <EmptyState icon={BookOpen} title={search ? 'No notes found' : 'No notes yet'} description={search ? 'Try a different search term.' : 'Start saving your coding notes for later revision.'} action={!search && <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> New Note</button>} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {notes.map(n => (
            <div key={n.id} className="card group cursor-pointer hover:border-dark-500 transition-colors" onClick={() => setExpanded(expanded === n.id ? null : n.id)}>
              <div className="flex items-start justify-between mb-2">
                <span className={`badge border text-xs ${topicColors[n.topic]}`}>
                  {n.topic.replace(/-/g, ' ')}
                </span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                  <button onClick={() => openEdit(n)} className="p-1 text-gray-500 hover:text-brand-400"><Edit2 size={13} /></button>
                  <button onClick={() => handleDelete(n.id)} className="p-1 text-gray-500 hover:text-red-400"><Trash2 size={13} /></button>
                </div>
              </div>
              <h3 className="text-white font-medium mb-2">{n.title}</h3>
              <p className={`text-gray-400 text-sm leading-relaxed ${expanded === n.id ? '' : 'line-clamp-3'}`}>{n.description}</p>
              <p className="text-xs text-gray-600 mt-3">{new Date(n.updated_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title={editNote ? 'Edit Note' : 'New Note'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMsg message={error} />}
          <div>
            <label className="label">Title</label>
            <input name="title" value={form.title} onChange={handleChange} className="input" placeholder="Note title" />
          </div>
          <div>
            <label className="label">Topic</label>
            <select name="topic" value={form.topic} onChange={handleChange} className="input">
              {TOPICS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, ' ')}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Content</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="input resize-none h-36" placeholder="Write your note here..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Saving...' : editNote ? 'Update' : 'Save Note'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
