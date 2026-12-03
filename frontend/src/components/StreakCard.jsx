import React from 'react';
import { Check, Clock, SlidersHorizontal } from 'lucide-react';

export default function StreakCard({ todayGoal, user, history = [], onOpenGoalModal }) {
  const dsaCompleted = todayGoal?.completedDsa || 0;
  const dsaTarget = todayGoal?.targetDsa || 2;
  const aptCompleted = todayGoal?.completedAptitude || 0;
  const aptTarget = todayGoal?.targetAptitude || 5;

  const dsaPct = Math.min(100, Math.round((dsaCompleted / dsaTarget) * 100));
  const aptPct = Math.min(100, Math.round((aptCompleted / aptTarget) * 100));
  const isGoalAchieved = Boolean(todayGoal?.isCompleted);

  return (
    <section className="panel" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
      <div className="panel-header" style={{ marginBottom: 'var(--space-4)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '4px' }}>
            <span className="badge badge-accent">Daily Target</span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              IST Date: {todayGoal?.date || '-'}
            </span>
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '600' }}>
            Daily Preparation Progress
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Your streak increments once both DSA and Aptitude targets are completed for the day.
          </p>
        </div>

        <button type="button" onClick={onOpenGoalModal} className="btn btn-secondary">
          <SlidersHorizontal size={14} />
          <span>Edit Daily Targets</span>
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 'var(--space-4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
            <span style={{ fontWeight: '600', fontSize: '13px' }}>DSA Problems</span>
            <span className="badge">
              {dsaCompleted} / {dsaTarget}
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 'var(--space-2)' }}>
            <div
              className={`progress-fill ${dsaPct >= 100 ? 'progress-fill-success' : ''}`}
              style={{ width: `${dsaPct}%` }}
            />
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {dsaPct}% completed
          </div>
        </div>

        <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 'var(--space-4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
            <span style={{ fontWeight: '600', fontSize: '13px' }}>Aptitude &amp; Reasoning</span>
            <span className="badge">
              {aptCompleted} / {aptTarget}
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 'var(--space-2)' }}>
            <div
              className={`progress-fill ${aptPct >= 100 ? 'progress-fill-success' : ''}`}
              style={{ width: `${aptPct}%` }}
            />
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {aptPct}% completed
          </div>
        </div>

        <div
          style={{
            background: isGoalAchieved ? 'var(--success-soft)' : 'var(--bg-subtle)',
            border: `1px solid ${isGoalAchieved ? 'var(--success)' : 'var(--border)'}`,
            borderRadius: 'var(--radius)',
            padding: 'var(--space-4)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
            Today Status
          </div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: isGoalAchieved ? 'var(--success)' : 'var(--text-primary)', marginTop: '4px' }}>
            {isGoalAchieved ? 'Goal Completed' : `${todayGoal?.overallProgress || 0}% Complete`}
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {isGoalAchieved
              ? `Current streak: ${user?.currentStreak || 0} days (Best: ${user?.bestStreak || 0}).`
              : `${Math.max(0, dsaTarget - dsaCompleted)} DSA and ${Math.max(0, aptTarget - aptCompleted)} Aptitude remaining.`}
          </p>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            14-Day Activity
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Best Streak: {user?.bestStreak || 0} days | Solved: {user?.solvedCount || 0} | Score: {user?.totalScore || 0} pts
          </span>
        </div>

        {history.length === 0 ? (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            No daily goal history recorded yet.
          </p>
        ) : (
          <div style={{ display: 'flex', gap: 'var(--space-2)', overflowX: 'auto', paddingBottom: '4px' }}>
            {history.map((day, idx) => (
              <div
                key={day.date || idx}
                style={{
                  minWidth: '72px',
                  flex: '0 0 auto',
                  background: day.is_completed ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  border: `1px solid ${day.is_completed ? 'var(--success)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius)',
                  padding: '8px 6px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {day.date ? day.date.slice(5) : ''}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0', color: day.is_completed ? 'var(--success)' : 'var(--text-muted)' }}>
                  {day.is_completed ? <Check size={14} /> : <Clock size={14} />}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {day.completed_dsa_count}/{day.target_dsa_count}D {day.completed_aptitude_count}/{day.target_aptitude_count}A
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
