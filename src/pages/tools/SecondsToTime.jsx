import React, { useState } from 'react';
import { Clock, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SecondsToTime = () => {
  const navigate = useNavigate();
  const [sec, setSec] = useState(3600);

  const getTime = () => {
    const s = Number(sec);
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${h}:${m}:${ss}`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>SEC TO TIME</h1>
        <input type="number" value={sec} onChange={e => setSec(e.target.value)} className="input-field" style={{ marginBottom: '40px', fontSize: '2rem', textAlign: 'center' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '7rem', fontWeight: 900, fontFamily: 'monospace' }}>{getTime()}</div>
      </div>
    </div>
  );
};

export default SecondsToTime;
