import React, { useState } from 'react';
import { ShieldAlert, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PasswordStrength = () => {
  const navigate = useNavigate();
  const [pass, setPass] = useState('');

  const checkStrength = () => {
    let score = 0;
    if (pass.length > 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const labels = ['CRACKABLE', 'WEAK', 'MODERATE', 'STRONG', 'ENCRYPTED'];
  const score = checkStrength();

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>STRENGTH TEST</h1>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} className="input-field" placeholder="ENTER SECRET SIGNATURE..." style={{ height: '70px', fontSize: '1.5rem', textAlign: 'center' }} />
        <div style={{ marginTop: '30px', display: 'flex', gap: '5px' }}>
           {[0,1,2,3,4].map(i => <div key={i} style={{ flex: 1, height: '10px', background: i < score ? 'var(--primary-red)' : 'rgba(255,255,255,0.1)', borderRadius: '5px' }}></div>)}
        </div>
        <div style={{ marginTop: '20px', fontSize: '2rem', color: '#fff', fontWeight: 900, letterSpacing: '2px' }}>{labels[score]}</div>
      </div>
    </div>
  );
};

export default PasswordStrength;
