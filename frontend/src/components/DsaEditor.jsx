import React, { useState, useEffect } from 'react';
import { submitQuestionSolution } from '../services/api';

export default function DsaEditor({ question, onSolutionSubmitted, onNext }) {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [executing, setExecuting] = useState(false);
  const [result, setResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState('description');

  useEffect(() => {
    if (question) {
      if (language === 'python') setCode(question.starter_code_py || 'def solution():\n    pass');
      else if (language === 'javascript') setCode(question.starter_code_js || 'function solution() {\n}');
      else if (language === 'java') setCode(question.starter_code_java || 'class Solution {\n}');
      else if (language === 'cpp') setCode(question.starter_code_cpp || 'vector<int> solution() {\n}');
      else setCode(question.starter_code_c || 'int* solution() {\n}');
      setResult(null);
    }
  }, [question, language]);

  if (!question) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <i className="fa-solid fa-code" style={{ fontSize: '3rem', marginBottom: '16px', color: 'var(--dsa-color)' }}></i>
        <h2>Select a DSA Problem to Start Coding</h2>
        <button onClick={onNext} className="btn-primary" style={{ marginTop: '20px' }}>Load Random Question</button>
      </div>
    );
  }

  const handleRunCode = async () => {
    setExecuting(true);
    try {
      const res = await submitQuestionSolution(question.id, code, null, language);
      if (res.success) {
        setResult(res.data);
        if (onSolutionSubmitted) onSolutionSubmitted(res.data);
      }
    } catch (err) {
      setResult({ isCorrect: false, logs: [`Runtime Error: ${err.message}`] });
    }
    setExecuting(false);
  };

  const testCases = Array.isArray(question.test_cases) ? question.test_cases : [];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', minHeight: '680px' }}>
      
      {/* LEFT PANE: Problem Description & Testcases */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="tag-badge badge-dsa">DSA Problem</span>
              <span className={`tag-badge badge-${question.difficulty.toLowerCase()}`}>{question.difficulty}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>• {question.sub_topic}</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff' }}>{question.title}</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold)' }}>🏢 {question.company_tags}</span>
            <button onClick={() => { setResult(null); onNext && onNext(); }} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
               Skip 
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '16px' }}>
          <button 
            onClick={() => setActiveLeftTab('description')}
            style={{
              background: 'none', border: 'none',
              color: activeLeftTab === 'description' ? 'var(--primary-orange)' : 'var(--text-muted)',
              fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer'
            }}
          >
            Description
          </button>
          <button 
            onClick={() => setActiveLeftTab('testcases')}
            style={{
              background: 'none', border: 'none',
              color: activeLeftTab === 'testcases' ? 'var(--primary-orange)' : 'var(--text-muted)',
              fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer'
            }}
          >
            Test Cases ({testCases.length})
          </button>
        </div>

        {/* Description Body */}
        {activeLeftTab === 'description' ? (
          <div style={{ flex: 1, overflowY: 'auto', fontSize: '0.92rem', lineHeight: '1.6', color: '#cbd5e1', whiteSpace: 'pre-wrap' }}>
            {question.description}
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {testCases.map((tc, i) => (
              <div key={i} style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px', marginBottom: '10px', fontFamily: 'var(--font-mono)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Test Case {i + 1} {tc.hidden ? '(Hidden)' : ''}</div>
                <div style={{ marginTop: '4px' }}>Input: <span style={{ color: 'var(--accent-cyan)' }}>{tc.input}</span></div>
                <div>Expected Output: <span style={{ color: '#4ade80' }}>{tc.output}</span></div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* RIGHT PANE: Code Sandbox & Execution Output */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
        
        {/* Editor Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fa-solid fa-code" style={{ color: 'var(--dsa-color)' }}></i>
            <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>Code Editor</span>
          </div>

          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              background: 'rgba(0,0,0,0.4)',
              color: '#fff',
              border: '1px solid var(--border-color)',
              padding: '6px 12px',
              borderRadius: '8px',
              fontWeight: '600'
            }}
          >
            <option value="python">Python 3 (PyPy / CPython)</option>
            <option value="javascript">JavaScript (Node.js)</option>
            <option value="java">Java 17</option>
            <option value="cpp">C++ 20</option>
            <option value="c">C (GCC 12)</option>
          </select>
        </div>

        {/* Code Input Textarea */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
          style={{
            width: '100%',
            height: '360px',
            background: '#060911',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            lineHeight: '1.5',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            outline: 'none',
            resize: 'none',
            marginBottom: '16px'
          }}
        />

        {/* Action Button & Run Execution */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
            ⚡ Standard Execution Sandbox
          </span>

          <button onClick={handleRunCode} disabled={executing} className="btn-primary" style={{ padding: '10px 22px' }}>
            {executing ? (
              <><i className="fa-solid fa-spinner fa-spin"></i> Running Code...</>
            ) : (
              <><i className="fa-solid fa-play"></i> Run & Submit Code</>
            )}
          </button>
        </div>

        {/* Sandbox Output Log Terminal */}
        {result && (
          <div style={{
            background: result.isCorrect ? 'rgba(34, 197, 94, 0.08)' : 'rgba(239, 68, 68, 0.08)',
            border: `1px solid ${result.isCorrect ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
            borderRadius: '12px',
            padding: '14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem'
          }}>
            <div style={{ fontWeight: '700', color: result.isCorrect ? '#4ade80' : '#f87171', marginBottom: '6px' }}>
              {result.isCorrect ? '✓ Accepted - All Test Cases Passed!' : '✗ Evaluation Failed'}
            </div>

            {result.logs && result.logs.map((log, idx) => (
              <div key={idx} style={{ color: 'var(--text-muted)' }}>{log}</div>
            ))}

            {result.streakIncremented && (
              <div style={{ marginTop: '10px', color: 'var(--primary-orange)', fontWeight: '800', fontSize: '0.95rem' }}>
                🔥 CONGRATULATIONS! Daily streak increased to {result.currentStreak} Days!
              </div>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button 
                onClick={() => { setResult(null); onNext && onNext(); }} 
                className="btn-primary" 
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                Next Question <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
