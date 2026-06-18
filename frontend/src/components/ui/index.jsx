import React from 'react';
import { Loader2 } from 'lucide-react';

// Loading spinner
export const Spinner = ({ size = 'md', text = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center gap-3">
      <Loader2 className={`${sizes[size]} text-brand-500 animate-spin`} />
      {text && <p className="text-gray-400 text-sm">{text}</p>}
    </div>
  );
};

// Page loader
export const PageLoader = ({ text = 'Loading...' }) => (
  <div className="flex-1 flex items-center justify-center min-h-64">
    <Spinner size="lg" text={text} />
  </div>
);

// Error message
export const ErrorMsg = ({ message }) => (
  <div className="bg-red-900/20 border border-red-700/40 text-red-400 rounded-lg p-3 text-sm">
    {message}
  </div>
);

// Success message
export const SuccessMsg = ({ message }) => (
  <div className="bg-green-900/20 border border-green-700/40 text-green-400 rounded-lg p-3 text-sm">
    {message}
  </div>
);

// Empty state
export const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    {Icon && (
      <div className="w-14 h-14 bg-dark-700 rounded-full flex items-center justify-center mb-4">
        <Icon size={24} className="text-gray-500" />
      </div>
    )}
    <h3 className="text-white font-medium mb-1">{title}</h3>
    {description && <p className="text-gray-500 text-sm mb-4 max-w-xs">{description}</p>}
    {action}
  </div>
);

// Stat card
export const StatCard = ({ label, value, icon: Icon, color = 'brand', suffix = '' }) => {
  const colors = {
    brand: 'bg-brand-600/10 text-brand-400 border-brand-600/20',
    green: 'bg-green-600/10 text-green-400 border-green-600/20',
    yellow: 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20',
    red: 'bg-red-600/10 text-red-400 border-red-600/20',
    blue: 'bg-blue-600/10 text-blue-400 border-blue-600/20',
  };
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">{label}</p>
        {Icon && (
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${colors[color]}`}>
            <Icon size={15} />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-white font-mono">
        {value ?? '-'}<span className="text-base font-normal text-gray-500 ml-1">{suffix}</span>
      </p>
    </div>
  );
};

// Progress bar
export const ProgressBar = ({ value, max, color = '#6366f1', showLabel = true }) => {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div>
      {showLabel && (
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{value} / {max}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="w-full bg-dark-700 rounded-full h-2">
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

// Modal
export const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-dark-800 border border-dark-600 rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-dark-600">
          <h2 className="font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-300 transition-colors">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

// Badge for platforms
export const PlatformBadge = ({ platform }) => {
  const map = {
    leetcode: { label: 'LeetCode', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    codechef: { label: 'CodeChef', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
    codeforces: { label: 'Codeforces', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  };
  const p = map[platform] || { label: platform, color: 'bg-gray-500/10 text-gray-400 border-gray-500/20' };
  return (
    <span className={`badge border ${p.color}`}>{p.label}</span>
  );
};

// Page header
export const PageHeader = ({ title, description, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
    <div>
      <h1 className="text-xl font-bold text-white">{title}</h1>
      {description && <p className="text-sm text-gray-400 mt-0.5">{description}</p>}
    </div>
    {action}
  </div>
);
