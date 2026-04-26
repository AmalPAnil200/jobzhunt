import React from 'react';
import { ExternalLink, TrendingUp, Globe, ArrowUpRight } from 'lucide-react';

/* ── Well-known platform metadata ── */
const PLATFORM_META = {
  'linkedin.com':       { name: 'LinkedIn',       url: 'https://www.linkedin.com/jobs',           color: '#0A66C2', emoji: '🔵', bg: 'rgba(10,102,194,0.12)',   border: 'rgba(10,102,194,0.25)'  },
  'indeed.com':         { name: 'Indeed',          url: 'https://www.indeed.com',                  color: '#2164f3', emoji: '🔷', bg: 'rgba(33,100,243,0.12)',   border: 'rgba(33,100,243,0.25)'  },
  'glassdoor.com':      { name: 'Glassdoor',       url: 'https://www.glassdoor.com/Job/index.htm', color: '#0caa41', emoji: '🟢', bg: 'rgba(12,170,65,0.12)',    border: 'rgba(12,170,65,0.25)'   },
  'naukri.com':         { name: 'Naukri',           url: 'https://www.naukri.com',                  color: '#ff7555', emoji: '🟠', bg: 'rgba(255,117,85,0.12)',   border: 'rgba(255,117,85,0.25)'  },
  'monster.com':        { name: 'Monster',          url: 'https://www.monster.com',                 color: '#6a00d4', emoji: '🟣', bg: 'rgba(106,0,212,0.12)',    border: 'rgba(106,0,212,0.25)'   },
  'lever.co':           { name: 'Lever',             url: 'https://www.lever.co',                    color: '#00a4ef', emoji: '🔹', bg: 'rgba(0,164,239,0.12)',    border: 'rgba(0,164,239,0.25)'   },
  'greenhouse.io':      { name: 'Greenhouse',        url: 'https://www.greenhouse.io',               color: '#24a84c', emoji: '🌿', bg: 'rgba(36,168,76,0.12)',    border: 'rgba(36,168,76,0.25)'   },
  'workday.com':        { name: 'Workday',           url: 'https://www.workday.com',                 color: '#f85c1b', emoji: '🔶', bg: 'rgba(248,92,27,0.12)',    border: 'rgba(248,92,27,0.25)'   },
  'angel.co':           { name: 'Wellfound',         url: 'https://wellfound.com/jobs',              color: '#7c3aed', emoji: '🚀', bg: 'rgba(124,58,237,0.12)',   border: 'rgba(124,58,237,0.25)'  },
  'wellfound.com':      { name: 'Wellfound',         url: 'https://wellfound.com/jobs',              color: '#7c3aed', emoji: '🚀', bg: 'rgba(124,58,237,0.12)',   border: 'rgba(124,58,237,0.25)'  },
  'hired.com':          { name: 'Hired',             url: 'https://hired.com',                       color: '#ff4b50', emoji: '❤️',  bg: 'rgba(255,75,80,0.12)',    border: 'rgba(255,75,80,0.25)'   },
  'ziprecruiter.com':   { name: 'ZipRecruiter',      url: 'https://www.ziprecruiter.com',            color: '#00b140', emoji: '⚡', bg: 'rgba(0,177,64,0.12)',     border: 'rgba(0,177,64,0.25)'    },
  'remote.co':          { name: 'Remote.co',         url: 'https://remote.co/remote-jobs',           color: '#ff6b6b', emoji: '🌍', bg: 'rgba(255,107,107,0.12)',  border: 'rgba(255,107,107,0.25)' },
  'remoteok.com':       { name: 'RemoteOK',          url: 'https://remoteok.com',                    color: '#00d2ff', emoji: '🌐', bg: 'rgba(0,210,255,0.12)',    border: 'rgba(0,210,255,0.25)'   },
  'careers.google.com': { name: 'Google Careers',    url: 'https://careers.google.com',              color: '#4285f4', emoji: '🔵', bg: 'rgba(66,133,244,0.12)',   border: 'rgba(66,133,244,0.25)'  },
  'amazon.jobs':        { name: 'Amazon Jobs',       url: 'https://www.amazon.jobs',                 color: '#ff9900', emoji: '🟡', bg: 'rgba(255,153,0,0.12)',    border: 'rgba(255,153,0,0.25)'   },
  'metacareers.com':    { name: 'Meta Careers',      url: 'https://www.metacareers.com',             color: '#0866ff', emoji: '🔵', bg: 'rgba(8,102,255,0.12)',    border: 'rgba(8,102,255,0.25)'   },
  'apple.com':          { name: 'Apple Jobs',        url: 'https://www.apple.com/careers',           color: '#a2aaad', emoji: '🍎', bg: 'rgba(162,170,173,0.12)',  border: 'rgba(162,170,173,0.25)' },
  'microsoft.com':      { name: 'Microsoft',         url: 'https://careers.microsoft.com',           color: '#00a4ef', emoji: '🪟', bg: 'rgba(0,164,239,0.12)',    border: 'rgba(0,164,239,0.25)'   },
  'stripe.com':         { name: 'Stripe Jobs',       url: 'https://stripe.com/jobs',                 color: '#635bff', emoji: '💳', bg: 'rgba(99,91,255,0.12)',    border: 'rgba(99,91,255,0.25)'   },
  'jobs.netflix.com':   { name: 'Netflix Jobs',      url: 'https://jobs.netflix.com',                color: '#e50914', emoji: '🎬', bg: 'rgba(229,9,20,0.12)',     border: 'rgba(229,9,20,0.25)'    },
  'spotifyjobs.com':    { name: 'Spotify Jobs',      url: 'https://www.lifeatspotify.com',           color: '#1db954', emoji: '🎵', bg: 'rgba(29,185,84,0.12)',    border: 'rgba(29,185,84,0.25)'   },
};

const POPULAR_PLATFORMS = [
  { domain: 'linkedin.com',   count: 0 },
  { domain: 'indeed.com',     count: 0 },
  { domain: 'glassdoor.com',  count: 0 },
  { domain: 'naukri.com',     count: 0 },
  { domain: 'wellfound.com',  count: 0 },
  { domain: 'greenhouse.io',  count: 0 },
];

function extractDomain(url) {
  if (!url) return null;
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`);
    const fullHost = u.hostname.replace(/^www\./, '');
    const knownFull = Object.keys(PLATFORM_META).find(
      k => fullHost === k || fullHost.endsWith('.' + k)
    );
    if (knownFull) return knownFull;
    const parts = fullHost.split('.');
    return parts.length >= 2 ? parts.slice(-2).join('.') : fullHost;
  } catch {
    return null;
  }
}

function getMeta(domain) {
  if (!domain) return null;
  if (PLATFORM_META[domain]) return PLATFORM_META[domain];
  const match = Object.keys(PLATFORM_META).find(k => domain.includes(k) || k.includes(domain));
  return match ? PLATFORM_META[match] : null;
}

function PlatformCard({ domain, count, rank, total }) {
  const meta = getMeta(domain) || {
    name: domain,
    url: `https://${domain}`,
    color: '#818cf8',
    emoji: '🌐',
    bg: 'rgba(99,102,241,0.1)',
    border: 'rgba(99,102,241,0.2)',
  };
  const percent = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div
      className="relative flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group"
      style={{
        background: meta.bg,
        border: `1px solid ${meta.border}`,
        animationDelay: `${rank * 80}ms`,
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = `0 8px 30px ${meta.border}, 0 0 0 1px ${meta.border}`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Rank badge */}
      <div
        className="absolute -top-2 -left-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black z-10"
        style={{
          background:
            rank === 0 ? 'linear-gradient(135deg, #f59e0b, #fbbf24)' :
            rank === 1 ? 'linear-gradient(135deg, #9ca3af, #d1d5db)' :
            rank === 2 ? 'linear-gradient(135deg, #b45309, #d97706)' :
            'rgba(255,255,255,0.1)',
          color: rank < 3 ? '#0f172a' : '#64748b',
          boxShadow: rank < 3 ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        {rank + 1}
      </div>

      {/* Platform emoji logo */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
        style={{
          background: `${meta.color}20`,
          border: `1px solid ${meta.color}30`,
        }}
      >
        {meta.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5 gap-2">
          <span className="text-sm font-bold truncate" style={{ color: '#e2e8f0' }}>
            {meta.name}
          </span>
          <span className="text-xs font-black shrink-0" style={{ color: meta.color }}>
            {count} {count === 1 ? 'job' : 'jobs'}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full overflow-hidden mb-1" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div
            className="h-full rounded-full progress-bar"
            style={{
              width: `${Math.max(percent, count > 0 ? 8 : 0)}%`,
              background: `linear-gradient(90deg, ${meta.color}cc, ${meta.color})`,
              boxShadow: `0 0 8px ${meta.color}80`,
              animationDelay: `${rank * 100 + 300}ms`,
            }}
          />
        </div>

        <p className="text-[10px] font-medium" style={{ color: 'rgba(100,116,139,0.7)' }}>
          {count > 0 ? `${percent}% of applications` : 'No applications yet'}
        </p>
      </div>

      {/* Visit site button — appears on hover */}
      <a
        href={meta.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Visit ${meta.name}`}
        onClick={e => e.stopPropagation()}
        className="shrink-0 flex items-center justify-center w-8 h-8 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 active:scale-95"
        style={{
          background: `${meta.color}20`,
          border: `1px solid ${meta.color}40`,
          color: meta.color,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = `${meta.color}35`;
          e.currentTarget.style.boxShadow = `0 4px 14px ${meta.color}50`;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = `${meta.color}20`;
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

export default function TopPlatforms({ jobs }) {
  const domainCounts = {};
  jobs.forEach(job => {
    const domain = extractDomain(job.link);
    if (domain) domainCounts[domain] = (domainCounts[domain] || 0) + 1;
  });

  const fromJobs = Object.entries(domainCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([domain, count]) => ({ domain, count }));

  const shown = [...fromJobs];
  if (shown.length < 6) {
    const existing = new Set(shown.map(p => p.domain));
    POPULAR_PLATFORMS.forEach(p => {
      if (!existing.has(p.domain) && shown.length < 6) shown.push(p);
    });
  }

  const totalWithLinks = jobs.filter(j => j.link).length;

  return (
    <div className="mb-8">
      {/* Section divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.5), transparent)' }} />
        <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: 'rgba(100,116,139,0.7)' }}>
          Top Hiring Platforms
        </span>
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5))' }} />
      </div>

      <div
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div
              className="p-2 rounded-xl"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', boxShadow: '0 4px 16px rgba(99,102,241,0.35)' }}
            >
              <TrendingUp size={16} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold" style={{ color: '#e2e8f0' }}>Platform Insights</h3>
              <p className="text-[11px]" style={{ color: '#475569' }}>
                {fromJobs.length > 0
                  ? `Based on ${totalWithLinks} tracked applications`
                  : 'Popular job platforms to explore'}
              </p>
            </div>
          </div>

          {fromJobs.length === 0 && (
            <span
              className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(99,102,241,0.12)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}
            >
              <Globe size={11} />
              Suggested
            </span>
          )}
        </div>

        {/* Platform grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {shown.map((platform, i) => (
            <div key={platform.domain} className="animate-in" style={{ animationDelay: `${i * 70}ms` }}>
              <PlatformCard
                domain={platform.domain}
                count={platform.count}
                rank={i}
                total={totalWithLinks || 1}
              />
            </div>
          ))}
        </div>

        {/* Footer hint */}
        {fromJobs.length === 0 && (
          <div
            className="mt-4 pt-4 flex items-center gap-2 text-[11px] font-medium"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#475569' }}
          >
            <ExternalLink size={11} />
            Add a job link when logging applications to see your personal platform stats here.
          </div>
        )}
      </div>
    </div>
  );
}
