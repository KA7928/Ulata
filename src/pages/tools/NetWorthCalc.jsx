import React, { useState } from 'react';
import { Wallet, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NetWorthCalc = () => {
  const navigate = useNavigate();
  const [a, setA] = useState(100000);
  const [l, setL] = useState(30000);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>NET WORTH</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>ASSETS</label><input type="number" value={a} onChange={e => setA(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>LIABILITIES</label><input type="number" value={l} onChange={e => setL(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${a - l}</div>
        <p style={{ color: 'var(--text-muted)' }}>GLOBAL FISCAL MAGNITUDE</p>
      </div>
    </div>
  );
};

export default NetWorthCalc;
