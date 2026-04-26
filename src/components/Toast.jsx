import React, { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => onClose(), 3500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-toast">
      <div
        className="flex items-center gap-3 px-5 py-4 rounded-2xl"
        style={{
          background: 'rgba(15,23,42,0.92)',
          border: isSuccess
            ? '1px solid rgba(52,211,153,0.3)'
            : '1px solid rgba(248,113,113,0.3)',
          backdropFilter: 'blur(24px)',
          boxShadow: isSuccess
            ? '0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(52,211,153,0.15), 0 0 30px rgba(5,150,105,0.15)'
            : '0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(248,113,113,0.15), 0 0 30px rgba(220,38,38,0.15)',
        }}
      >
        <div
          className="p-2 rounded-lg"
          style={{
            background: isSuccess ? 'rgba(5,150,105,0.15)' : 'rgba(220,38,38,0.15)',
          }}
        >
          {isSuccess
            ? <CheckCircle size={16} style={{ color: '#34d399' }} />
            : <XCircle size={16} style={{ color: '#f87171' }} />
          }
        </div>
        <p
          className="text-sm font-semibold"
          style={{ color: '#e2e8f0' }}
        >
          {message}
        </p>
      </div>
    </div>
  );
}
