import React, { useState } from 'react';
import { CalendarDays, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DateDifference = () => {
  const navigate = useNavigate();
  const [d1, setD1] = useState('');
  const [d2, setD2] = useState('');

  const diff = () => {
    if (!d1 || !d2) return 0;
    const time = Math.abs(new Date(d2) - new Date(d1));
    return Math.ceil(time / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <CalendarDays size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>DATE DIFF</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="date" value={d1} onChange={e => setD1(e.target.value)} className="input-field" />
          <input type="date" value={d2} onChange={e => setD2(e.target.value)} className="input-field" />
        </div>
        <div style={{ padding: '40px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
          <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>TEMPORAL SEPARATION</div>
          <div style={{ fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{diff()} <span style={{ fontSize: '1.5rem' }}>DAYS</span></div>
        </div>
      </div>
    </div>
  );
};

export default DateDifference;
