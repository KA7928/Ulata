import React, { useState } from 'react';
import { Percent, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PercentageCalculator = () => {
  const navigate = useNavigate();
  const [num, setNum] = useState(0);
  const [perc, setPerc] = useState(0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Percent size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>PERCENTAGE</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
          <div>
            <label style={{ color: 'var(--text-muted)', display: 'block' }}>WHAT IS</label>
            <input type="number" value={perc} onChange={e => setPerc(e.target.value)} className="input-field" style={{ textAlign: 'center' }} />
            <label style={{ color: 'var(--text-muted)', display: 'block', marginTop: '10px' }}>PERCENT OF</label>
            <input type="number" value={num} onChange={e => setNum(e.target.value)} className="input-field" style={{ textAlign: 'center' }} />
          </div>
          <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px', fontSize: '3rem', color: '#fff', fontWeight: 900 }}>{(num * perc / 100).toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

export default PercentageCalculator;
