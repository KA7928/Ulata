import React, { useState } from 'react';
import { Layout, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MinifyCSS = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('.panel { background: #000; color: #fff; }');
  const [res, setRes] = useState('');

  const min = () => setRes(val.replace(/\s+/g, ' ').replace(/\{\s+/g, '{').replace(/\s+\}/g, '}').replace(/\s+\:/g, ':').replace(/\:\s+/g, ':').replace(/\;\s+/g, ';'));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>CSS MINIFIER</h1>
        <textarea value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} />
        <button onClick={min} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>COMPRESS SECTOR</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', overflow: 'auto' }}>{res}</pre>
      </div>
    </div>
  );
};

export default MinifyCSS;
