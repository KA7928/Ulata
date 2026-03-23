import React, { useState } from 'react';
import { Hash, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NumberSpirit = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('...');

  const extract = () => setVal(Math.floor(Math.random() * 999));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>NUMBER SPIRIT</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '6rem', fontWeight: 900, marginBottom: '30px' }}>{val}</div>
        <button onClick={extract} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>EXTRACT VALUE</button>
      </div>
    </div>
  );
};

export default NumberSpirit;
