import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DaysInMonth = () => {
  const navigate = useNavigate();
  const [m, setM] = useState(new Date().getMonth());
  const [y, setY] = useState(new Date().getFullYear());

  const getDays = () => new Date(y, Number(m) + 1, 0).getDate();

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>MONTH DAYS</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
           <select value={m} onChange={e => setM(e.target.value)} className="input-field">{['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].map((n, i) => <option key={i} value={i}>{n}</option>)}</select>
           <input type="number" value={y} onChange={e => setY(e.target.value)} className="input-field" style={{ width: '120px' }} />
        </div>
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', fontSize: '6rem', color: '#fff', fontWeight: 900 }}>{getDays()} <span style={{ fontSize: '1.5rem', color: 'var(--primary-red)' }}>DAYS</span></div>
      </div>
    </div>
  );
};

export default DaysInMonth;
