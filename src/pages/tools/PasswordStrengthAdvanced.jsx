import React, { useState } from 'react';
import { ShieldAlert, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PasswordStrengthAdvanced = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('');

  const calc = () => {
    let s = 0;
    if(val.length > 8) s++;
    if(/[A-Z]/.test(val)) s++;
    if(/[0-9]/.test(val)) s++;
    if(/[^a-zA-Z0-9]/.test(val)) s++;
    return s;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>ENTROPY DIAGNOSTIC</h1>
        <input type="password" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px' }} />
        <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ width: `${calc() * 25}%`, height: '100%', background: 'var(--primary-red)', transition: 'width 0.3s' }}></div>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>BIT-LEVEL SECURITY MAGNITUDE</p>
      </div>
    </div>
  );
};

export default PasswordStrengthAdvanced;
