import React, { useState } from 'react';
import { Binary, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BinaryConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('');
  
  const toBinary = () => val.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>BINARY CONV</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '20px' }} placeholder="ENTER MANIFEST..." />
        <div className="glass-panel" style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', wordBreak: 'break-all', fontFamily: 'monospace' }}>{toBinary()}</div>
      </div>
    </div>
  );
};

export default BinaryConverter;
