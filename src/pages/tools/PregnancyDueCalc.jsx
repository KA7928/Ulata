import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PregnancyDueCalc = () => {
  const navigate = useNavigate();
  const [last, setLast] = useState(new Date().toISOString().substring(0, 10));

  const getDue = () => {
    const d = new Date(last);
    d.setFullYear(d.getFullYear() + 1);
    d.setMonth(d.getMonth() - 3);
    d.setDate(d.getDate() + 7);
    return d.toDateString();
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>DUE DATE CALC</h1>
        <label style={{ color: 'var(--text-muted)' }}>LAST CYCLE COMMENCEMENT</label>
        <input type="date" value={last} onChange={e => setLast(e.target.value)} className="input-field" style={{ margin: '20px auto 40px auto', display: 'block' }} />
        <div style={{ padding: '40px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>ESTIMATED FULL-TERM MARKER</div>
           <div style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 900 }}>{getDue()}</div>
        </div>
      </div>
    </div>
  );
};

export default PregnancyDueCalc;
