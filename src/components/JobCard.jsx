import React from 'react';
import {
  Briefcase, MapPin, DollarSign, Calendar, ExternalLink,
  MoreVertical, Edit2, Trash2, GripVertical
} from 'lucide-react';

const STATUS_STYLES = {
  Wishlist:  { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8', dot: '#64748b' },
  Applied:   { bg: 'rgba(14,165,233,0.15)',  text: '#38bdf8', dot: '#0ea5e9' },
  Interview: { bg: 'rgba(124,58,237,0.15)',  text: '#c084fc', dot: '#7c3aed' },
  Offer:     { bg: 'rgba(5,150,105,0.15)',   text: '#34d399', dot: '#059669' },
  Rejected:  { bg: 'rgba(220,38,38,0.12)',   text: '#fb7185', dot: '#dc2626' },
};

const COMPANY_GRADIENTS = [
  'linear-gradient(135deg, #4f46e5, #7c3aed)',
  'linear-gradient(135deg, #0ea5e9, #6366f1)',
  'linear-gradient(135deg, #7c3aed, #db2777)',
  'linear-gradient(135deg, #059669, #0ea5e9)',
  'linear-gradient(135deg, #dc2626, #7c3aed)',
  'linear-gradient(135deg, #d97706, #dc2626)',
];

function getGradient(company = '') {
  const code = company.charCodeAt(0) || 0;
  return COMPANY_GRADIENTS[code % COMPANY_GRADIENTS.length];
}

function getInitials(company = '') {
  return company.slice(0, 2).toUpperCase();
}

export default function JobCard({ job, onEdit, onDelete, onDragStart }) {
  const [showMenu, setShowMenu] = React.useState(false);
  const menuRef = React.useRef(null);
  const statusStyle = STATUS_STYLES[job.status] || STATUS_STYLES.Wishlist;

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, job.id)}
      className="relative rounded-xl p-4 transition-all duration-300 cursor-grab active:cursor-grabbing group animate-in"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(99,102,241,0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Drag handle hint */}
      <div
        className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-30 transition-opacity"
        style={{ color: '#94a3b8' }}
      >
        <GripVertical size={14} />
      </div>

      {/* Header row */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          {/* Company avatar */}
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0"
            style={{
              background: getGradient(job.company),
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
            }}
          >
            {getInitials(job.company)}
          </div>

          <div className="min-w-0">
            <h3
              className="font-bold text-sm leading-tight truncate"
              style={{ color: '#e2e8f0' }}
            >
              {job.role}
            </h3>
            <p className="text-xs font-medium mt-0.5 flex items-center gap-1" style={{ color: '#64748b' }}>
              <Briefcase size={11} />
              {job.company}
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
            style={{ color: '#64748b' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#e2e8f0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
          >
            <MoreVertical size={14} />
          </button>

          {showMenu && (
            <div
              className="absolute right-0 mt-1 w-36 rounded-xl overflow-hidden z-20 animate-fade"
              style={{
                background: 'rgba(15,23,42,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
              }}
            >
              <button
                onClick={() => { setShowMenu(false); onEdit(job); }}
                className="w-full text-left px-4 py-2.5 text-xs font-medium flex items-center gap-2.5 transition-colors"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#e2e8f0'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
              >
                <Edit2 size={13} /> Edit
              </button>
              <button
                onClick={() => { setShowMenu(false); onDelete(job.id); }}
                className="w-full text-left px-4 py-2.5 text-xs font-medium flex items-center gap-2.5 transition-colors"
                style={{ color: '#f87171' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1.5 mb-3">
        {job.location && (
          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
            <MapPin size={11} />
            <span className="truncate">{job.location}</span>
          </div>
        )}
        {job.salary && (
          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
            <DollarSign size={11} />
            <span>{job.salary}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-3"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/* Status badge */}
        <span
          className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{
            background: statusStyle.bg,
            color: statusStyle.text,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: statusStyle.dot, boxShadow: `0 0 6px ${statusStyle.dot}` }}
          />
          {job.status}
        </span>

        <div className="flex items-center gap-2.5">
          {job.appliedDate && (
            <span className="flex items-center gap-1 text-[11px]" style={{ color: '#475569' }}>
              <Calendar size={11} />
              {formatDate(job.appliedDate)}
            </span>
          )}
          {job.link && (
            <a
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: '#475569' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#818cf8'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}
              title="Job Posting"
            >
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
