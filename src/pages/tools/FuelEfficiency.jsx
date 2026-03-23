import React, { useState } from 'react';
import { Fuel, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FuelEfficiency = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(10);
  const [unit, setUnit] = useState('LHKM'); // L/100km

  const convert = () => unit === 'LHKM' ? (235.215 / val).toFixed(1) : (235.215 / val).toFixed(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>FUEL EFFICIENCY</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
           <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ width: '150px' }} />
           <select value={unit} onChange={e => setUnit(e.target.value)} className="input-field"><option value="LHKM">L/100KM</option><option value="MPG">MPG</option></select>
        </div>
        <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>SYNCHRONIZED RESULT</div>
        <div style={{ fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{convert()} <span style={{ fontSize: '1.5rem' }}>{unit === 'LHKM' ? 'MPG' : 'L/100KM'}</span></div>
      </div>
    </div>
  );
};

export default FuelEfficiency;
