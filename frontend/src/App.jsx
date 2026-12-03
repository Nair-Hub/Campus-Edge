import React, { useState, useEffect } from 'react';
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
  fetchDashboardStats, 
  fetchAiRecommendations, 
  fetchQuestions, 
  updateDailyGoalTarget 
} from './services/api';

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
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

  // Filters
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const statsRes = await fetchDashboardStats();
      if (statsRes.success) {
        setUser(statsRes.data.user);
        setTodayGoal(statsRes.data.todayGoal);
        setHistory(statsRes.data.history || []);
        setTopicStats(statsRes.data.topicStats || []);
        setCompanyReadiness(statsRes.data.companyReadiness || []);
      }

      const recsRes = await fetchAiRecommendations();
      if (recsRes.success) {
        setRecommendations(recsRes.data || []);
      }
    } catch {
      // handled in later UI state phase
    }
    setLoading(false);
  };

  const loadQuestionsList = async () => {
    try {
      const res = await fetchQuestions(categoryFilter, difficultyFilter, searchQuery);
      if (res.success) {
        setQuestions(res.data || []);
      }
    } catch {
      // handled in later UI state phase
    }
  };

  useEffect(() => {
    fetchSession()
      .then((res) => {
        const ok = Boolean(res?.data?.authenticated);
        setAuthenticated(ok);
        if (ok) loadDashboard();
        else setLoading(false);
      })
      .catch(() => {
        setAuthenticated(false);
        setLoading(false);
      })
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (authenticated) loadQuestionsList();
  }, [authenticated, categoryFilter, difficultyFilter, searchQuery]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      await login(loginPassword);
      setAuthenticated(true);
      setLoading(true);
      setLoginPassword('');
      await loadDashboard();
    } catch (err) {
      setLoginError(err.message || 'Invalid password');
    }
  };

  const handleGoalSave = async (dsa, apt) => {
    await updateDailyGoalTarget(dsa, apt);
    await loadDashboard();
  };

  const handleSelectQuestion = (q) => {
    setActiveQuestion(q);
    if (q.category === 'DSA') {
      setActiveTab('dsa');
    } else {
      setActiveTab('aptitude');
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if ((tab === 'dsa' || tab === 'aptitude') && questions.length > 0) {
      const isDsaTab = tab === 'dsa';
      const available = questions.filter(q => isDsaTab ? q.category === 'DSA' : (q.category === 'APTITUDE' || q.category === 'REASONING'));
      
      // Select a random question if none is active or the current one is wrong category
      if (!activeQuestion || (isDsaTab && activeQuestion.category !== 'DSA') || (!isDsaTab && activeQuestion.category === 'DSA')) {
        if (available.length > 0) {
          const randomQ = available[Math.floor(Math.random() * available.length)];
          setActiveQuestion(randomQ);
        } else {
          setActiveQuestion(null);
        }
      }
    }
  };

  const handleNextQuestion = () => {
    const isDsaTab = activeTab === 'dsa';
    const available = questions.filter(q => isDsaTab ? q.category === 'DSA' : (q.category === 'APTITUDE' || q.category === 'REASONING'));
    if (available.length > 0) {
      const randomQ = available[Math.floor(Math.random() * available.length)];
      setActiveQuestion(randomQ);
    }
  };

  const handleSolutionSubmitted = async () => {
    await loadDashboard();
  };

  if (!authChecked) {
    return null;
  }

  if (!authenticated) {
    return (
      <div style={{ maxWidth: '400px', margin: '120px auto', padding: '24px' }} className="glass-panel">
        <h1 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px', color: '#fff' }}>CampusEdge Sign In</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Enter your workspace password to access practice problems and code execution.
        </p>
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Password"
            required
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)', color: '#fff' }}
          />
          {loginError && <div style={{ color: '#f87171', fontSize: '0.85rem' }}>{loginError}</div>}
          <button type="submit" className="btn-primary">Sign In</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 16px' }}>
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        user={user} 
        todayGoal={todayGoal}
        onOpenGoalModal={() => setIsGoalModalOpen(true)} 
      />

      {/* Main Content Area */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
          <i className="fa-solid fa-fire fa-spin" style={{ fontSize: '2.5rem', color: 'var(--primary-orange)', marginBottom: '16px' }}></i>
          <h2>Loading Your Placement Dashboard...</h2>
        </div>
      ) : (
        <>
          {/* TAB 1: MAIN DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div>
              {/* Customizable Streak Dashboard Card */}
              <StreakCard 
                todayGoal={todayGoal} 
                user={user} 
                history={history} 
                onOpenGoalModal={() => setIsGoalModalOpen(true)} 
              />

              {/* AI Recommendation Engine */}
              <Recommendations 
                recommendations={recommendations} 
                onSelectQuestion={handleSelectQuestion} 
              />

              {/* Comprehensive Questions Explorer Repository */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff' }}>
                      Questions Repository (LeetCode + IndiaBIX)
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Practice DSA problems or Aptitude/Reasoning quizzes to meet your daily target
                    </p>
                  </div>

                  {/* Filter Toolbar */}
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input 
                      type="text" 
                      placeholder="Search title, topic, company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        color: '#fff',
                        border: '1px solid var(--border-color)',
                        padding: '8px 14px',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        outline: 'none',
                        minWidth: '220px'
                      }}
                    />

                    <select 
                      value={categoryFilter} 
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.4)',
                        color: '#fff',
                        border: '1px solid var(--border-color)',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '0.85rem'
                      }}
                    >
                      <option value="ALL">All Categories</option>
                      <option value="DSA">DSA Only</option>
                      <option value="APTITUDE">Aptitude Only</option>
                      <option value="REASONING">Reasoning Only</option>
                    </select>

                    <select 
                      value={difficultyFilter} 
                      onChange={(e) => setDifficultyFilter(e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.4)',
                        color: '#fff',
                        border: '1px solid var(--border-color)',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '0.85rem'
                      }}
                    >
                      <option value="ALL">All Difficulties</option>
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                </div>

                {/* Questions Table */}
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '12px' }}>Status</th>
                        <th style={{ padding: '12px' }}>Title</th>
                        <th style={{ padding: '12px' }}>Category</th>
                        <th style={{ padding: '12px' }}>Sub Topic</th>
                        <th style={{ padding: '12px' }}>Difficulty</th>
                        <th style={{ padding: '12px' }}>Companies</th>
                        <th style={{ padding: '12px', textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {questions.map((q) => (
                        <tr key={q.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.2s' }}>
                          <td style={{ padding: '12px' }}>
                            <i className="fa-regular fa-circle" style={{ color: 'var(--text-dim)' }}></i>
                          </td>
                          <td style={{ padding: '12px', fontWeight: '600', color: '#fff' }}>
                            {q.title}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <span className={`tag-badge badge-${q.category.toLowerCase()}`}>{q.category}</span>
                          </td>
                          <td style={{ padding: '12px', color: 'var(--text-muted)' }}>
                            {q.sub_topic}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <span className={`tag-badge badge-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                          </td>
                          <td style={{ padding: '12px', fontSize: '0.78rem', color: 'var(--accent-gold)' }}>
                            {q.company_tags}
                          </td>
                          <td style={{ padding: '12px', textAlign: 'right' }}>
                            <button
                              onClick={() => handleSelectQuestion(q)}
                              className="btn-secondary"
                              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            >
                              Solve <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.7rem' }}></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: DSA SANDBOX */}
          {activeTab === 'dsa' && (
            <DsaEditor 
              question={activeQuestion} 
              onSolutionSubmitted={handleSolutionSubmitted} 
              onNext={handleNextQuestion}
            />
          )}

          {/* TAB 3: APTITUDE & REASONING */}
          {activeTab === 'aptitude' && (
            <AptitudeQuiz 
              question={activeQuestion} 
              onSolutionSubmitted={handleSolutionSubmitted} 
              onNext={handleNextQuestion}
            />
          )}

          {/* TAB 4: PERFORMANCE ANALYTICS */}
          {activeTab === 'analytics' && (
            <AnalyticsView stats={{ topicStats, companyReadiness }} user={user} />
          )}
        </>
      )}

      {/* Goal Customization Modal */}
      <GoalModal 
        isOpen={isGoalModalOpen} 
        onClose={() => setIsGoalModalOpen(false)} 
        currentGoal={todayGoal} 
        onSave={handleGoalSave} 
      />

    </div>
  );
}
