import React, { useState } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OneRepMax = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(100);
  const [r, setR] = useState(5);

  const orm = (w * (1 + r / 30)).toFixed(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>ONE-REP MAX</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>REPS</label><input type="number" value={r} onChange={e => setR(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{orm}</div>
        <p style={{ color: 'var(--text-muted)' }}>TERMINAL STRENGTH MAGNITUDE</p>
      </div>
    </div>
  );
};

export default OneRepMax;
