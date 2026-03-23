import React, { useState } from 'react';
import { Copy, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RemoveDuplicates = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('A\nB\nA\nC\nB');
  const [res, setRes] = useState('');

  const clean = () => setRes([...new Set(val.split('\n').filter(l => l.trim()))].join('\n'));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>DUPLICATE PURGE</h1>
        <textarea value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} />
        <button onClick={clean} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>PURGE REDUNDANCY</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)' }}>{res}</pre>
      </div>
    </div>
  );
};

export default RemoveDuplicates;
