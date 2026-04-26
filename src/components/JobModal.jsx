import React, { useState, useEffect } from 'react';
import { X, Briefcase, Link2, MapPin, DollarSign, Calendar, AlignLeft, ChevronDown } from 'lucide-react';
import { STATUSES } from '../utils/data';

const STATUS_COLORS = {
  Wishlist:  { dot: '#64748b', text: '#94a3b8' },
  Applied:   { dot: '#0ea5e9', text: '#38bdf8' },
  Interview: { dot: '#7c3aed', text: '#c084fc' },
  Offer:     { dot: '#059669', text: '#34d399' },
  Rejected:  { dot: '#dc2626', text: '#fb7185' },
};

function FieldRow({ icon: Icon, label, children }) {
  return (
    <div className="space-y-1.5">
      <label
        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
        style={{ color: 'rgba(100,116,139,0.8)' }}
      >
        <Icon size={12} />
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#e2e8f0',
  borderRadius: '10px',
  padding: '10px 14px',
  fontSize: '14px',
  fontWeight: '500',
  width: '100%',
  outline: 'none',
  transition: 'all 0.2s',
};

export default function JobModal({ isOpen, onClose, onSave, job }) {
  const [formData, setFormData] = useState({
    company: '', role: '', location: '', link: '',
    salary: '', status: 'Wishlist', appliedDate: '', notes: '',
  });

  useEffect(() => {
    if (job) {
      setFormData(job);
    } else {
      setFormData({
        company: '', role: '', location: '', link: '',
        salary: '', status: 'Wishlist', appliedDate: '', notes: '',
      });
    }
  }, [job, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const focusStyle = (e) => {
    e.target.style.borderColor = 'rgba(99,102,241,0.5)';
    e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.15)';
    e.target.style.background = 'rgba(255,255,255,0.07)';
  };
  const blurStyle = (e) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.1)';
    e.target.style.boxShadow = 'none';
    e.target.style.background = 'rgba(255,255,255,0.05)';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-lg flex flex-col modal-content"
        style={{
          background: 'rgba(15,23,42,0.92)',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(40px)',
          borderRadius: '20px',
          maxHeight: '90vh',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div>
            <h2 className="text-lg font-black" style={{ color: '#e2e8f0' }}>
              {job ? '✏️ Edit Application' : '✨ Add New Job'}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: '#475569' }}>
              {job ? 'Update the job application details' : 'Track a new job opportunity'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-all duration-200 hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.07)', color: '#64748b', border: '1px solid rgba(255,255,255,0.08)' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(248,113,113,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="overflow-y-auto p-6">
          <form id="job-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <FieldRow icon={Briefcase} label="Company *">
                <input
                  required type="text" name="company"
                  value={formData.company} onChange={handleChange}
                  placeholder="e.g. Google"
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </FieldRow>
              <FieldRow icon={Briefcase} label="Role *">
                <input
                  required type="text" name="role"
                  value={formData.role} onChange={handleChange}
                  placeholder="e.g. Frontend Engineer"
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </FieldRow>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FieldRow icon={MapPin} label="Location">
                <input
                  type="text" name="location"
                  value={formData.location} onChange={handleChange}
                  placeholder="e.g. Remote, NY"
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </FieldRow>
              <FieldRow icon={DollarSign} label="Salary Range">
                <input
                  type="text" name="salary"
                  value={formData.salary} onChange={handleChange}
                  placeholder="e.g. $120k - $150k"
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </FieldRow>
            </div>

            <FieldRow icon={Link2} label="Job Link">
              <input
                type="url" name="link"
                value={formData.link} onChange={handleChange}
                placeholder="https://..."
                style={inputStyle}
                onFocus={focusStyle} onBlur={blurStyle}
              />
            </FieldRow>

            <div className="grid grid-cols-2 gap-4">
              <FieldRow icon={ChevronDown} label="Status">
                <div className="relative">
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={{ ...inputStyle, appearance: 'none', paddingRight: '36px', cursor: 'pointer' }}
                    onFocus={focusStyle} onBlur={blurStyle}
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status} style={{ background: '#0f172a', color: '#e2e8f0' }}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <div
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: STATUS_COLORS[formData.status]?.dot || '#64748b' }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: STATUS_COLORS[formData.status]?.dot,
                        boxShadow: `0 0 8px ${STATUS_COLORS[formData.status]?.dot}`,
                      }}
                    />
                  </div>
                </div>
              </FieldRow>

              <FieldRow icon={Calendar} label="Date Applied">
                <input
                  type="date" name="appliedDate"
                  value={formData.appliedDate} onChange={handleChange}
                  style={{ ...inputStyle, colorScheme: 'dark' }}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </FieldRow>
            </div>

            <FieldRow icon={AlignLeft} label="Notes">
              <textarea
                name="notes"
                value={formData.notes} onChange={handleChange}
                rows={3}
                placeholder="Interview details, contacts, follow-up reminders..."
                style={{ ...inputStyle, resize: 'none', lineHeight: '1.6' }}
                onFocus={focusStyle} onBlur={blurStyle}
              />
            </FieldRow>
          </form>
        </div>

        {/* Footer */}
        <div
          className="p-6 flex justify-end gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#94a3b8',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#e2e8f0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94a3b8'; }}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="job-form"
            className="px-6 py-2.5 text-sm font-bold text-white rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
            }}
          >
            {job ? 'Save Changes' : '+ Add Job'}
          </button>
        </div>
      </div>
    </div>
  );
}
