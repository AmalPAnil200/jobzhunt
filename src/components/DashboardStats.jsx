import React from 'react';
import {
  Briefcase, Send, Users, CheckCircle, XCircle, TrendingUp, Star
} from 'lucide-react';

const STAT_CONFIGS = [
  {
    key: 'total',
    label: 'Total Applications',
    icon: Briefcase,
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #818cf8 100%)',
    glowColor: 'rgba(99,102,241,0.35)',
    bgLight: 'rgba(99,102,241,0.08)',
    borderLight: 'rgba(99,102,241,0.2)',
    textColor: '#818cf8',
  },
  {
    key: 'wishlist',
    label: 'Wishlist',
    icon: Star,
    gradient: 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
    glowColor: 'rgba(100,116,139,0.3)',
    bgLight: 'rgba(100,116,139,0.08)',
    borderLight: 'rgba(100,116,139,0.2)',
    textColor: '#94a3b8',
  },
  {
    key: 'applied',
    label: 'Applied',
    icon: Send,
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)',
    glowColor: 'rgba(14,165,233,0.35)',
    bgLight: 'rgba(14,165,233,0.08)',
    borderLight: 'rgba(14,165,233,0.2)',
    textColor: '#38bdf8',
  },
  {
    key: 'interview',
    label: 'Interviews',
    icon: Users,
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #c084fc 100%)',
    glowColor: 'rgba(124,58,237,0.35)',
    bgLight: 'rgba(124,58,237,0.08)',
    borderLight: 'rgba(124,58,237,0.2)',
    textColor: '#c084fc',
  },
  {
    key: 'offer',
    label: 'Offers',
    icon: CheckCircle,
    gradient: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    glowColor: 'rgba(5,150,105,0.35)',
    bgLight: 'rgba(5,150,105,0.08)',
    borderLight: 'rgba(5,150,105,0.2)',
    textColor: '#34d399',
  },
  {
    key: 'rejected',
    label: 'Rejected',
    icon: XCircle,
    gradient: 'linear-gradient(135deg, #dc2626 0%, #fb7185 100%)',
    glowColor: 'rgba(220,38,38,0.3)',
    bgLight: 'rgba(220,38,38,0.08)',
    borderLight: 'rgba(220,38,38,0.2)',
    textColor: '#fb7185',
  },
];

function StatCard({ config, value, total, delay }) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;
  const Icon = config.icon;

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 transition-all duration-300 cursor-default group"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${config.borderLight}`,
        backdropFilter: 'blur(16px)',
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Ambient glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${config.glowColor}, transparent 70%)` }}
      />

      {/* Top row: icon + value */}
      <div className="relative flex items-start justify-between mb-4">
        <div
          className="p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
          style={{
            background: config.gradient,
            boxShadow: `0 6px 20px ${config.glowColor}`,
          }}
        >
          <Icon size={18} className="text-white" />
        </div>
        <span
          className="text-3xl font-black tracking-tight animate-count"
          style={{ color: config.textColor, animationDelay: `${delay + 100}ms` }}
        >
          {value}
        </span>
      </div>

      {/* Label */}
      <p className="relative text-xs font-semibold uppercase tracking-wider mb-3"
        style={{ color: 'rgba(148,163,184,0.8)' }}>
        {config.label}
      </p>

      {/* Progress bar */}
      {config.key !== 'total' && (
        <div className="relative">
          <div
            className="h-1 rounded-full mb-1 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            <div
              className="h-full rounded-full progress-bar transition-all duration-1000"
              style={{
                background: config.gradient,
                width: `${percent}%`,
                boxShadow: `0 0 8px ${config.glowColor}`,
                animationDelay: `${delay + 200}ms`,
              }}
            />
          </div>
          <span className="text-[10px] font-medium" style={{ color: 'rgba(100,116,139,0.8)' }}>
            {percent}% of total
          </span>
        </div>
      )}

      {config.key === 'total' && (
        <div className="relative flex items-center gap-1.5">
          <TrendingUp size={12} style={{ color: '#34d399' }} />
          <span className="text-[10px] font-medium" style={{ color: '#34d399' }}>
            Active pipeline
          </span>
        </div>
      )}
    </div>
  );
}

export default function DashboardStats({ jobs }) {
  const values = {
    total: jobs.length,
    wishlist: jobs.filter(j => j.status === 'Wishlist').length,
    applied: jobs.filter(j => j.status === 'Applied').length,
    interview: jobs.filter(j => j.status === 'Interview').length,
    offer: jobs.filter(j => j.status === 'Offer').length,
    rejected: jobs.filter(j => j.status === 'Rejected').length,
  };

  return (
    <div className="mb-8">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="h-px flex-1"
          style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.5), transparent)' }}
        />
        <span className="text-xs font-bold uppercase tracking-[0.15em]"
          style={{ color: 'rgba(100,116,139,0.7)' }}>
          Overview
        </span>
        <div
          className="h-px flex-1"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5))' }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {STAT_CONFIGS.map((config, i) => (
          <StatCard
            key={config.key}
            config={config}
            value={values[config.key]}
            total={values.total}
            delay={i * 60}
          />
        ))}
      </div>
    </div>
  );
}
