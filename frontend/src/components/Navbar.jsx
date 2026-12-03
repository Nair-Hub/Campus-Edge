import React from 'react';
import {
  BarChart3,
  Calculator,
  Code2,
  Flame,
  LayoutDashboard,
  LogOut,
  Moon,
  SlidersHorizontal,
  Sun,
  Terminal,
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  user,
  todayGoal,
  onOpenGoalModal,
  theme,
  onToggleTheme,
  onLogout,
}) {
  const isStreakActive = todayGoal?.isCompleted;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'dsa', label: 'DSA', icon: Code2 },
    { id: 'aptitude', label: 'Aptitude', icon: Calculator },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <header className="panel navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius)',
            background: 'var(--accent)',
            color: 'var(--accent-contrast)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Terminal size={17} />
        </div>
        <div>
          <h1 style={{ fontSize: '15px', fontWeight: '700', letterSpacing: '-0.02em' }}>
            CampusEdge
          </h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            DSA &amp; Aptitude Practice
          </p>
        </div>
      </div>

      <nav className="nav-tabs" aria-label="Main navigation">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`nav-tab ${isActive ? 'nav-tab-active' : ''}`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={onOpenGoalModal}
          className="btn btn-secondary btn-sm"
          title="Daily streak and target goals"
        >
          <Flame
            size={14}
            style={{ color: isStreakActive ? 'var(--success)' : 'var(--accent)' }}
          />
          <span>{user?.currentStreak ?? 0}d streak</span>
        </button>

        <button
          type="button"
          onClick={onOpenGoalModal}
          className="btn btn-secondary btn-sm"
        >
          <SlidersHorizontal size={14} />
          <span>Goals</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="btn btn-secondary btn-sm"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="btn btn-ghost btn-sm"
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut size={14} />
        </button>
      </div>
    </header>
  );
}
