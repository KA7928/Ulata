import React, { useState } from 'react';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const XORCipher = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('ULTRA');
  const [key, setKey] = useState('M');

  const xor = () => val.split('').map(c => String.fromCharCode(c.charCodeAt(0) ^ key.charCodeAt(0))).join('');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>XOR PROTOCOL</h1>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
           <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" />
           <input type="text" value={key} onChange={e => setKey(e.target.value)} className="input-field" style={{ width: '80px' }} />
        </div>
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', fontSize: '2rem' }}>{xor()}</div>
      </div>
    </div>
  );
};

export default XORCipher;
