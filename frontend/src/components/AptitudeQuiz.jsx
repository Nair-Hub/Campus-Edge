import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Calculator, Check, Loader2, SkipForward, X } from 'lucide-react';
import { submitQuestionSolution } from '../services/api';

export default function AptitudeQuiz({ question, onSolutionSubmitted, onNext }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setSelectedOption(null);
    setResult(null);
    setErrorMsg('');
  }, [question?.id]);

  if (!question) {
    return (
      <div className="panel" style={{ padding: '40px', textAlign: 'center' }}>
        <Calculator size={28} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '6px' }}>
          No Question Selected
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Pick an aptitude or reasoning question from the repository or load one below.
        </p>
        <button type="button" onClick={onNext} className="btn btn-primary">
          Load Question
        </button>
      </div>
    );
  }

  const options = Array.isArray(question.options) ? question.options : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedOption === null) {
      setErrorMsg('Select an option before submitting.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await submitQuestionSolution(question.id, null, selectedOption);
      if (res.success) {
        setResult(res.data);
        if (onSolutionSubmitted) onSolutionSubmitted(res.data);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit answer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="panel" style={{ padding: 'var(--space-6)', maxWidth: '820px', margin: '0 auto' }}>
      <div className="panel-header" style={{ marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <span className="badge">{question.category}</span>
          <span className={`badge badge-${(question.difficulty || 'easy').toLowerCase()}`}>
            {question.difficulty}
          </span>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {question.sub_topic}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onNext) onNext();
          }}
          className="btn btn-secondary btn-sm"
        >
          <SkipForward size={13} />
          <span>Next</span>
        </button>
      </div>

      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: 'var(--space-3)' }}>
        {question.title}
      </h2>

      <div
        style={{
          background: 'var(--bg-subtle)',
          padding: 'var(--space-4)',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border)',
          fontSize: '14px',
          lineHeight: '1.6',
          marginBottom: 'var(--space-5)',
          whiteSpace: 'pre-wrap',
        }}
      >
        {question.description}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          {options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            let borderColor = isSelected ? 'var(--accent)' : 'var(--border)';
            let bgColor = isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)';

            if (result) {
              if (idx === question.correct_option_index) {
                borderColor = 'var(--success)';
                bgColor = 'var(--success-soft)';
              } else if (isSelected && !result.isCorrect) {
                borderColor = 'var(--danger)';
                bgColor = 'var(--danger-soft)';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={Boolean(result)}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedOption(idx);
                  setErrorMsg('');
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: bgColor,
                  border: `1px solid ${borderColor}`,
                  borderRadius: 'var(--radius)',
                  padding: '12px 14px',
                  cursor: result ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                }}
              >
                <span
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: 'var(--radius)',
                    border: `1px solid ${borderColor}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '600',
                    fontSize: '12px',
                    flexShrink: 0,
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span style={{ fontSize: '14px' }}>{opt}</span>
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div className="alert alert-error" role="alert" style={{ marginBottom: 'var(--space-4)' }}>
            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {!result ? (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              disabled={selectedOption === null || submitting}
              className="btn btn-primary"
            >
              {submitting ? (
                <>
                  <Loader2 size={14} className="spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Submit Answer</span>
              )}
            </button>
          </div>
        ) : (
          <div
            style={{
              background: 'var(--bg-subtle)',
              border: `1px solid ${result.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
              borderRadius: 'var(--radius)',
              padding: 'var(--space-4)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: result.isCorrect ? 'var(--success)' : 'var(--danger)', marginBottom: 'var(--space-3)' }}>
              {result.isCorrect ? <Check size={16} /> : <X size={16} />}
              <span>{result.isCorrect ? 'Correct Answer' : 'Incorrect Answer'}</span>
            </div>

            {result.streakIncremented && (
              <div className="alert alert-success" style={{ marginBottom: 'var(--space-3)' }}>
                <span>Daily goal complete. Streak increased to {result.currentStreak} days.</span>
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-3)' }}>
              <h3 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>
                Explanation
              </h3>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap', marginBottom: 'var(--space-4)' }}>
                {question.solution_explanation}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => onNext && onNext()}
                  className="btn btn-primary btn-sm"
                >
                  <span>Next Question</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}
