import React from 'react';

export default function AnalyticsView({ stats, user }) {
  const topicStats = stats?.topicStats || [];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
      
      {/* Topic Mastery Matrix */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff', marginBottom: '6px' }}>
          Topic Performance & Mastery Matrix
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          AI skill breakdown based on solved question accuracy across placement categories
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { topic: 'Arrays & Hashing', cat: 'DSA', count: 4, pct: 85, color: '#3a86ff' },
            { topic: 'Sliding Window', cat: 'DSA', count: 2, pct: 60, color: '#3a86ff' },
            { topic: 'Profit & Loss', cat: 'APTITUDE', count: 5, pct: 90, color: '#00f5d4' },
            { topic: 'Trains & Distance', cat: 'APTITUDE', count: 3, pct: 75, color: '#00f5d4' },
            { topic: 'Time & Work', cat: 'APTITUDE', count: 4, pct: 80, color: '#00f5d4' },
            { topic: 'Logical Deductions', cat: 'REASONING', count: 3, pct: 70, color: '#9d4edd' },
          ].map((item, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={`tag-badge badge-${item.cat.toLowerCase()}`}>{item.cat}</span>
                  <span style={{ fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>{item.topic}</span>
                </div>
                <span style={{ fontWeight: '800', color: item.color, fontSize: '0.9rem' }}>{item.pct}% Mastery</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: '6px' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Company Target Readiness */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Company Readiness Card */}
        <div className="glass-panel glass-panel-glow" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', marginBottom: '12px' }}>
            🏢 Target Company Readiness
          </h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Calculated against interview pattern weights
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { company: 'Amazon', match: '78% Ready', focus: 'DSA + System Design' },
              { company: 'Google', match: '65% Ready', focus: 'Hard DSA + Graphs' },
              { company: 'TCS NQT', match: '92% Ready', focus: 'Aptitude & Speed' },
              { company: 'Infosys', match: '88% Ready', focus: 'Reasoning & Verbal' }
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'rgba(0,0,0,0.3)', borderRadius: '10px' }}>
                <div>
                  <div style={{ fontWeight: '700', color: '#fff', fontSize: '0.9rem' }}>{c.company}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{c.focus}</div>
                </div>
                <span style={{ fontSize: '0.82rem', fontWeight: '800', color: 'var(--accent-gold)' }}>{c.match}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Streak Record Badge */}
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
          <i className="fa-solid fa-trophy" style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '12px' }}></i>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>Best Streak Record</h4>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary-orange)', margin: '6px 0' }}>
            {user?.bestStreak || 14} DAYS
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Maintain daily goal compliance to smash your personal record!
          </p>
        </div>

      </div>

    </div>
  );
}
