import React, { useState } from 'react';
import { Timer, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PaceCalculator = () => {
  const navigate = useNavigate();
  const [dis, setDis] = useState(5);
  const [min, setMin] = useState(25);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>PACE SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>DIST (KM)</label><input type="number" value={dis} onChange={e => setDis(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TIME (MIN)</label><input type="number" value={min} onChange={e => setMin(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(min / dis).toFixed(2)}</div>
        <p style={{ color: 'var(--text-muted)' }}>MINUTES PER KILOMETER</p>
      </div>
    </div>
  );
};

export default PaceCalculator;
