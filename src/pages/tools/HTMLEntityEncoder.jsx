import React, { useState } from 'react';
import { Code, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HTMLEntityEncoder = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('');
  const [res, setRes] = useState('');

  const encode = () => {
    const el = document.createElement('div');
    el.innerText = txt;
    setRes(el.innerHTML);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>ENTITY ENCODER</h1>
        <textarea value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} placeholder="ENTER CODE RAW DATA..." />
        <button onClick={encode} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>XSS-SAFE ENCODE</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', overflow: 'auto' }}>{res}</pre>
      </div>
    </div>
  );
};

export default HTMLEntityEncoder;
