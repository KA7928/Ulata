import React, { useState } from 'react';
import { Flame, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CalorieDeficit = () => {
  const navigate = useNavigate();
  const [m, setM] = useState(2500);
  const [e, setE] = useState(2000);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>CALORIE DEFICIT</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>MAINTENANCE</label><input type="number" value={m} onChange={e => setM(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>CONSUMED</label><input type="number" value={e} onChange={e => setE(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{m - e}</div>
        <p style={{ color: 'var(--text-muted)' }}>NET DAILY ENERGY DEPLETION</p>
      </div>
    </div>
  );
};

export default CalorieDeficit;
