import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Circle,
  Loader2,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react';
import Navbar from './components/Navbar';
import StreakCard from './components/StreakCard';
import Recommendations from './components/Recommendations';
import DsaEditor from './components/DsaEditor';
import AptitudeQuiz from './components/AptitudeQuiz';
import AnalyticsView from './components/AnalyticsView';
import GoalModal from './components/GoalModal';
import {
  fetchSession,
  login,
  logout,
  fetchDashboardStats,
  fetchAiRecommendations,
  fetchQuestions,
  updateDailyGoalTarget,
} from './services/api';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('campusedge_theme') || 'dark');
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [todayGoal, setTodayGoal] = useState(null);
  const [history, setHistory] = useState([]);
  const [topicStats, setTopicStats] = useState([]);
  const [companyReadiness, setCompanyReadiness] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);

  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('campusedge_theme', theme);
  }, [theme]);

  const loadDashboard = async () => {
    setErrorMsg('');
    try {
      const [statsRes, recsRes] = await Promise.all([
        fetchDashboardStats(),
        fetchAiRecommendations(),
      ]);
      if (statsRes.success) {
        setUser(statsRes.data.user);
        setTodayGoal(statsRes.data.todayGoal);
        setHistory(statsRes.data.history || []);
        setTopicStats(statsRes.data.topicStats || []);
        setCompanyReadiness(statsRes.data.companyReadiness || []);
      }
      if (recsRes.success) {
        setRecommendations(recsRes.data || []);
      }
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setErrorMsg(err.message || 'Failed to load dashboard data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadQuestionsList = async () => {
    setQuestionsLoading(true);
    try {
      const res = await fetchQuestions(categoryFilter, difficultyFilter, searchQuery);
      if (res.success) {
        setQuestions(res.data || []);
      }
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setErrorMsg(err.message || 'Failed to load questions.');
      }
    } finally {
      setQuestionsLoading(false);
    }
  };

  useEffect(() => {
    fetchSession()
      .then((res) => {
        const ok = Boolean(res?.data?.authenticated);
        setAuthenticated(ok);
        if (ok) {
          loadDashboard();
        } else {
          setLoading(false);
        }
      })
      .catch(() => {
        setAuthenticated(false);
        setLoading(false);
      })
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadQuestionsList();
    }
  }, [authenticated, categoryFilter, difficultyFilter, searchQuery]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginPassword.trim()) {
      setLoginError('Please enter your password.');
      return;
    }
    setLoginSubmitting(true);
    setLoginError('');
    try {
      await login(loginPassword);
      setAuthenticated(true);
      setLoading(true);
      setLoginPassword('');
      await loadDashboard();
    } catch (err) {
      setLoginError(err.message || 'Invalid password.');
    } finally {
      setLoginSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setAuthenticated(false);
      setUser(null);
      setActiveQuestion(null);
    }
  };

  const handleGoalSave = async (dsa, apt) => {
    await updateDailyGoalTarget(dsa, apt);
    await loadDashboard();
  };

  const handleSelectQuestion = (q) => {
    setActiveQuestion(q);
    setActiveTab(q.category === 'DSA' ? 'dsa' : 'aptitude');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if ((tab === 'dsa' || tab === 'aptitude') && questions.length > 0) {
      const isDsaTab = tab === 'dsa';
      const available = questions.filter((q) =>
        isDsaTab ? q.category === 'DSA' : q.category === 'APTITUDE' || q.category === 'REASONING'
      );
      if (
        !activeQuestion ||
        (isDsaTab && activeQuestion.category !== 'DSA') ||
        (!isDsaTab && activeQuestion.category === 'DSA')
      ) {
        setActiveQuestion(available[0] || null);
      }
    }
  };

  const handleNextQuestion = () => {
    const isDsaTab = activeTab === 'dsa';
    const available = questions.filter((q) =>
      isDsaTab ? q.category === 'DSA' : q.category === 'APTITUDE' || q.category === 'REASONING'
    );
    if (available.length === 0) return;
    const currentIdx = available.findIndex((q) => q.id === activeQuestion?.id);
    const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % available.length : 0;
    setActiveQuestion(available[nextIdx]);
  };

  const handleSolutionSubmitted = async () => {
    await Promise.all([loadDashboard(), loadQuestionsList()]);
  };

  if (!authChecked) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={24} className="spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)' }}>
        <div className="panel" style={{ width: '100%', maxWidth: '380px', padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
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
              <h1 style={{ fontSize: '16px', fontWeight: '700' }}>CampusEdge</h1>
            </div>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="btn btn-secondary btn-sm"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Sign in with your workspace password to run code and track daily progress.
          </p>

          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div>
              <label htmlFor="workspace-password" style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '6px' }}>
                Password
              </label>
              <input
                id="workspace-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter APP_PASSWORD"
                autoComplete="current-password"
                className="input"
                style={{ width: '100%' }}
              />
            </div>

            {loginError && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{loginError}</span>
              </div>
            )}

            <button type="submit" disabled={loginSubmitting} className="btn btn-primary" style={{ width: '100%' }}>
              {loginSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        user={user}
        todayGoal={todayGoal}
        onOpenGoalModal={() => setIsGoalModalOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        onLogout={handleLogout}
      />

      {errorMsg && (
        <div className="alert alert-error" role="alert" style={{ marginBottom: 'var(--space-4)', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={15} />
            <span>{errorMsg}</span>
          </div>
          <button type="button" onClick={loadDashboard} className="btn btn-secondary btn-sm">
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="panel" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Loader2 size={24} className="spin" style={{ marginBottom: '8px' }} />
          <p>Loading dashboard...</p>
        </div>
      ) : (
        <main>
          {activeTab === 'dashboard' && (
            <>
              <StreakCard
                todayGoal={todayGoal}
                user={user}
                history={history}
                onOpenGoalModal={() => setIsGoalModalOpen(true)}
              />

              <Recommendations
                recommendations={recommendations}
                onSelectQuestion={handleSelectQuestion}
              />

              <section className="panel" style={{ padding: 'var(--space-5)' }}>
                <div className="panel-header" style={{ marginBottom: 'var(--space-4)' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Question Bank</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {questions.length} problem(s) matching current filters
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      aria-label="Search questions"
                      placeholder="Search title, topic, company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="input"
                      style={{ minWidth: '210px' }}
                    />

                    <select
                      aria-label="Filter by category"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="select"
                    >
                      <option value="ALL">All Categories</option>
                      <option value="DSA">DSA</option>
                      <option value="APTITUDE">Aptitude</option>
                      <option value="REASONING">Reasoning</option>
                    </select>

                    <select
                      aria-label="Filter by difficulty"
                      value={difficultyFilter}
                      onChange={(e) => setDifficultyFilter(e.target.value)}
                      className="select"
                    >
                      <option value="ALL">All Difficulties</option>
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                </div>

                {questionsLoading ? (
                  <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <Loader2 size={20} className="spin" />
                  </div>
                ) : questions.length === 0 ? (
                  <div
                    style={{
                      padding: '32px',
                      textAlign: 'center',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                    }}
                  >
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                      No questions match your current filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCategoryFilter('ALL');
                        setDifficultyFilter('ALL');
                        setSearchQuery('');
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Status</th>
                          <th>Title</th>
                          <th>Category</th>
                          <th>Topic</th>
                          <th>Difficulty</th>
                          <th>Companies</th>
                          <th style={{ textAlign: 'right' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {questions.map((q) => (
                          <tr key={q.id}>
                            <td>
                              {q.isSolved ? (
                                <CheckCircle2 size={16} style={{ color: 'var(--success)' }} aria-label="Solved" />
                              ) : (
                                <Circle size={16} style={{ color: 'var(--text-muted)' }} aria-label="Unsolved" />
                              )}
                            </td>
                            <td style={{ fontWeight: '500' }}>{q.title}</td>
                            <td>
                              <span className="badge">{q.category}</span>
                            </td>
                            <td style={{ color: 'var(--text-secondary)' }}>{q.sub_topic}</td>
                            <td>
                              <span className={`badge badge-${(q.difficulty || 'easy').toLowerCase()}`}>
                                {q.difficulty}
                              </span>
                            </td>
                            <td style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                              {q.company_tags}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                type="button"
                                onClick={() => handleSelectQuestion(q)}
                                className="btn btn-secondary btn-sm"
                              >
                                <span>Solve</span>
                                <ChevronRight size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === 'dsa' && (
            <DsaEditor
              question={activeQuestion}
              onSolutionSubmitted={handleSolutionSubmitted}
              onNext={handleNextQuestion}
              theme={theme}
            />
          )}

          {activeTab === 'aptitude' && (
            <AptitudeQuiz
              question={activeQuestion}
              onSolutionSubmitted={handleSolutionSubmitted}
              onNext={handleNextQuestion}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView stats={{ topicStats, companyReadiness }} user={user} />
          )}
        </main>
      )}

      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        currentGoal={todayGoal}
        onSave={handleGoalSave}
      />
    </div>
  );
}
