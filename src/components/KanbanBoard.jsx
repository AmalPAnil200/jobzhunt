import React from 'react';
import { STATUSES } from '../utils/data';
import JobCard from './JobCard';
import { Sparkles } from 'lucide-react';

const COLUMN_STYLES = {
  Wishlist: {
    accent: '#64748b',
    glow: 'rgba(100,116,139,0.15)',
    gradient: 'linear-gradient(135deg, #475569, #64748b)',
    headerBg: 'rgba(100,116,139,0.08)',
  },
  Applied: {
    accent: '#0ea5e9',
    glow: 'rgba(14,165,233,0.15)',
    gradient: 'linear-gradient(135deg, #0284c7, #22d3ee)',
    headerBg: 'rgba(14,165,233,0.08)',
  },
  Interview: {
    accent: '#7c3aed',
    glow: 'rgba(124,58,237,0.2)',
    gradient: 'linear-gradient(135deg, #6d28d9, #c084fc)',
    headerBg: 'rgba(124,58,237,0.1)',
  },
  Offer: {
    accent: '#059669',
    glow: 'rgba(5,150,105,0.2)',
    gradient: 'linear-gradient(135deg, #047857, #34d399)',
    headerBg: 'rgba(5,150,105,0.1)',
  },
  Rejected: {
    accent: '#dc2626',
    glow: 'rgba(220,38,38,0.15)',
    gradient: 'linear-gradient(135deg, #b91c1c, #fb7185)',
    headerBg: 'rgba(220,38,38,0.08)',
  },
};

export default function KanbanBoard({ jobs, onEdit, onDelete, onStatusChange }) {
  const [dragOverStatus, setDragOverStatus] = React.useState(null);

  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('jobId', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, status) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverStatus(status);
  };

  const handleDragLeave = () => {
    setDragOverStatus(null);
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData('jobId');
    if (jobId) onStatusChange(jobId, status);
    setDragOverStatus(null);
  };

  const jobsByStatus = STATUSES.reduce((acc, status) => {
    acc[status] = jobs.filter(job => job.status === status);
    return acc;
  }, {});

  return (
    <div>
      {/* Board label */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="h-px flex-1"
          style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.5), transparent)' }}
        />
        <span className="text-xs font-bold uppercase tracking-[0.15em]"
          style={{ color: 'rgba(100,116,139,0.7)' }}>
          Kanban Board
        </span>
        <div
          className="h-px flex-1"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5))' }}
        />
      </div>

      <div className="flex gap-5 overflow-x-auto pb-6 px-0.5 h-full">
        {STATUSES.map((status, colIdx) => {
          const style = COLUMN_STYLES[status];
          const isDragOver = dragOverStatus === status;
          const count = jobsByStatus[status].length;

          return (
            <div
              key={status}
              className="shrink-0 w-[310px] flex flex-col rounded-2xl max-h-full transition-all duration-300"
              style={{
                background: isDragOver
                  ? `rgba(255,255,255,0.07)`
                  : 'rgba(255,255,255,0.03)',
                border: isDragOver
                  ? `1px solid ${style.accent}`
                  : '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(16px)',
                boxShadow: isDragOver
                  ? `0 0 30px ${style.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`
                  : 'none',
                animationDelay: `${colIdx * 80}ms`,
              }}
              onDragOver={(e) => handleDragOver(e, status)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, status)}
            >
              {/* Column Header */}
              <div
                className="p-4 flex items-center justify-between rounded-t-2xl"
                style={{ background: style.headerBg, borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      background: style.gradient,
                      boxShadow: `0 0 8px ${style.accent}`,
                    }}
                  />
                  <h2
                    className="font-bold text-sm tracking-wide"
                    style={{ color: '#e2e8f0' }}
                  >
                    {status}
                  </h2>
                </div>
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${style.accent}25`,
                    color: style.accent,
                    border: `1px solid ${style.accent}40`,
                  }}
                >
                  {count}
                </span>
              </div>

              {/* Cards area */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[160px]">
                {jobsByStatus[status].map((job, i) => (
                  <div
                    key={job.id}
                    className="animate-in"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <JobCard
                      job={job}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onDragStart={handleDragStart}
                    />
                  </div>
                ))}

                {count === 0 && (
                  <div
                    className="flex flex-col items-center justify-center h-28 rounded-xl text-center transition-all duration-300"
                    style={{
                      border: isDragOver
                        ? `2px dashed ${style.accent}`
                        : '2px dashed rgba(255,255,255,0.08)',
                      color: isDragOver ? style.accent : 'rgba(100,116,139,0.6)',
                      background: isDragOver ? `${style.accent}08` : 'transparent',
                    }}
                  >
                    <Sparkles size={18} className="mb-2 opacity-50" />
                    <span className="text-xs font-medium">Drop here</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
