import React from 'react';
import { Search, Plus, Moon, Sun, Download, Zap, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header({
  searchQuery,
  setSearchQuery,
  onAddJob,
  onExport,
  toggleTheme,
  isDark
}) {
  const { currentUser, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30">
      {/* Gradient bar on top */}
      <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />

      <div
        style={{
          background: isDark
            ? 'rgba(10,10,26,0.75)'
            : 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(24px) saturate(200%)',
          WebkitBackdropFilter: 'blur(24px) saturate(200%)',
          borderBottom: isDark
            ? '1px solid rgba(255,255,255,0.06)'
            : '1px solid rgba(0,0,0,0.07)',
        }}
        className="px-6 py-3"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0 group">
            <div
              className="relative p-2 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                boxShadow: '0 0 20px rgba(99,102,241,0.4)',
              }}
            >
              <LayoutDashboard size={20} className="text-white" />
              <Zap
                size={8}
                className="absolute -top-1 -right-1 text-yellow-300 fill-yellow-300"
              />
            </div>
            <div>
              <h1
                className="text-lg font-black tracking-tight leading-none"
                style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
              >
                Jobz<span
                  style={{
                    background: 'linear-gradient(135deg, #818cf8, #c084fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >Hunt</span>
              </h1>
              <p className="text-[10px] font-medium" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                Job Application Tracker
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md w-full relative group">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200"
              style={{ color: isDark ? '#64748b' : '#94a3b8' }}
            />
            <input
              type="text"
              placeholder="Search company, role, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              style={{
                background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                color: isDark ? '#e2e8f0' : '#1e293b',
              }}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
                color: isDark ? '#94a3b8' : '#64748b',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
              }}
              title="Toggle theme"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              onClick={onExport}
              className="p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
                color: isDark ? '#94a3b8' : '#64748b',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
              }}
              title="Export CSV"
            >
              <Download size={17} />
            </button>

            <button
              onClick={onAddJob}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
              }}
            >
              <Plus size={17} />
              <span className="hidden sm:inline">Add Job</span>
            </button>

            {/* User Profile & Logout */}
            <div className="flex items-center gap-2 ml-2 pl-4 border-l border-slate-200 dark:border-slate-700/50">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-md cursor-default"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
                title={currentUser?.name}
              >
                {currentUser?.name?.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                className="p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 text-red-500 hover:bg-red-500/10"
                title="Logout"
              >
                <LogOut size={17} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
