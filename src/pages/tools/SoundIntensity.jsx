import React, { useState } from 'react';
import { Volume2, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SoundIntensity = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(80);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SOUND SYNC</h1>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '30px' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" placeholder="DECIBELS" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{Math.pow(10, (val - 120) / 10).toExponential(2)}</div>
        <p style={{ color: 'var(--text-muted)' }}>ACOUSTIC INTENSITY (W/m²)</p>
      </div>
    </div>
  );
};

export default SoundIntensity;
