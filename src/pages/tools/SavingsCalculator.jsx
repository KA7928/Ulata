import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SavingsCalculator = () => {
  const navigate = useNavigate();
  const [p, setP] = useState(5000);
  const [r, setR] = useState(7);
  const [t, setT] = useState(10);

  const calculateSavings = () => {
    const amount = p * Math.pow((1 + (r/100)), t);
    return amount.toFixed(2);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <TrendingUp size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>SAVINGS CALC</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>INITIAL DEPOSIT ($)</label><input type="number" value={p} onChange={e => setP(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>ANNUAL YIELD (%)</label><input type="number" value={r} onChange={e => setR(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TIME (YEARS)</label><input type="number" value={t} onChange={e => setT(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ marginTop: '40px', padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
          <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>FUTURE MAGNITUDE</div>
          <div style={{ fontSize: '3rem', color: '#fff', fontWeight: 900 }}>${calculateSavings()}</div>
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;
