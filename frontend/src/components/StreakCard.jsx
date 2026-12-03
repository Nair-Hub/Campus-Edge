import React from 'react';

export default function StreakCard({ todayGoal, user, history = [], onOpenGoalModal }) {
  const dsaCompleted = todayGoal?.completedDsa || 0;
  const dsaTarget = todayGoal?.targetDsa || 2;
  const aptCompleted = todayGoal?.completedAptitude || 0;
  const aptTarget = todayGoal?.targetAptitude || 5;

  const dsaPct = Math.min(100, Math.round((dsaCompleted / dsaTarget) * 100));
  const aptPct = Math.min(100, Math.round((aptCompleted / aptTarget) * 100));
  const isGoalAchieved = todayGoal?.isCompleted;

  return (
    <div className="glass-panel glass-panel-glow" style={{ padding: '24px', marginBottom: '24px' }}>
      
      {/* Top Header: Fire Streak Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{
              background: 'rgba(255,107,0,0.15)',
              color: 'var(--primary-orange)',
              border: '1px solid rgba(255,107,0,0.3)',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase'
            }}>
              Customized Streak System
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Target Date: {todayGoal?.date || 'Today'}
            </span>
          </div>

          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginTop: '8px', color: '#fff' }}>
            Daily Placement Preparation Target
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Streak rule: Increments <strong style={{ color: '#fff' }}>ONLY</strong> when 100% of both your custom DSA and Aptitude targets are finished for the day.
          </p>
        </div>

        {/* Goal Customizer Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={onOpenGoalModal} className="btn-primary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            <i className="fa-solid fa-sliders"></i> Customize Daily Goal
          </button>
        </div>
      </div>

      {/* Progress Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* 1. DSA Goal Card */}
        <div style={{
          background: 'rgba(58, 134, 255, 0.08)',
          border: '1px solid rgba(58, 134, 255, 0.2)',
          borderRadius: '16px',
          padding: '18px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fa-solid fa-code" style={{ color: 'var(--dsa-color)', fontSize: '1.2rem' }}></i>
              <span style={{ fontWeight: '700', fontSize: '1rem', color: '#fff' }}>DSA Questions</span>
            </div>
            <span className="tag-badge badge-dsa">
              {dsaCompleted} / {dsaTarget} Solved
            </span>
          </div>

          {/* Progress Bar */}
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', height: '10px', overflow: 'hidden', marginBottom: '10px' }}>
            <div style={{
              width: `${dsaPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #3a86ff, #00f5d4)',
              borderRadius: '10px',
              transition: 'width 0.5s ease-in-out'
            }}></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <span>Target: {dsaTarget} Problems</span>
            <span>{dsaPct}% Completed</span>
          </div>
        </div>

        {/* 2. Aptitude & Reasoning Goal Card */}
        <div style={{
          background: 'rgba(0, 245, 212, 0.08)',
          border: '1px solid rgba(0, 245, 212, 0.2)',
          borderRadius: '16px',
          padding: '18px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fa-solid fa-calculator" style={{ color: 'var(--aptitude-color)', fontSize: '1.2rem' }}></i>
              <span style={{ fontWeight: '700', fontSize: '1rem', color: '#fff' }}>Aptitude & Reasoning</span>
            </div>
            <span className="tag-badge badge-aptitude">
              {aptCompleted} / {aptTarget} Solved
            </span>
          </div>

          {/* Progress Bar */}
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', height: '10px', overflow: 'hidden', marginBottom: '10px' }}>
            <div style={{
              width: `${aptPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #00f5d4, #7b2cbf)',
              borderRadius: '10px',
              transition: 'width 0.5s ease-in-out'
            }}></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <span>Target: {aptTarget} Questions</span>
            <span>{aptPct}% Completed</span>
          </div>
        </div>

        {/* 3. Overall Goal & Streak Status */}
        <div style={{
          background: isGoalAchieved ? 'rgba(34, 197, 94, 0.12)' : 'rgba(255, 107, 0, 0.08)',
          border: `1px solid ${isGoalAchieved ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 107, 0, 0.25)'}`,
          borderRadius: '16px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Today's Goal Status
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: '800', color: isGoalAchieved ? '#4ade80' : 'var(--primary-orange)', marginTop: '2px' }}>
                {isGoalAchieved ? '🎉 Goal Completed!' : `${todayGoal?.overallProgress || 0}% Completed`}
              </div>
            </div>
            <div style={{ fontSize: '2rem' }}>
              {isGoalAchieved ? '🏆' : '🔥'}
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            {isGoalAchieved 
              ? `Streak increased to ${user?.currentStreak} days! Great job.` 
              : `Solve ${Math.max(0, dsaTarget - dsaCompleted)} more DSA + ${Math.max(0, aptTarget - aptCompleted)} Aptitude to maintain your streak.`}
          </p>
        </div>

      </div>

      {/* Streak History Heat Calendar (Past Days) */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            14-Day Streak History Tracker
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)' }}>
            Best Streak: {user?.bestStreak || 14} Days Record 🏅
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
          {history.map((day, idx) => (
            <div key={idx} style={{
              flex: '1',
              minWidth: '60px',
              background: day.is_completed ? 'rgba(255, 107, 0, 0.18)' : 'rgba(255, 255, 255, 0.04)',
              border: `1px solid ${day.is_completed ? 'var(--primary-orange)' : 'rgba(255, 255, 255, 0.08)'}`,
              borderRadius: '10px',
              padding: '8px 4px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                {day.date ? day.date.slice(5) : ''}
              </div>
              <div style={{ fontSize: '1rem', margin: '4px 0' }}>
                {day.is_completed ? '🔥' : '⏳'}
              </div>
              <div style={{ fontSize: '0.65rem', color: day.is_completed ? '#4ade80' : 'var(--text-muted)' }}>
                {day.completed_dsa_count}/{day.target_dsa_count}D • {day.completed_aptitude_count}/{day.target_aptitude_count}A
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
