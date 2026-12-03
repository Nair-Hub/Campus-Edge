import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Recommendations({ recommendations = [], onSelectQuestion }) {
  return (
    <section className="panel" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
      <div className="panel-header" style={{ marginBottom: 'var(--space-4)' }}>
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Recommended for you</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Prioritizes sub-topics with lower accuracy, followed by unsolved target-company questions.
          </p>
        </div>
      </div>

      {recommendations.length === 0 ? (
        <div
          style={{
            padding: 'var(--space-5)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '13px',
          }}
        >
          No recommendations available yet. Solve a problem from the repository below to populate weak-topic insights.
        </div>
      ) : (
        <div className="grid-cards">
          {recommendations.map((item) => {
            const isCompleted = Boolean(item.is_completed);
            return (
              <div
                key={item.id}
                style={{
                  padding: 'var(--space-4)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                    <span className={`badge badge-${(item.difficulty || 'easy').toLowerCase()}`}>
                      {item.difficulty}
                    </span>
                    <span className="badge">{item.category}</span>
                  </div>

                  <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    {item.title}
                  </h4>

                  <p style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '6px' }}>
                    {item.recommendation_reason}
                  </p>

                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {item.sub_topic}
                    {item.company_tags ? ` | ${item.company_tags.split(',')[0].trim()}` : ''}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 'var(--space-3)',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {item.points} pts
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectQuestion(item)}
                    className={`btn btn-sm ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
                  >
                    {isCompleted ? (
                      <>
                        <Check size={13} />
                        <span>Solved</span>
                      </>
                    ) : (
                      <>
                        <span>Practice</span>
                        <ArrowRight size={13} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
