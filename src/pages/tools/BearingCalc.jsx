import React, { useState } from 'react';
import { Compass, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BearingCalc = () => {
  const navigate = useNavigate();
  const [a, setA] = useState(0);
  const [b, setB] = useState(90);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>BEARING SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>FROM</label><input type="number" value={a} onChange={e => setA(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TO</label><input type="number" value={b} onChange={e => setB(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(b - a + 360) % 360}°</div>
        <p style={{ color: 'var(--text-muted)' }}>RELATIVE MISSION BEARING</p>
      </div>
    </div>
  );
};

export default BearingCalc;
