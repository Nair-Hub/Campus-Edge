import React, { useState } from 'react';
import { submitQuestionSolution } from '../services/api';

export default function AptitudeQuiz({ question, onSolutionSubmitted, onNext }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  if (!question) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <i className="fa-solid fa-calculator" style={{ fontSize: '3rem', marginBottom: '16px', color: 'var(--aptitude-color)' }}></i>
        <h2>Select an Aptitude or Reasoning Question to Practice</h2>
        <button onClick={onNext} className="btn-primary" style={{ marginTop: '20px' }}>Load Random Question</button>
      </div>
    );
  }

  const options = Array.isArray(question.options) ? question.options : [];

  const handleSubmit = async () => {
    if (selectedOption === null) return;
    setSubmitting(true);
    try {
      const res = await submitQuestionSolution(question.id, null, selectedOption);
      if (res.success) {
        setResult(res.data);
        if (onSolutionSubmitted) onSolutionSubmitted(res.data);
      }
    } catch (err) {
      setResult({ isCorrect: false, explanation: err.message });
    }
    setSubmitting(false);
  };

  return (
    <div className="glass-panel" style={{ padding: '32px', maxWidth: '840px', margin: '0 auto' }}>
      
      {/* Quiz Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className={`tag-badge badge-${question.category.toLowerCase()}`}>{question.category}</span>
          <span style={{ fontWeight: '600', color: 'var(--text-muted)', fontSize: '0.88rem' }}>• {question.sub_topic}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className={`tag-badge badge-${question.difficulty.toLowerCase()}`}>{question.difficulty}</span>
          <button onClick={() => { setSelectedOption(null); setResult(null); onNext && onNext(); }} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
             Skip 
          </button>
        </div>
      </div>

      {/* Question Title & Problem Statement */}
      <h2 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#fff', marginBottom: '16px', lineHeight: '1.5' }}>
        {question.title}
      </h2>

      <div style={{
        background: 'rgba(0,0,0,0.3)',
        padding: '20px',
        borderRadius: '14px',
        border: '1px solid var(--border-color)',
        fontSize: '1rem',
        lineHeight: '1.6',
        color: '#e2e8f0',
        marginBottom: '24px',
        whiteSpace: 'pre-wrap'
      }}>
        {question.description}
      </div>

      {/* MCQ Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
        {options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let optBg = 'rgba(255,255,255,0.03)';
          let optBorder = 'var(--border-color)';

          if (isSelected) {
            optBg = 'rgba(0, 245, 212, 0.12)';
            optBorder = 'var(--accent-cyan)';
          }

          if (result) {
            if (idx === question.correct_option_index) {
              optBg = 'rgba(34, 197, 94, 0.2)';
              optBorder = '#4ade80';
            } else if (isSelected && !result.isCorrect) {
              optBg = 'rgba(239, 68, 68, 0.2)';
              optBorder = '#f87171';
            }
          }

          return (
            <div
              key={idx}
              onClick={() => !result && setSelectedOption(idx)}
              style={{
                background: optBg,
                border: `1px solid ${optBorder}`,
                borderRadius: '12px',
                padding: '16px 20px',
                cursor: result ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                transition: 'all 0.2s'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: `2px solid ${isSelected ? 'var(--accent-cyan)' : 'var(--border-color)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '0.85rem',
                color: isSelected ? 'var(--accent-cyan)' : 'var(--text-muted)'
              }}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span style={{ fontSize: '0.98rem', fontWeight: '500', color: '#fff' }}>{opt}</span>
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!result ? (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handleSubmit}
            disabled={selectedOption === null || submitting}
            className="btn-primary"
            style={{ padding: '12px 28px', fontSize: '1rem' }}
          >
            {submitting ? 'Verifying Answer...' : 'Submit Answer'}
          </button>
        </div>
      ) : (
        /* Instant Feedback & Step-by-Step Explanation Drawer */
        <div style={{
          background: result.isCorrect ? 'rgba(34, 197, 94, 0.08)' : 'rgba(239, 68, 68, 0.08)',
          border: `1px solid ${result.isCorrect ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
          borderRadius: '14px',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '1.4rem' }}>{result.isCorrect ? '🎉' : '❌'}</span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: result.isCorrect ? '#4ade80' : '#f87171' }}>
              {result.isCorrect ? 'Correct Answer!' : 'Incorrect Answer'}
            </h3>
          </div>

          {result.streakIncremented && (
            <div style={{ background: 'rgba(255,107,0,0.2)', border: '1px solid var(--primary-orange)', padding: '10px 14px', borderRadius: '10px', color: '#fff', fontWeight: '700', marginBottom: '16px' }}>
              🔥 STREAK INCREASED! You reached {result.currentStreak} Days streak!
            </div>
          )}

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--accent-gold)', marginBottom: '8px' }}>
              💡 Step-by-Step Solution Breakdown (IndiaBIX Standard):
            </h4>
            <div style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: '1.6', whiteSpace: 'pre-wrap', marginBottom: '20px' }}>
              {question.solution_explanation}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => { setSelectedOption(null); setResult(null); onNext && onNext(); }} 
                className="btn-primary" 
                style={{ padding: '10px 20px', fontSize: '0.95rem' }}
              >
                Next Question <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
