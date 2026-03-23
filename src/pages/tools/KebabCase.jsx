import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const KebabCase = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('Mission Status Active');

  const conv = () => val.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', marginBottom: '30px' }}>KEBAB CASE</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '20px' }} />
        <div className="glass-panel" style={{ padding: '20px', color: 'var(--primary-red)', fontSize: '1.5rem', fontFamily: 'monospace' }}>{conv()}</div>
      </div>
    </div>
  );
};

export default KebabCase;
