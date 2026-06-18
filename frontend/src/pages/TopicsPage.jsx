import React, { useEffect, useState } from 'react';
import { topicAPI } from '../services/api';
import { PageLoader, ProgressBar, PageHeader } from '../components/ui';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const TOPICS = ['arrays', 'strings', 'linked-list', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'math', 'other'];

const topicColors = {
  arrays: '#3b82f6', strings: '#10b981', 'linked-list': '#f59e0b',
  trees: '#f97316', graphs: '#ef4444', 'dynamic-programming': '#a855f7',
  sorting: '#ec4899', searching: '#6366f1', math: '#14b8a6', other: '#6b7280',
};

export default function TopicsPage() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ problems_solved: 0, total_problems: 0 });

  const fetchTopics = async () => {
    try {
      const res = await topicAPI.getAll();
      setTopics(res.data.data.topics);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTopics(); }, []);

  const startEdit = (topic) => {
    setEditing(topic.topic);
    setEditForm({ problems_solved: topic.problems_solved, total_problems: topic.total_problems });
  };

  const saveEdit = async (topicName) => {
    try {
      await topicAPI.update(topicName, editForm);
      await fetchTopics();
      setEditing(null);
    } catch (e) { console.error(e); }
  };

  if (loading) return <PageLoader />;

  const radarData = topics.map(t => ({
    topic: t.topic.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).replace('Dynamic Programming', 'DP'),
    score: t.total_problems > 0 ? Math.round((t.problems_solved / t.total_problems) * 100) : 0,
  }));

  const sorted = [...topics].filter(t => t.total_problems > 0).sort((a, b) => {
    const pctA = a.total_problems > 0 ? a.problems_solved / a.total_problems : 0;
    const pctB = b.total_problems > 0 ? b.problems_solved / b.total_problems : 0;
    return pctB - pctA;
  });
  const strong = sorted.slice(0, 3);
  const weak = [...sorted].reverse().slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader title="Topic Analysis" description="Track your strength across different DSA topics" />

      {sorted.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
              <TrendingUp size={14} className="text-green-400" /> Strong Topics
            </h3>
            <div className="space-y-3">
              {strong.map(t => (
                <div key={t.topic} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: topicColors[t.topic] }} />
                  <span className="text-sm text-gray-300 w-32 capitalize flex-shrink-0">{t.topic.replace(/-/g, ' ')}</span>
                  <div className="flex-1"><ProgressBar value={t.problems_solved} max={t.total_problems} color={topicColors[t.topic]} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
              <TrendingDown size={14} className="text-red-400" /> Needs Practice
            </h3>
            <div className="space-y-3">
              {weak.map(t => (
                <div key={t.topic} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: topicColors[t.topic] }} />
                  <span className="text-sm text-gray-300 w-32 capitalize flex-shrink-0">{t.topic.replace(/-/g, ' ')}</span>
                  <div className="flex-1"><ProgressBar value={t.problems_solved} max={t.total_problems} color="#ef4444" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {sorted.length >= 3 && (
        <div className="card">
          <h3 className="font-medium text-gray-300 mb-4 text-sm">Skill Radar</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1c2a4a" />
              <PolarAngleAxis dataKey="topic" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
              <Tooltip contentStyle={{ backgroundColor: '#0f1629', border: '1px solid #1c2a4a', borderRadius: 8 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Topic grid */}
      <div className="card">
        <h3 className="font-semibold text-white mb-4">All Topics — click to update</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topics.map(t => (
            <div key={t.topic} className="bg-dark-700 rounded-lg p-3">
              {editing === t.topic ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-white capitalize">{t.topic.replace(/-/g, ' ')}</p>
                  <div className="flex gap-2">
                    <input type="number" min="0" value={editForm.problems_solved} onChange={e => setEditForm(f => ({ ...f, problems_solved: +e.target.value }))}
                      className="input text-sm py-1.5" placeholder="Solved" />
                    <input type="number" min="0" value={editForm.total_problems} onChange={e => setEditForm(f => ({ ...f, total_problems: +e.target.value }))}
                      className="input text-sm py-1.5" placeholder="Total" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(null)} className="btn-secondary text-xs py-1.5 flex-1">Cancel</button>
                    <button onClick={() => saveEdit(t.topic)} className="btn-primary text-xs py-1.5 flex-1">Save</button>
                  </div>
                </div>
              ) : (
                <button className="w-full text-left" onClick={() => startEdit(t)}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: topicColors[t.topic] }} />
                      <span className="text-sm text-gray-300 capitalize">{t.topic.replace(/-/g, ' ')}</span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">{t.problems_solved}/{t.total_problems}</span>
                  </div>
                  <ProgressBar value={t.problems_solved} max={t.total_problems || 1} color={topicColors[t.topic]} showLabel={false} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
