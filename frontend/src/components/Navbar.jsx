import React from 'react';

export default function Navbar({ activeTab, setActiveTab, user, todayGoal, onOpenGoalModal }) {
  const isStreakActive = todayGoal?.isCompleted;

  return (
    <header className="glass-panel glass-panel-glow" style={{ marginBottom: '24px', padding: '16px 28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #ff6b00, #ff3d00)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(255,107,0,0.5)',
            fontSize: '1.4rem'
          }}>
            <i className="fa-solid fa-brain" style={{ color: '#fff' }}></i>
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px', color: '#fff' }}>
              CampusEdge <span style={{ color: 'var(--primary-orange)' }}>AI</span>
            </h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Dual Placement Prep • LeetCode + IndiaBIX
            </p>
          </div>
        </div>

        {/* Center Navigation Tabs */}
        <nav style={{ display: 'flex', gap: '6px', background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '12px' }}>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            <i className="fa-solid fa-chart-pie"></i> Dashboard
          </button>
          <button
            onClick={() => setActiveTab('dsa')}
            className={activeTab === 'dsa' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            <i className="fa-solid fa-code"></i> DSA Sandbox
          </button>
          <button
            onClick={() => setActiveTab('aptitude')}
            className={activeTab === 'aptitude' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            <i className="fa-solid fa-calculator"></i> Aptitude & Reasoning
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            <i className="fa-solid fa-fire"></i> Analytics
          </button>
        </nav>

        {/* Right Section: Streak Flame & User Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* Flame Counter Badge */}
          <div 
            onClick={onOpenGoalModal}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: isStreakActive ? 'rgba(255, 61, 0, 0.15)' : 'rgba(255, 255, 255, 0.05)',
              border: `1px solid ${isStreakActive ? 'var(--primary-fire)' : 'rgba(255, 255, 255, 0.1)'}`,
              padding: '6px 14px',
              borderRadius: '20px',
              cursor: 'pointer',
              boxShadow: isStreakActive ? 'var(--shadow-glow)' : 'none'
            }}
            title="Click to customize your daily streak target!"
          >
            <i className="fa-solid fa-fire flame-icon" style={{ fontSize: '1.3rem' }}></i>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--primary-orange)' }}>
                {user?.currentStreak || 0} DAY STREAK
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {isStreakActive ? '🔥 Goal Secured Today!' : '🎯 Target In Progress'}
              </div>
            </div>
          </div>

          {/* Goal Customize Button */}
          <button 
            onClick={onOpenGoalModal}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.8rem' }}
          >
            <i className="fa-solid fa-sliders"></i> Target Goals
          </button>

          {/* User Profile Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '8px', borderLeft: '1px solid var(--border-color)' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3a86ff, #00f5d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              color: '#000',
              fontSize: '0.9rem'
            }}>
              AR
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{user?.fullName || 'Alex Rivers'}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>Target: SDE Role</span>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
}
