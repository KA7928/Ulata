import React, { useState } from 'react';
import { Eraser, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RemoveWhitespace = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('  ALPHA   BETA    ');

  const clean = () => val.replace(/\s+/g, '');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>SPACE PURGE</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px' }} />
        <div className="glass-panel" style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', fontSize: '2rem', fontFamily: 'monospace' }}>{clean()}</div>
      </div>
    </div>
  );
};

export default RemoveWhitespace;
