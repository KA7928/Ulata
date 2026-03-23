import React, { useState } from 'react';
import { Maximize, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AreaCalculator = () => {
  const navigate = useNavigate();
  const [shape, setShape] = useState('CIRCLE');
  const [v1, setV1] = useState(1);
  const [v2, setV2] = useState(1);

  const calc = () => {
    if(shape === 'CIRCLE') return Math.PI * v1 * v1;
    if(shape === 'SQUARE') return v1 * v1;
    if(shape === 'RECT') return v1 * v2;
    return (v1 * v2) / 2; // Triangle
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>AREA CALC</h1>
        <select value={shape} onChange={e => setShape(e.target.value)} className="input-field" style={{ marginBottom: '20px' }}>
          <option value="CIRCLE">CIRCLE (RADIUS)</option>
          <option value="SQUARE">SQUARE (SIDE)</option>
          <option value="RECT">RECTANGLE (W/H)</option>
          <option value="TRI">TRIANGLE (B/H)</option>
        </select>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <input type="number" value={v1} onChange={e => setV1(Number(e.target.value))} className="input-field" />
          {(shape === 'RECT' || shape === 'TRI') && <input type="number" value={v2} onChange={e => setV2(Number(e.target.value))} className="input-field" />}
        </div>
        <div style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{calc().toFixed(2)}</div>
      </div>
    </div>
  );
};

export default AreaCalculator;
