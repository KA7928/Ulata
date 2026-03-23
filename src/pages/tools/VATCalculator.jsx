import React, { useState } from 'react';
import { Percent, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VATCalculator = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(100);
  const [v, setV] = useState(20);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>VAT SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>BASE PRICE</label><input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>VAT %</label><input type="number" value={v} onChange={e => setV(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${(parseFloat(val) * (1 + v/100)).toFixed(2)}</div>
        <p style={{ color: 'var(--text-muted)' }}>TOTAL FISCAL TRANSACTION MAGNITUDE</p>
      </div>
    </div>
  );
};

export default VATCalculator;
