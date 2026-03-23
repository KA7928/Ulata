import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CountdownDays = () => {
  const navigate = useNavigate();
  const [d, setD] = useState(new Date().toISOString().substring(0, 10));

  const diff = () => {
    const t = new Date(d);
    const n = new Date();
    const s = Math.ceil((t - n) / (1000 * 60 * 60 * 24));
    return s > 0 ? s : 0;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>DAY COUNTDOWN</h1>
        <input type="date" value={d} onChange={e => setD(e.target.value)} className="input-field" style={{ marginBottom: '40px' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '8rem', fontWeight: 900 }}>{diff()}</div>
        <p style={{ color: 'var(--text-muted)' }}>DAYS UNTIL TARGET MARKER</p>
      </div>
    </div>
  );
};

export default CountdownDays;
