import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MacroCalculator = () => {
  const navigate = useNavigate();
  const [cal, setCal] = useState(2000);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>MACRO SYNC</h1>
        <input type="number" value={cal} onChange={e => setCal(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(cal * 0.4 / 4).toFixed(0)}g</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>PRO (40%)</div>
          </div>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(cal * 0.3 / 4).toFixed(0)}g</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>CARB (30%)</div>
          </div>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(cal * 0.3 / 9).toFixed(0)}g</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>FAT (30%)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MacroCalculator;
