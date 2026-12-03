import React from 'react';
import { Award } from 'lucide-react';

export default function AnalyticsView({ stats, user }) {
  const topicStats = stats?.topicStats || [];
  const companyReadiness = stats?.companyReadiness || [];

  return (
    <div className="analytics-layout">
      <section className="panel" style={{ padding: 'var(--space-5)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
          Topic Accuracy &amp; Completion
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
          Calculated from your recorded submissions across each sub-topic.
        </p>

        {topicStats.length === 0 ? (
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            No topic data available yet.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {topicStats.map((item) => {
              const pct = item.accuracyPct !== null ? item.accuracyPct : item.completionPct;
              const label =
                item.accuracyPct !== null
                  ? `${item.accuracyPct}% accuracy (${item.correctAttempts}/${item.attempts} attempts)`
                  : `${item.solvedQuestions}/${item.totalQuestions} solved`;

              return (
                <div
                  key={`${item.category}-${item.subTopic}`}
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: 'var(--space-3)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span className="badge">{item.category}</span>
                      <span style={{ fontWeight: '600', fontSize: '13px' }}>{item.subTopic}</span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <section className="panel" style={{ padding: 'var(--space-5)' }}>
          <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '4px' }}>
            Target Company Readiness
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Formula: solved tagged questions / total tagged questions
          </p>

          {companyReadiness.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              No target companies configured.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {companyReadiness.map((c) => (
                <div
                  key={c.company}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '13px' }}>{c.company}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {c.solved} / {c.total} solved
                    </div>
                  </div>
                  <span className="badge badge-accent">{c.readinessPct}%</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel" style={{ padding: 'var(--space-5)', textAlign: 'center' }}>
          <Award size={24} style={{ color: 'var(--accent)', marginBottom: '8px' }} />
          <h4 style={{ fontSize: '15px', fontWeight: '600' }}>Best Streak</h4>
          <div style={{ fontSize: '26px', fontWeight: '700', margin: '4px 0' }}>
            {user?.bestStreak || 0} days
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Complete both daily targets consecutively to build your streak.
          </p>
        </section>
      </div>
    </div>
  );
}
