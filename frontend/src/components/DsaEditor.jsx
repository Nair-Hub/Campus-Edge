import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Code2,
  Loader2,
  Play,
  RotateCcw,
  SkipForward,
  X,
} from 'lucide-react';
import CodeEditor from './CodeEditor';
import { submitQuestionSolution } from '../services/api';

const LANGUAGES = [
  { id: 'python', label: 'Python 3' },
  { id: 'javascript', label: 'JavaScript (Node.js)' },
  { id: 'java', label: 'Java 17' },
  { id: 'cpp', label: 'C++ 17' },
  { id: 'c', label: 'C 11' },
];

function getStarterCode(question, language) {
  if (!question) return '';
  if (language === 'python') return question.starter_code_py || '';
  if (language === 'javascript') return question.starter_code_js || '';
  if (language === 'java') return question.starter_code_java || '';
  if (language === 'cpp') return question.starter_code_cpp || '';
  return question.starter_code_c || '';
}

export default function DsaEditor({ question, onSolutionSubmitted, onNext, theme }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [executing, setExecuting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeLeftTab, setActiveLeftTab] = useState('description');

  useEffect(() => {
    if (question) {
      setCode(getStarterCode(question, language));
      setResult(null);
      setErrorMsg('');
    }
  }, [question?.id, language]);

  if (!question) {
    return (
      <div className="panel" style={{ padding: '40px', textAlign: 'center' }}>
        <Code2 size={28} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '6px' }}>
          No DSA Problem Selected
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Choose a problem from the repository or load one to start coding.
        </p>
        <button type="button" onClick={onNext} className="btn btn-primary">
          Load Problem
        </button>
      </div>
    );
  }

  const handleReset = () => {
    setCode(getStarterCode(question, language));
    setResult(null);
    setErrorMsg('');
  };

  const handleRunCode = async () => {
    if (!code.trim()) {
      setErrorMsg('Please enter code before running tests.');
      return;
    }

    setExecuting(true);
    setErrorMsg('');
    try {
      const res = await submitQuestionSolution(question.id, code, null, language);
      if (res.success) {
        setResult(res.data);
        if (onSolutionSubmitted) onSolutionSubmitted(res.data);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Execution request failed.');
    } finally {
      setExecuting(false);
    }
  };

  const testCases = Array.isArray(question.test_cases) ? question.test_cases : [];
  const totalCount = question.totalTestCases || testCases.length;

  return (
    <div className="dsa-layout">
      <section className="panel" style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header" style={{ marginBottom: 'var(--space-4)', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span className={`badge badge-${(question.difficulty || 'easy').toLowerCase()}`}>
                {question.difficulty}
              </span>
              <span className="badge">{question.sub_topic}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {question.points} pts
              </span>
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: '600' }}>{question.title}</h2>
            {question.company_tags && (
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                Companies: {question.company_tags}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setResult(null);
              setErrorMsg('');
              if (onNext) onNext();
            }}
            className="btn btn-secondary btn-sm"
          >
            <SkipForward size={13} />
            <span>Next</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Problem details"
          style={{
            display: 'flex',
            gap: 'var(--space-3)',
            borderBottom: '1px solid var(--border)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeLeftTab === 'description'}
            onClick={() => setActiveLeftTab('description')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeLeftTab === 'description' ? '2px solid var(--accent)' : '2px solid transparent',
              paddingBottom: '8px',
              color: activeLeftTab === 'description' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Description
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLeftTab === 'testcases'}
            onClick={() => setActiveLeftTab('testcases')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeLeftTab === 'testcases' ? '2px solid var(--accent)' : '2px solid transparent',
              paddingBottom: '8px',
              color: activeLeftTab === 'testcases' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Sample Tests ({testCases.length} of {totalCount})
          </button>
        </div>

        {activeLeftTab === 'description' ? (
          <div style={{ flex: 1, overflowY: 'auto', fontSize: '13px', lineHeight: '1.65', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
            {question.description}
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {testCases.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No sample test cases available.</p>
            ) : (
              testCases.map((tc, i) => (
                <div
                  key={i}
                  className="mono"
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius)',
                    fontSize: '12px',
                  }}
                >
                  <div style={{ color: 'var(--text-muted)', marginBottom: '6px' }}>Sample Case {i + 1}</div>
                  <div style={{ marginBottom: '6px' }}>
                    <div style={{ color: 'var(--text-muted)' }}>Input:</div>
                    <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--text-primary)' }}>{tc.input}</pre>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Expected Output:</div>
                    <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--success)' }}>{tc.output}</pre>
                  </div>
                </div>
              ))
            )}
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {totalCount - testCases.length} hidden edge-case test(s) run on submission.
            </p>
          </div>
        )}
      </section>

      <section className="panel" style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        <div className="panel-header">
          <label htmlFor="language-select" style={{ fontWeight: '600', fontSize: '13px' }}>
            Solution Code (stdin / stdout)
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="select"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary btn-sm"
              title="Reset to starter code"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <CodeEditor
          value={code}
          onChange={setCode}
          language={language}
          theme={theme}
        />

        {errorMsg && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="panel-header">
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Limits: 5s timeout per test | 64 KB output cap
          </span>

          <button
            type="button"
            onClick={handleRunCode}
            disabled={executing}
            className="btn btn-primary"
          >
            {executing ? (
              <>
                <Loader2 size={14} className="spin" />
                <span>Running Tests...</span>
              </>
            ) : (
              <>
                <Play size={14} />
                <span>Run &amp; Submit</span>
              </>
            )}
          </button>
        </div>

        {result && (
          <div
            style={{
              background: 'var(--bg-subtle)',
              border: `1px solid ${result.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
              borderRadius: 'var(--radius)',
              padding: 'var(--space-4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600', color: result.isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                {result.isCorrect ? <Check size={16} /> : <X size={16} />}
                <span>{result.isCorrect ? 'Accepted - All Tests Passed' : 'Failed'}</span>
              </div>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {result.totalRuntimeMs || 0} ms total
              </span>
            </div>

            {result.compileError && (
              <pre
                className="mono"
                style={{
                  background: 'var(--danger-soft)',
                  color: 'var(--danger)',
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius)',
                  fontSize: '12px',
                  whiteSpace: 'pre-wrap',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {result.compileError}
              </pre>
            )}

            {Array.isArray(result.results) && result.results.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {result.results.map((tc) => (
                  <div
                    key={tc.index}
                    className="mono"
                    style={{
                      padding: '8px 10px',
                      borderRadius: 'var(--radius)',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border)',
                      fontSize: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: tc.passed ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                        {tc.passed ? 'PASS' : 'FAIL'} Test {tc.index} {tc.hidden ? '(Hidden)' : ''}
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>{tc.runtimeMs} ms</span>
                    </div>
                    {!tc.passed && tc.error && (
                      <div style={{ color: 'var(--danger)', marginTop: '4px' }}>{tc.error}</div>
                    )}
                    {!tc.passed && !tc.hidden && tc.actualOutput !== undefined && (
                      <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                        Expected: {tc.expectedOutput} | Actual: {tc.actualOutput || '(empty)'}
                      </div>
                    )}
                    {tc.stderr && (
                      <pre style={{ color: 'var(--danger)', marginTop: '4px', whiteSpace: 'pre-wrap' }}>
                        {tc.stderr}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}

            {result.streakIncremented && (
              <div className="alert alert-success" style={{ marginTop: 'var(--space-3)' }}>
                <span>Daily goal complete. Streak increased to {result.currentStreak} days.</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-3)' }}>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setErrorMsg('');
                  if (onNext) onNext();
                }}
                className="btn btn-primary btn-sm"
              >
                <span>Next Problem</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
