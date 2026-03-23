import React, { useState } from 'react';
import { DollarSign, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SmokingCost = () => {
  const navigate = useNavigate();
  const [num, setNum] = useState(10);
  const [pack, setPack] = useState(15);

  const cost = (num / 20 * pack * 365).toFixed(0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>TOXIN COST</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>UNITS / DAY</label><input type="number" value={num} onChange={e => setNum(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>PACK PRICE</label><input type="number" value={pack} onChange={e => setPack(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${cost}</div>
        <p style={{ color: 'var(--text-muted)' }}>ANNUAL FISCAL DEPLETION</p>
      </div>
    </div>
  );
};

export default SmokingCost;
