import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StringLength = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('MISSION STATUS: ACTIVE');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>STRING LENGTH</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '40px' }} />
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', color: 'var(--primary-red)', fontSize: '6rem', fontWeight: 900 }}>{val.length}</div>
        <p style={{ color: 'var(--text-muted)' }}>TOTAL CHARACTER MAGNITUDE</p>
      </div>
    </div>
  );
};

export default StringLength;
