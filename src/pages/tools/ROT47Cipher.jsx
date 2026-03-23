import React, { useState } from 'react';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ROT47Cipher = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('ULTRA-100');

  const rot = (t) => t.split('').map(c => {
    let code = c.charCodeAt(0);
    if (code >= 33 && code <= 126) return String.fromCharCode(33 + ((code + 14) % 94));
    return c;
  }).join('');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>ROT47 PROTOCOL</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '20px' }} />
        <div style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', borderRadius: '15px', fontFamily: 'monospace', fontSize: '1.5rem' }}>{rot(val)}</div>
      </div>
    </div>
  );
};

export default ROT47Cipher;
