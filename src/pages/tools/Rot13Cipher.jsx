import React, { useState } from 'react';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Rot13Cipher = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('ULTRA');

  const rot = (s) => s.replace(/[a-zA-Z]/g, (c) => String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>ROT13 CIFER</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px' }} />
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', fontSize: '3rem', fontWeight: 900 }}>{rot(val)}</div>
      </div>
    </div>
  );
};

export default Rot13Cipher;
