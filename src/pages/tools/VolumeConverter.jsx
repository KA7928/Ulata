import React, { useState } from 'react';
import { RefreshCw, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VolumeConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);
  const [unit, setUnit] = useState('L');

  const convert = () => {
    if (unit === 'L') return { G: (val / 3.785).toFixed(2), M: (val * 1000).toFixed(0) };
    if (unit === 'G') return { L: (val * 3.785).toFixed(2), M: (val * 3785.41).toFixed(0) };
    return { L: (val / 1000).toFixed(2), G: (val / 3785.41).toFixed(4) };
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>VOLUME CONV</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ width: '150px' }} />
          <select value={unit} onChange={e => setUnit(e.target.value)} className="input-field"><option value="L">LITERS</option><option value="G">GALLONS</option><option value="M">MILLILITERS</option></select>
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

export default VolumeConverter;
