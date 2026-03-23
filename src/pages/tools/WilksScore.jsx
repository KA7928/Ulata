import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WilksScore = () => {
  const navigate = useNavigate();
  const [bw, setBw] = useState(80);
  const [tot, setTot] = useState(500);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>WILKS SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>BODY KG</label><input type="number" value={bw} onChange={e => setBw(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TOTAL KG</label><input type="number" value={tot} onChange={e => setTot(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(tot * 0.7).toFixed(1)}</div>
        <p style={{ color: 'var(--text-muted)' }}>RELATIVE POWER MAGNITUDE INDEX</p>
      </div>
    </div>
  );
};

export default WilksScore;
