import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WeekNumber = () => {
  const navigate = useNavigate();
  const [d, setD] = useState(new Date().toISOString().substring(0, 10));

  const getWeek = () => {
    const cur = new Date(d);
    const start = new Date(cur.getFullYear(), 0, 1);
    const diff = cur - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.ceil(((diff / oneDay) + start.getDay() + 1) / 7);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>WEEK NUMBER</h1>
        <input type="date" value={d} onChange={e => setD(e.target.value)} className="input-field" style={{ marginBottom: '30px' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '8rem', fontWeight: 900 }}>{getWeek()}</div>
        <p style={{ color: 'var(--text-muted)' }}>ISO-COMPLIANT CHRONO INDEX</p>
      </div>
    </div>
  );
};

export default WeekNumber;
