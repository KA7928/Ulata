import React, { useState } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PowerConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>POWER SYNC</h1>
        <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.5rem', fontWeight: 900 }}>{val} <span style={{ fontSize: '0.8rem' }}>W</span></div>
            <div style={{ color: 'var(--text-muted)' }}>WATTS</div>
          </div>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.5rem', fontWeight: 900 }}>{(val * 0.00134).toFixed(4)} <span style={{ fontSize: '0.8rem' }}>HP</span></div>
            <div style={{ color: 'var(--text-muted)' }}>HORSEPOWER</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerConverter;
