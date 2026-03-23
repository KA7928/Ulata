import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AlphaCheck = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('Alpha123');

  const check = () => /^[a-z0-9]+$/i.test(val);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>ALPHA SYNC TEST</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '30px' }} />
        <div style={{ color: check() ? 'var(--primary-red)' : '#fff', fontSize: '3rem', fontWeight: 900 }}>{check() ? 'VALID ALPHA-NUM' : 'INVALID PROTOCOL'}</div>
      </div>
    </div>
  );
};

export default AlphaCheck;
