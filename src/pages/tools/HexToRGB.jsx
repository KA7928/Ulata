import React, { useState } from 'react';
import { Palette, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HexToRGB = () => {
  const navigate = useNavigate();
  const [hex, setHex] = useState('#FF3333');

  const convert = () => {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return isNaN(r) ? 'INVALID' : `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', marginBottom: '30px' }}>HEX TO RGB</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
           <input type="text" value={hex} onChange={e => setHex(e.target.value)} className="input-field" style={{ width: '200px', textAlign: 'center' }} />
           <div style={{ width: '60px', height: '60px', background: hex, borderRadius: '15px', border: '2px solid #fff' }}></div>
        </div>
        <div style={{ marginTop: '40px', fontSize: '3rem', color: '#fff', fontWeight: 900 }}>{convert()}</div>
      </div>
    </div>
  );
};

export default HexToRGB;
