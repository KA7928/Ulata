import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SlopeCalculator = () => {
  const navigate = useNavigate();
  const [y2, setY2] = useState(10);
  const [y1, setY1] = useState(2);
  const [x2, setX2] = useState(5);
  const [x1, setX1] = useState(1);

  const m = ((y2 - y1) / (x2 - x1)).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SLOPE SYNC</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
          <input type="number" value={y2} onChange={e => setY2(e.target.value)} className="input-field" placeholder="Y2" />
          <input type="number" value={y1} onChange={e => setY1(e.target.value)} className="input-field" placeholder="Y1" />
          <input type="number" value={x2} onChange={e => setX2(e.target.value)} className="input-field" placeholder="X2" />
          <input type="number" value={x1} onChange={e => setX1(e.target.value)} className="input-field" placeholder="X1" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>m = {m}</div>
        <p style={{ color: 'var(--text-muted)' }}>LINEAR GRADIENT MAGNITUDE</p>
      </div>
    </div>
  );
};

export default SlopeCalculator;
