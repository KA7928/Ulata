import React, { useState } from 'react';
import { Palette, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RGBToHex = () => {
  const navigate = useNavigate();
  const [r, setR] = useState(255);
  const [g, setG] = useState(51);
  const [b, setB] = useState(51);

  const convert = () => {
    const toH = (c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, '0').toUpperCase();
    return `#${toH(r)}${toH(g)}${toH(b)}`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', marginBottom: '30px' }}>RGB TO HEX</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
           <div><label style={{ color: 'var(--primary-red)' }}>R</label><input type="number" value={r} onChange={e => setR(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--primary-green)' }}>G</label><input type="number" value={g} onChange={e => setG(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--primary-blue)' }}>B</label><input type="number" value={b} onChange={e => setB(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{convert()}</div>
        <div style={{ width: '100%', height: '100px', background: convert(), borderRadius: '20px', marginTop: '20px', border: '2px solid #fff' }}></div>
      </div>
    </div>
  );
};

export default RGBToHex;
