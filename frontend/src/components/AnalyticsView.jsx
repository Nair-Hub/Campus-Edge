import React from 'react';

export default function AnalyticsView({ stats, user }) {
  const topicStats = stats?.topicStats || [];
  const companyReadiness = stats?.companyReadiness || [];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff', marginBottom: '6px' }}>
          Topic Accuracy &amp; Completion
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Computed from your actual submission history across sub-topics
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {topicStats.map((item, idx) => {
            const pct = item.accuracyPct !== null ? item.accuracyPct : item.completionPct;
            const label =
              item.accuracyPct !== null
                ? `${item.accuracyPct}% Accuracy (${item.correctAttempts}/${item.attempts})`
                : `${item.solvedQuestions}/${item.totalQuestions} Solved`;

            return (
              <div
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className={`tag-badge badge-${item.category.toLowerCase()}`}>{item.category}</span>
                    <span style={{ fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>{item.subTopic}</span>
                  </div>
                  <span style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '0.85rem' }}>{label}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: 'var(--dsa-color)', borderRadius: '6px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-panel glass-panel-glow" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', marginBottom: '8px' }}>
            Target Company Readiness
          </h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Solved tagged questions divided by total tagged questions
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {companyReadiness.map((c, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '10px',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', color: '#fff', fontSize: '0.9rem' }}>{c.company}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                    {c.solved} / {c.total} questions solved
                  </div>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--accent-gold)' }}>
                  {c.readinessPct}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Best Streak Record</h4>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary-orange)', margin: '6px 0' }}>
            {user?.bestStreak || 0} DAYS
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Complete both daily DSA and Aptitude targets to extend your streak.
          </p>
        </div>
      </div>
    </div>
  );
}
