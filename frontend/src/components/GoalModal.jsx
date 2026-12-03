import React, { useState } from 'react';

export default function GoalModal({ isOpen, onClose, currentGoal, onSave }) {
  const [dsaCount, setDsaCount] = useState(currentGoal?.targetDsa || 2);
  const [aptCount, setAptCount] = useState(currentGoal?.targetAptitude || 5);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(dsaCount, aptCount);
    setLoading(false);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel glass-panel-glow" style={{ width: '100%', maxWidth: '480px', padding: '28px', borderRadius: '20px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #ff6b00, #ff3d00)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <i className="fa-solid fa-sliders" style={{ color: '#fff' }}></i>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff' }}>
              Customize Daily Target
            </h3>
          </div>
          <button 
            onClick={onClose} 
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Set your custom daily placement prep targets. Your daily streak increments <strong>only</strong> when both targets are completed.
        </p>

        <form onSubmit={handleSubmit}>
          
          {/* 1. DSA Target Slider */}
          <div style={{ marginBottom: '24px', background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ fontWeight: '600', fontSize: '0.92rem', color: 'var(--dsa-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-code"></i> Daily DSA Questions Target
              </label>
              <span style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', background: 'rgba(58, 134, 255, 0.2)', padding: '2px 10px', borderRadius: '8px' }}>
                {dsaCount} Qs
              </span>
            </div>
            <input 
              type="range"
              min="1"
              max="10"
              value={dsaCount}
              onChange={(e) => setDsaCount(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--dsa-color)', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '4px' }}>
              <span>1 Light</span>
              <span>5 Balanced</span>
              <span>10 Hardcore</span>
            </div>
          </div>

          {/* 2. Aptitude Target Slider */}
          <div style={{ marginBottom: '24px', background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ fontWeight: '600', fontSize: '0.92rem', color: 'var(--aptitude-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-calculator"></i> Daily Aptitude & Reasoning Target
              </label>
              <span style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', background: 'rgba(0, 245, 212, 0.2)', padding: '2px 10px', borderRadius: '8px' }}>
                {aptCount} Qs
              </span>
            </div>
            <input 
              type="range"
              min="2"
              max="20"
              step="1"
              value={aptCount}
              onChange={(e) => setAptCount(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--aptitude-color)', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '4px' }}>
              <span>2 Quick</span>
              <span>10 Moderate</span>
              <span>20 Intensive</span>
            </div>
          </div>

          {/* Summary Box */}
          <div style={{
            background: 'rgba(255,107,0,0.08)',
            border: '1px dashed rgba(255,107,0,0.3)',
            borderRadius: '12px',
            padding: '12px 16px',
            marginBottom: '24px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Today's Total Combined Target</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--primary-orange)', marginTop: '2px' }}>
              {dsaCount} DSA Problems + {aptCount} Aptitude Questions
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : 'Save & Update Goal'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
