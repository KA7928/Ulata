import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CompoundGrowth = () => {
  const navigate = useNavigate();
  const [p, setP] = useState(1000);
  const [r, setR] = useState(7);
  const [t, setT] = useState(10);

  const val = (p * Math.pow(1 + r/100, t)).toFixed(0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>COMPOUND SYNC</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
          <input type="number" value={p} onChange={e => setP(e.target.value)} className="input-field" placeholder="PRINCIPAL" title="PRINCIPAL" />
          <input type="number" value={r} onChange={e => setR(e.target.value)} className="input-field" placeholder="RATE %" title="RATE %" />
          <input type="number" value={t} onChange={e => setT(e.target.value)} className="input-field" placeholder="YEARS" title="YEARS" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${val}</div>
        <p style={{ color: 'var(--text-muted)' }}>TERMINAL CAPITAL MAGNITUDE</p>
      </div>
    </div>
  );
};

export default CompoundGrowth;
