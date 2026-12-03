import React, { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';

export default function GoalModal({ isOpen, onClose, currentGoal, onSave }) {
  const [dsaCount, setDsaCount] = useState(currentGoal?.targetDsa || 2);
  const [aptCount, setAptCount] = useState(currentGoal?.targetAptitude || 5);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDsaCount(currentGoal?.targetDsa || 2);
      setAptCount(currentGoal?.targetAptitude || 5);
      setErrorMsg('');
    }
  }, [isOpen, currentGoal?.targetDsa, currentGoal?.targetAptitude]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dsa = Number(dsaCount);
    const apt = Number(aptCount);
    if (!Number.isInteger(dsa) || dsa < 1 || dsa > 20) {
      setErrorMsg('DSA target must be a whole number between 1 and 20.');
      return;
    }
    if (!Number.isInteger(apt) || apt < 1 || apt > 50) {
      setErrorMsg('Aptitude target must be a whole number between 1 and 50.');
      return;
    }

    setSaving(true);
    setErrorMsg('');
    try {
      await onSave(dsa, apt);
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Could not update daily targets.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="goal-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 'var(--space-4)',
      }}
    >
      <div className="panel" style={{ width: '100%', maxWidth: '440px', padding: 'var(--space-5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
          <h3 id="goal-modal-title" style={{ fontSize: '16px', fontWeight: '600' }}>
            Edit Daily Targets
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="btn btn-ghost btn-sm"
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
          Your daily streak increments when both targets are completed within the IST calendar day.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label htmlFor="dsa-target-input" style={{ fontWeight: '500', fontSize: '13px' }}>
                Daily DSA Target (1-20)
              </label>
              <span className="badge">{dsaCount}</span>
            </div>
            <input
              id="dsa-target-input"
              type="range"
              min="1"
              max="20"
              value={dsaCount}
              onChange={(e) => setDsaCount(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label htmlFor="apt-target-input" style={{ fontWeight: '500', fontSize: '13px' }}>
                Daily Aptitude &amp; Reasoning Target (1-50)
              </label>
              <span className="badge">{aptCount}</span>
            </div>
            <input
              id="apt-target-input"
              type="range"
              min="1"
              max="50"
              value={aptCount}
              onChange={(e) => setAptCount(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
          </div>

          {errorMsg && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? 'Saving...' : 'Save Targets'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
