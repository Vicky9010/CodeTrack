import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, Code2, TrendingUp, Target, BookOpen, BarChart3,
  Search, Shield, ArrowRight, CheckCircle, ChevronDown,
  Star, Users, Trophy, Globe, Menu, X
} from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'Multi-Platform Tracking',
    description: 'Connect LeetCode, CodeChef, and Codeforces profiles in one place. See all your stats at a glance.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10 border-yellow-400/20',
  },
  {
    icon: TrendingUp,
    title: 'Progress Analytics',
    description: 'Log daily coding activity. Visualize your growth with beautiful charts — weekly and monthly views.',
    color: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/20',
  },
  {
    icon: Target,
    title: 'Goal Management',
    description: 'Set targets like "Solve 500 problems" or "Reach 1800 rating". Track completion with progress bars.',
    color: 'text-brand-400',
    bg: 'bg-brand-400/10 border-brand-400/20',
  },
  {
    icon: BarChart3,
    title: 'Topic Analysis',
    description: 'Know your strengths and weaknesses. Track Arrays, Trees, DP, Graphs and more with a skill radar.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10 border-purple-400/20',
  },
  {
    icon: BookOpen,
    title: 'Revision Notes',
    description: 'Save important algorithms and patterns. Filter by topic and search anytime before contests.',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10 border-orange-400/20',
  },
  {
    icon: Search,
    title: 'Smart Search',
    description: 'Find any profile, note, or goal instantly. Global search across all your data with live results.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
  },
];

const stats = [
  { icon: Users, label: 'Developers', value: '10,000+' },
  { icon: Trophy, label: 'Problems Tracked', value: '2M+' },
  { icon: Globe, label: 'Platforms', value: '3' },
  { icon: Star, label: 'Goals Achieved', value: '50K+' },
];

const platforms = [
  { name: 'LeetCode', color: '#eab308', users: '4000+', icon: '🟡' },
  { name: 'CodeChef', color: '#f97316', users: '3500+', icon: '🟠' },
  { name: 'Codeforces', color: '#3b82f6', users: '2500+', icon: '🔵' },
];

const steps = [
  { num: '01', title: 'Create your account', desc: 'Sign up in seconds with just your name and email. No credit card needed.' },
  { num: '02', title: 'Link your platforms', desc: 'Add your LeetCode, CodeChef and Codeforces usernames.' },
  { num: '03', title: 'Track your progress', desc: 'Log daily activity, set goals, take notes and watch your growth.' },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [count, setCount] = useState({ problems: 0, users: 0, goals: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animated counters
  useEffect(() => {
    const targets = { problems: 2000000, users: 10000, goals: 50000 };
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        problems: Math.floor(ease * targets.problems),
        users: Math.floor(ease * targets.users),
        goals: Math.floor(ease * targets.goals),
      });
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M+';
    if (n >= 1000) return (n / 1000).toFixed(0) + 'K+';
    return n.toString();
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 overflow-x-hidden">

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark-900/95 backdrop-blur-md border-b border-dark-600' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold font-mono text-white text-lg">CodeTrack</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#platforms" className="hover:text-white transition-colors">Platforms</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors px-3 py-2">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary text-sm px-4 py-2 flex items-center gap-1.5">
                Get Started <ArrowRight size={14} />
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(v => !v)} className="md:hidden text-gray-400 hover:text-white">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-dark-800 border-t border-dark-600 px-4 py-4 space-y-3">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white py-2">Features</a>
            <a href="#platforms" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white py-2">Platforms</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white py-2">How it works</a>
            <div className="pt-2 border-t border-dark-600 flex flex-col gap-2">
              <Link to="/login" className="btn-secondary text-center text-sm py-2.5">Sign In</Link>
              <Link to="/register" className="btn-primary text-center text-sm py-2.5">Get Started →</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)' }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-600/10 border border-brand-600/30 text-brand-400 text-sm px-4 py-1.5 rounded-full mb-8 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            Track your competitive programming journey
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Your Coding Analytics
            <br />
            <span className="text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #818cf8, #34d399)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              All in One Place
            </span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect LeetCode, CodeChef, and Codeforces. Track daily progress,
            set goals, analyze topics, and take notes — one clean dashboard.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/register"
              className="group w-full sm:w-auto bg-brand-600 hover:bg-brand-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-base">
              Start for Free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login"
              className="w-full sm:w-auto bg-dark-700 hover:bg-dark-600 text-gray-200 font-medium px-8 py-4 rounded-xl border border-dark-500 transition-all duration-200 text-base text-center">
              Sign In →
            </Link>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-500">
            {['Free to use', 'No credit card', 'JWT secured', 'Dark theme'].map(f => (
              <span key={f} className="flex items-center gap-1.5">
                <CheckCircle size={13} className="text-green-400" /> {f}
              </span>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600 animate-bounce">
            <span className="text-xs">Scroll</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-dark-600 bg-dark-800/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold font-mono text-white">{formatNum(count.problems)}</p>
              <p className="text-gray-500 text-sm mt-1">Problems Tracked</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-mono text-white">{formatNum(count.users)}</p>
              <p className="text-gray-500 text-sm mt-1">Developers</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-mono text-white">3</p>
              <p className="text-gray-500 text-sm mt-1">Platforms Supported</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-mono text-white">{formatNum(count.goals)}</p>
              <p className="text-gray-500 text-sm mt-1">Goals Achieved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-400 font-mono text-sm mb-2">Dashboard Preview</p>
            <h2 className="text-3xl font-bold text-white">Everything at a glance</h2>
          </div>

          {/* Mock Dashboard UI */}
          <div className="bg-dark-800 border border-dark-600 rounded-2xl overflow-hidden">
            {/* Titlebar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-dark-700 border-b border-dark-600">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="text-gray-500 text-xs ml-3 font-mono">codetrack.app/dashboard</span>
            </div>

            <div className="flex">
              {/* Sidebar mock */}
              <div className="hidden sm:flex w-48 bg-dark-800 border-r border-dark-600 flex-col p-3 gap-1">
                {['Dashboard', 'Platforms', 'Progress', 'Goals', 'Topics', 'Notes'].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${i === 0 ? 'bg-brand-600/20 text-brand-400' : 'text-gray-500'}`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Content mock */}
              <div className="flex-1 p-4 space-y-4">
                {/* Stat cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Problems', val: '847', color: 'text-brand-400' },
                    { label: 'Rating', val: '1824', color: 'text-green-400' },
                    { label: 'Contests', val: '42', color: 'text-yellow-400' },
                    { label: 'Goals', val: '6', color: 'text-blue-400' },
                  ].map(s => (
                    <div key={s.label} className="bg-dark-700 rounded-lg p-3 border border-dark-600">
                      <p className="text-gray-500 text-xs">{s.label}</p>
                      <p className={`text-xl font-bold font-mono mt-0.5 ${s.color}`}>{s.val}</p>
                    </div>
                  ))}
                </div>

                {/* Chart mock */}
                <div className="bg-dark-700 rounded-lg p-3 border border-dark-600">
                  <p className="text-gray-400 text-xs mb-2">Weekly Progress</p>
                  <div className="flex items-end gap-1 h-16">
                    {[30, 55, 40, 80, 65, 90, 75].map((h, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, backgroundColor: i === 5 ? '#6366f1' : '#1c2a4a' }} />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}
                  </div>
                </div>

                {/* Platform cards */}
                <div className="grid grid-cols-3 gap-2">
                  {platforms.map(p => (
                    <div key={p.name} className="bg-dark-700 rounded-lg p-2.5 border border-dark-600 text-center">
                      <p className="text-xs" style={{ color: p.color }}>{p.name}</p>
                      <p className="text-white font-mono text-sm font-bold mt-0.5">john_doe</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-400 font-mono text-sm mb-2">Features</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Built for competitive programmers</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Every feature is designed to help you improve faster and stay consistent.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(f => (
              <div key={f.title} className="card hover:border-dark-500 transition-all duration-200 group">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${f.bg}`}>
                  <f.icon size={18} className={f.color} />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section id="platforms" className="py-20 px-4 sm:px-6 bg-dark-800/40">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-400 font-mono text-sm mb-2">Integrations</p>
          <h2 className="text-3xl font-bold text-white mb-4">All major platforms, one dashboard</h2>
          <p className="text-gray-400 mb-12 max-w-lg mx-auto">Add your usernames and manually update stats. All data stays in your private account.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map(p => (
              <div key={p.name} className="card text-center hover:border-dark-500 transition-colors">
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                  {p.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-1">{p.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{p.users} users tracking</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Problems', 'Rating', 'Contests'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-md bg-dark-700 text-gray-400 border border-dark-500">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-400 font-mono text-sm mb-2">How it works</p>
            <h2 className="text-3xl font-bold text-white">Up and running in 3 steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.num} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-dark-600" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-400 font-bold font-mono text-lg">{s.num}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden bg-dark-800 border border-brand-600/30 rounded-2xl p-10 sm:p-14 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full opacity-30"
              style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.5) 0%, transparent 70%)', filter: 'blur(24px)' }} />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand-600/20 border border-brand-600/40 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Zap size={24} className="text-brand-400" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to level up?</h2>
              <p className="text-gray-400 mb-8 text-lg">Join thousands of developers tracking their competitive programming growth.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register"
                  className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                  Create Free Account <ArrowRight size={18} />
                </Link>
                <Link to="/login"
                  className="bg-dark-700 hover:bg-dark-600 text-gray-300 font-medium px-8 py-4 rounded-xl border border-dark-500 transition-colors text-center">
                  Already have an account?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-600 py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-600 rounded-md flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="font-mono font-bold text-gray-400">CodeTrack</span>
            <span>— Coding Platform Analysis Dashboard</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield size={13} className="text-green-400" /> Secure JWT Auth • MySQL Powered
          </div>
        </div>
      </footer>

    </div>
  );
}
