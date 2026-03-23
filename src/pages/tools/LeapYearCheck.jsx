import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LeapYearCheck = () => {
  const navigate = useNavigate();
  const [y, setY] = useState(new Date().getFullYear());

  const isL = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>LEAP YEAR</h1>
        <input type="number" value={y} onChange={e => setY(e.target.value)} className="input-field" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '30px' }} />
        <div style={{ color: isL ? 'var(--primary-red)' : '#fff', fontSize: '3rem', fontWeight: 900 }}>{isL ? 'VALID LEAP YEAR' : 'STANDARD YEAR'}</div>
      </div>
    </div>
  );
};

export default LeapYearCheck;
