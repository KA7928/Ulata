import React, { useState } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SpeedConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(0);
  const [unit, setUnit] = useState('KPH');

  const convert = () => {
    if (unit === 'KPH') return { MPH: (val / 1.609).toFixed(1), MPS: (val / 3.6).toFixed(1) };
    if (unit === 'MPH') return { KPH: (val * 1.609).toFixed(1), MPS: (val / 2.237).toFixed(1) };
    return { KPH: (val * 3.6).toFixed(1), MPH: (val * 2.237).toFixed(1) };
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Zap size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>SPEED CONV</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ width: '150px' }} />
          <select value={unit} onChange={e => setUnit(e.target.value)} className="input-field"><option value="KPH">KPH</option><option value="MPH">MPH</option><option value="MPS">MPS (m/s)</option></select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {Object.entries(convert()).map(([k, v]) => (
            <div key={k} className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>{k}</div><div style={{ fontSize: '2rem', color: '#fff' }}>{v}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeedConverter;
