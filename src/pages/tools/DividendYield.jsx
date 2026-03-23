import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DividendYield = () => {
  const navigate = useNavigate();
  const [div, setDiv] = useState(5);
  const [pri, setPri] = useState(100);

  const yieldPct = ((div / pri) * 100).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>DIVIDEND YIELD</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>ANNUAL DIV</label><input type="number" value={div} onChange={e => setDiv(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>STOCK PRICE</label><input type="number" value={pri} onChange={e => setPri(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{yieldPct}%</div>
        <p style={{ color: 'var(--text-muted)' }}>ANNUAL PASSIVE YIELD PROTOCOL</p>
      </div>
    </div>
  );
};

export default DividendYield;
