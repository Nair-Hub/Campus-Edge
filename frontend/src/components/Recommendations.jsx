import React from 'react';

export default function Recommendations({ recommendations = [], onSelectQuestion }) {
  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
      
      {/* Engine Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #7b2cbf, #9d4edd)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <i className="fa-solid fa-wand-magic-sparkles" style={{ color: '#fff', fontSize: '0.9rem' }}></i>
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>
              AI Recommendation Engine
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Curated daily questions aligned with your target companies & accuracy gaps
            </p>
          </div>
        </div>

        <span className="tag-badge" style={{ background: 'rgba(123, 44, 191, 0.2)', color: '#c084fc', border: '1px solid rgba(123, 44, 191, 0.4)' }}>
          <i className="fa-solid fa-robot"></i> Personalized Matrix
        </span>
      </div>

      {/* Recommendations Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
        {recommendations.map((item, idx) => {
          const isDsa = item.category === 'DSA';
          const isCompleted = Boolean(item.is_completed);

          return (
            <div 
              key={idx}
              className="glass-panel"
              style={{
                padding: '18px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: `1px solid ${isCompleted ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 255, 255, 0.07)'}`,
                borderRadius: '14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                {/* AI Reason Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    color: 'var(--accent-cyan)',
                    background: 'rgba(0, 245, 212, 0.1)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <i className="fa-solid fa-bolt"></i> {item.recommendation_reason || 'Target Goal Match'}
                  </span>

                  <span className={`tag-badge badge-${item.difficulty.toLowerCase()}`}>
                    {item.difficulty}
                  </span>
                </div>

                {/* Question Title */}
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#fff', marginBottom: '6px' }}>
                  {item.title}
                </h4>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <span className={`tag-badge badge-${item.category.toLowerCase()}`}>
                    {item.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    • {item.sub_topic}
                  </span>
                  {item.company_tags && (
                    <span style={{ fontSize: '0.72rem', color: 'var(--accent-gold)' }}>
                      🏢 {item.company_tags.split(',')[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Action */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                  +{item.points} XP
                </span>

                <button
                  onClick={() => onSelectQuestion(item)}
                  className={isCompleted ? 'btn-secondary' : 'btn-primary'}
                  style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                >
                  {isCompleted ? (
                    <><i className="fa-solid fa-check" style={{ color: '#4ade80' }}></i> Solved</>
                  ) : (
                    <><i className={isDsa ? "fa-solid fa-code" : "fa-solid fa-play"}></i> Practice Now</>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
