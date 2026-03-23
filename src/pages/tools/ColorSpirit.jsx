import React, { useState } from 'react';
import { Palette, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ColorSpirit = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('#FF3333');

  const extract = () => setVal('#' + Math.floor(Math.random()*16777215).toString(16));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>COLOR SPIRIT</h1>
        <div style={{ width: '150px', height: '150px', borderRadius: '75px', background: val, margin: '0 auto 30px', border: '4px solid #fff', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }}></div>
        <div style={{ color: 'var(--primary-red)', fontSize: '3rem', fontWeight: 900, marginBottom: '30px' }}>{val.toUpperCase()}</div>
        <button onClick={extract} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>EXTRACT SPECTRUM</button>
      </div>
    </div>
  );
};

export default ColorSpirit;
