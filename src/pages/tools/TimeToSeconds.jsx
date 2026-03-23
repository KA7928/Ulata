import React, { useState } from 'react';
import { Clock, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TimeToSeconds = () => {
  const navigate = useNavigate();
  const [h, setH] = useState(0);
  const [m, setM] = useState(1);
  const [s, setS] = useState(0);

  const total = (Number(h) * 3600) + (Number(m) * 60) + Number(s);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>TIME TO SEC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>H</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>M</label><input type="number" value={m} onChange={e => setM(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>S</label><input type="number" value={s} onChange={e => setS(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ fontSize: '6rem', color: '#fff', fontWeight: 900 }}>{total} <span style={{ fontSize: '1.5rem', color: 'var(--primary-red)' }}>SEC</span></div>
      </div>
    </div>
  );
};

export default TimeToSeconds;
