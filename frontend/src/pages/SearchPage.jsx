import React, { useState, useCallback } from 'react';
import { searchAPI } from '../services/api';
import { PageHeader, PlatformBadge } from '../components/ui';
import { Search, Code2, BookOpen, Target, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const doSearch = useCallback(async (q) => {
    if (q.trim().length < 2) { setResults(null); return; }
    setLoading(true); setError('');
    try {
      const res = await searchAPI.search(q);
      setResults(res.data.data.results);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed.');
      setResults(null);
    } finally { setLoading(false); }
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    const timer = setTimeout(() => doSearch(val), 400);
    return () => clearTimeout(timer);
  };

  const handleSubmit = (e) => { e.preventDefault(); doSearch(query); };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <PageHeader title="Search" description="Find profiles, notes, and goals" />

      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={query} onChange={handleChange}
            className="input pl-11 py-3 text-base"
            placeholder="Search anything..."
            autoFocus
          />
          {loading && <Loader2 size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-400 animate-spin" />}
        </div>
      </form>

      {error && <div className="text-red-400 text-sm">{error}</div>}

      {results && (
        <div className="space-y-5">
          <p className="text-sm text-gray-500 font-mono">{results.total} result{results.total !== 1 ? 's' : ''} for "{query}"</p>

          {results.profiles.length > 0 && (
            <section>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Code2 size={12} /> Platforms
              </h3>
              <div className="space-y-2">
                {results.profiles.map(p => (
                  <button key={p.id} onClick={() => navigate('/coding-profiles')}
                    className="w-full flex items-center gap-3 p-3 bg-dark-800 hover:bg-dark-700 border border-dark-600 rounded-lg transition-colors text-left">
                    <PlatformBadge platform={p.platform} />
                    <span className="text-white font-mono font-medium">{p.username}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.notes.length > 0 && (
            <section>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <BookOpen size={12} /> Notes
              </h3>
              <div className="space-y-2">
                {results.notes.map(n => (
                  <button key={n.id} onClick={() => navigate('/notes')}
                    className="w-full flex items-center justify-between p-3 bg-dark-800 hover:bg-dark-700 border border-dark-600 rounded-lg transition-colors text-left">
                    <span className="text-white font-medium">{n.title}</span>
                    <span className="badge bg-dark-600 text-gray-400 text-xs capitalize">{n.topic.replace(/-/g, ' ')}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.goals.length > 0 && (
            <section>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Target size={12} /> Goals
              </h3>
              <div className="space-y-2">
                {results.goals.map(g => (
                  <button key={g.id} onClick={() => navigate('/goals')}
                    className="w-full flex items-center justify-between p-3 bg-dark-800 hover:bg-dark-700 border border-dark-600 rounded-lg transition-colors text-left">
                    <span className="text-white font-medium">{g.title}</span>
                    <span className="text-sm text-gray-500 font-mono">{g.completed}/{g.target}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.total === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Search size={32} className="mx-auto mb-3 opacity-30" />
              <p>No results found for "{query}"</p>
            </div>
          )}
        </div>
      )}

      {!results && !loading && query.length === 0 && (
        <div className="text-center py-12 text-gray-600">
          <Search size={40} className="mx-auto mb-3 opacity-20" />
          <p className="text-sm">Type at least 2 characters to search</p>
        </div>
      )}
    </div>
  );
}
