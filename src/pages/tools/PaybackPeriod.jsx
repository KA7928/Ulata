import React, { useState } from 'react';
import { Timer, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PaybackPeriod = () => {
  const navigate = useNavigate();
  const [cost, setCost] = useState(5000);
  const [cash, setCash] = useState(1000);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>PAYBACK SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>INITIAL COST</label><input type="number" value={cost} onChange={e => setCost(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>ANNUAL CASH</label><input type="number" value={cash} onChange={e => setCash(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(cost / cash).toFixed(1)}</div>
        <p style={{ color: 'var(--text-muted)' }}>YEARS TO CAPITAL RECOVERY</p>
      </div>
    </div>
  );
};

export default PaybackPeriod;
