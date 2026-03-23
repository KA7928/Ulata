import React, { useState } from 'react';
import { Hash, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HexDecoder = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('554c545241');

  const decode = () => {
    let s = '';
    for(let i=0; i<val.length; i+=2) s += String.fromCharCode(parseInt(val.substr(i, 2), 16));
    return s || '...';
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>HEX DECODER</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '20px' }} />
        <div style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', borderRadius: '15px', fontFamily: 'monospace' }}>{decode()}</div>
        <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>HEXADECIMAL SIGNAL EXTRACTION</p>
      </div>
    </div>
  );
};

export default HexDecoder;
