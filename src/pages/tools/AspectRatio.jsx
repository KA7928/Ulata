import React, { useState } from 'react';
import { Maximize, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AspectRatio = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);

  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const getRatio = () => {
    const divisor = gcd(w, h);
    return `${w/divisor}:${h/divisor}`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Maximize size={40} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>ASPECT RATIO</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>WIDTH</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{getRatio()}</div>
      </div>
    </div>
  );
};

export default AspectRatio;
