import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ROICalculator = () => {
  const navigate = useNavigate();
  const [inv, setInv] = useState(1000);
  const [ret, setRet] = useState(1500);

  const roi = (((ret - inv) / inv) * 100).toFixed(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>ROI SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>INVESTED</label><input type="number" value={inv} onChange={e => setInv(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>RETURN</label><input type="number" value={ret} onChange={e => setRet(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{roi}%</div>
        <p style={{ color: 'var(--text-muted)' }}>YIELD EFFICIENCY PERCENTAGE</p>
      </div>
    </div>
  );
};

export default ROICalculator;
