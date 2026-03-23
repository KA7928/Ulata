import React, { useState } from 'react';
import { Globe, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TimezoneConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(new Date().toISOString().substring(0, 16));
  const [zone, setZone] = useState('GMT');

  const getShifted = () => {
    const d = new Date(val);
    const shifts = { GMT: 0, EST: -5, PST: -8, IST: 5.5, JST: 9 };
    d.setHours(d.getHours() + shifts[zone]);
    return d.toLocaleString();
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Globe size={40} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>TIMEZONE CONV</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', margin: '0 auto' }}>
           <input type="datetime-local" value={val} onChange={e => setVal(e.target.value)} className="input-field" />
           <select value={zone} onChange={e => setZone(e.target.value)} className="input-field">{['GMT','EST','PST','IST','JST'].map(z => <option key={z}>{z}</option>)}</select>
        </div>
        <div style={{ marginTop: '40px', padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px', fontSize: '1.5rem', color: '#fff' }}>{getShifted()}</div>
      </div>
    </div>
  );
};

export default TimezoneConverter;
