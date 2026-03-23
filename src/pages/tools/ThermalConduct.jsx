import React, { useState } from 'react';
import { Thermometer, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ThermalConduct = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>THERMAL SYNC</h1>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '30px' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" placeholder="W/(m·K)" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(val * 0.5778).toFixed(3)}</div>
        <p style={{ color: 'var(--text-muted)' }}>BTU/(hr·ft·°F) MAGNITUDE</p>
      </div>
    </div>
  );
};

export default ThermalConduct;
