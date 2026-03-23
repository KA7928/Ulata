import React, { useState } from 'react';
import { Thermometer, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TemperatureConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(0);
  const [unit, setUnit] = useState('C');

  const convert = () => {
    if (unit === 'C') return { F: (val * 9/5 + 32).toFixed(1), K: (Number(val) + 273.15).toFixed(1) };
    if (unit === 'F') return { C: ((val - 32) * 5/9).toFixed(1), K: (((val - 32) * 5/9) + 273.15).toFixed(1) };
    return { C: (val - 273.15).toFixed(1), F: ((val - 273.15) * 9/5 + 32).toFixed(1) };
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Thermometer size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>TEMPERATURE</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ width: '150px' }} />
          <select value={unit} onChange={e => setUnit(e.target.value)} className="input-field"><option value="C">CELSIUS</option><option value="F">FAHRENHEIT</option><option value="K">KELVIN</option></select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {Object.entries(convert()).map(([k, v]) => (
            <div key={k} className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>{k}</div><div style={{ fontSize: '2rem', color: '#fff' }}>{v}°</div></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemperatureConverter;
